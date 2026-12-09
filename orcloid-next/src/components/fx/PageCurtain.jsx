'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { scramble } from './scramble';

let firstLoad = true;

function labelFor(path) {
    if (path === '/') return 'Home';
    const last = path.split('/').filter(Boolean).pop() || '';
    return last.replace(/-company$/, '').replace(/-/g, ' ');
}

/** Covers the screen on client-side navigation, then lifts away to reveal the new page. */
export default function PageCurtain() {
    const pathname = usePathname();
    const ref = useRef(null);
    const [active] = useState(() => !firstLoad);

    useEffect(() => {
        firstLoad = false;
        const el = ref.current;
        if (!active || !el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.style.display = 'none'; return; }

        const tl = gsap.timeline();
        tl.set(el, { display: 'flex', clipPath: 'inset(0% 0% 0% 0%)' })
            .add(() => scramble(el.querySelector('.o-curtain-title'), { duration: 0.6 }))
            .fromTo(el.querySelector('.o-curtain-bar i'), { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power2.inOut' })
            .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.9, ease: 'expo.inOut' }, '+=0.05')
            .set(el, { display: 'none' });
        return () => tl.kill();
    }, [active]);

    if (!active) return null;
    return (
        <div ref={ref} className="o-curtain" aria-hidden="true">
            <span className="o-curtain-scan"></span>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/orcloid-symbol.png" alt="" width="1000" height="1005" />
            <span className="o-curtain-title">{labelFor(pathname)}</span>
            <span className="o-curtain-bar"><i></i></span>
        </div>
    );
}
