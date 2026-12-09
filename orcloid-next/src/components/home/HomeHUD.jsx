'use client';
import { useEffect, useRef, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const SECTIONS = [
    ['hero', 'Intro'], ['about', 'About'], ['zoom', 'Approach'], ['services', 'Services'], ['benefits', 'Benefits'],
    ['industries', 'Industries'], ['process', 'Process'], ['solutions', 'Solutions'], ['models', 'Models'],
    ['tech', 'Stack'], ['why', 'Why us'], ['faq', 'FAQ'], ['cta', 'Contact'],
];

const pad = (n) => String(n).padStart(2, '0');

/** Fixed instrument panel: which section you're in, how far down the page you are. */
export default function HomeHUD() {
    const [active, setActive] = useState(0);
    const barRef = useRef(null);
    const rootRef = useRef(null);

    useEffect(() => {
        let triggers = [];
        const bind = () => {
            triggers.forEach((t) => t.kill());
            triggers = SECTIONS.map(([key], i) => {
                const el = document.querySelector(`[data-scene="${key}"]`);
                if (!el) return null;
                return ScrollTrigger.create({
                    trigger: el, start: 'top 55%', end: 'bottom 55%',
                    onToggle: (self) => self.isActive && setActive(i),
                });
            }).filter(Boolean);
            triggers.push(ScrollTrigger.create({
                start: 0, end: 'max',
                onUpdate: (self) => {
                    if (barRef.current) barRef.current.style.transform = `scaleY(${self.progress})`;
                    rootRef.current?.classList.toggle('is-end', self.progress > 0.97);
                },
            }));
        };
        if (window.__homeReady) bind();
        window.addEventListener('home:ready', bind);
        return () => {
            window.removeEventListener('home:ready', bind);
            triggers.forEach((t) => t.kill());
        };
    }, []);

    const go = (key) => {
        const el = document.querySelector(`[data-scene="${key}"]`);
        if (!el) return;
        if (window.__lenis) window.__lenis.scrollTo(el, { offset: key === 'hero' ? 0 : -40, duration: 1.6 });
        else el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="o-hud" ref={rootRef} aria-hidden="true">
            <div className="o-hud-rail">
                <span className="o-hud-track"><i ref={barRef}></i></span>
                <ul>
                    {SECTIONS.map(([key, label], i) => (
                        <li key={key} className={i === active ? 'is-active' : ''}>
                            <button type="button" tabIndex={-1} onClick={() => go(key)} data-label={label}><span></span></button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
