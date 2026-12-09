'use client';
import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/** A lagging ring that follows the pointer and reacts to what it is over. Desktop only. */
export default function Cursor() {
    const dotRef = useRef(null);
    const ringRef = useRef(null);

    useEffect(() => {
        if (window.matchMedia('(pointer: coarse)').matches) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const dot = dotRef.current, ring = ringRef.current;
        document.documentElement.classList.add('o-has-cursor');

        const dx = gsap.quickTo(dot, 'x', { duration: 0.08 });
        const dy = gsap.quickTo(dot, 'y', { duration: 0.08 });
        const rx = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' });
        const ry = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });

        const move = (e) => {
            dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY);
            ring.classList.add('is-on'); dot.classList.add('is-on');
        };
        const over = (e) => {
            const t = e.target.closest?.('a, button, [role="tab"], input, textarea, select, [data-cursor]');
            ring.classList.toggle('is-hover', !!t);
            const label = t?.getAttribute?.('data-cursor') || '';
            ring.dataset.label = label;
            ring.classList.toggle('has-label', !!label);
        };
        const leave = () => { ring.classList.remove('is-on'); dot.classList.remove('is-on'); };
        const down = () => ring.classList.add('is-down');
        const up = () => ring.classList.remove('is-down');

        window.addEventListener('pointermove', move, { passive: true });
        document.addEventListener('pointerover', over);
        document.documentElement.addEventListener('pointerleave', leave);
        window.addEventListener('pointerdown', down);
        window.addEventListener('pointerup', up);
        return () => {
            window.removeEventListener('pointermove', move);
            document.removeEventListener('pointerover', over);
            document.documentElement.removeEventListener('pointerleave', leave);
            window.removeEventListener('pointerdown', down);
            window.removeEventListener('pointerup', up);
            document.documentElement.classList.remove('o-has-cursor');
        };
    }, []);

    return (
        <>
            <div ref={ringRef} className="o-cursor-ring" aria-hidden="true"></div>
            <div ref={dotRef} className="o-cursor-dot" aria-hidden="true"></div>
        </>
    );
}
