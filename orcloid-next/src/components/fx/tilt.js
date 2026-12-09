import { gsap } from 'gsap';

/** Cards lean toward the pointer, with a light glare that follows it. Returns a cleanup. */
export function attachTilt(nodes, strength = 9) {
    if (window.matchMedia('(pointer: coarse)').matches) return () => { };
    const offs = [];
    nodes.forEach((card) => {
        const rx = gsap.quickTo(card, 'rotationX', { duration: 0.7, ease: 'power3.out' });
        const ry = gsap.quickTo(card, 'rotationY', { duration: 0.7, ease: 'power3.out' });
        gsap.set(card, { transformPerspective: 900 });
        card.classList.add('o-tilt');
        const move = (e) => {
            const r = card.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
            ry(px * strength); rx(-py * strength);
            card.style.setProperty('--gx', `${(px + 0.5) * 100}%`);
            card.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
        };
        const leave = () => { rx(0); ry(0); };
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', leave);
        offs.push(() => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); });
    });
    return () => offs.forEach((f) => f());
}
