'use client';
import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SHAPES, fromImage } from './shapes';
import { HOME_SCENES, scenesForPath, responsive } from './scenes';

gsap.registerPlugin(ScrollTrigger);

function webglOk() {
    try {
        const c = document.createElement('canvas');
        return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')));
    } catch {
        return false;
    }
}

/**
 * One WebGL canvas for the whole site, fixed behind the content.
 * The home page drives it section by section (data-scene); every other page
 * gets its own pair of scenes from scenes.js.
 */
export default function SceneCanvas() {
    const canvasRef = useRef(null);
    const pathname = usePathname();

    // boot once
    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !webglOk()) return;
        let world;
        let cancelled = false;
        const cleanups = [];

        import('./ParticleWorld').then(({ default: ParticleWorld }) => {
            if (cancelled) return;
            const small = window.innerWidth < 768;
            world = new ParticleWorld(canvasRef.current, { count: small ? 7000 : 15000 });
            const n = world.count;
            const html = document.documentElement;
            world.setTheme(html.getAttribute('data-theme'));

            const cache = {};
            const symbol = fromImage(n, '/brand/orcloid-symbol.png').then((p) => (cache.symbol = p));
            const getShape = async (name) => {
                if (name === 'symbol') return cache.symbol || symbol;
                if (!cache[name]) cache[name] = SHAPES[name](n);
                return cache[name];
            };

            let token = 0;
            const show = async (opts) => {
                const my = ++token;
                const pos = await getShape(opts.shape);
                if (my !== token) return; // a newer scene won the race
                world.morph(pos, responsive(opts));
            };

            window.__fx = { world, show, ready: symbol };
            html.classList.add('o-webgl');
            window.dispatchEvent(new Event('fx:ready'));

            // theme switches
            const mo = new MutationObserver(() => world.setTheme(html.getAttribute('data-theme')));
            mo.observe(html, { attributes: true, attributeFilter: ['data-theme'] });
            cleanups.push(() => mo.disconnect());

            // scroll speed scatters the swarm a little
            const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => world.setVelocity(self.getVelocity()) });
            cleanups.push(() => st.kill());

            const onVis = () => { world.visible = !document.hidden; };
            document.addEventListener('visibilitychange', onVis);
            cleanups.push(() => document.removeEventListener('visibilitychange', onVis));
        });

        return () => {
            cancelled = true;
            cleanups.forEach((f) => f());
            world?.destroy();
            window.__fx = undefined;
            document.documentElement.classList.remove('o-webgl');
        };
    }, []);

    // per page
    useEffect(() => {
        let triggers = [];
        let stopped = false;

        const bind = () => {
            const fx = window.__fx;
            if (!fx || stopped) return;
            triggers.forEach((t) => t.kill());
            triggers = [];

            const marked = [...document.querySelectorAll('[data-scene]')];
            if (pathname === '/' && marked.length) {
                marked.forEach((el) => {
                    const preset = HOME_SCENES[el.dataset.scene];
                    if (!preset) return;
                    triggers.push(ScrollTrigger.create({
                        trigger: el,
                        start: 'top 55%',
                        end: 'bottom 55%',
                        onToggle: (self) => self.isActive && fx.show(preset),
                    }));
                });
                fx.show(HOME_SCENES.hero);
                return;
            }

            const [a, b] = scenesForPath(pathname);
            // the curtain transition covers the swap; start from a scatter so it assembles
            fx.world.uniforms.uMorph.value = 1;
            fx.show({ ...a, duration: 2.4 });
            triggers.push(ScrollTrigger.create({
                start: () => window.innerHeight * 0.55,
                end: 'max',
                onToggle: (self) => fx.show(self.isActive ? b : a),
            }));
        };

        // the home page binds after its own pins exist (see HomeMotion); everything else binds now
        const run = () => {
            if (pathname === '/') {
                if (window.__homeReady) bind();
                else window.addEventListener('home:ready', bind, { once: true });
            } else bind();
        };
        if (window.__fx) run();
        else window.addEventListener('fx:ready', run, { once: true });

        return () => {
            stopped = true;
            window.removeEventListener('fx:ready', run);
            window.removeEventListener('home:ready', bind);
            triggers.forEach((t) => t.kill());
        };
    }, [pathname]);

    return <canvas ref={canvasRef} className="o-fx" aria-hidden="true" />;
}
