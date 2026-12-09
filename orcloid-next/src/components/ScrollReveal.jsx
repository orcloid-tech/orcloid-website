'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { scramble } from './fx/scramble';

gsap.registerPlugin(ScrollTrigger, SplitText);

const HEADINGS = '.hero-title, .ab-title, .section-title, .cf-section h2, .legal-content h1';
const BADGES = '.hero-badge, .section-tag, .about-eyebrow';
const CARDS = '.service-card, .feature-card, .benefit-card, .ab-vm-item, .stat, .faq-item, [class*="-card"]:not(img)';

/**
 * Motion for the inner pages. Each page already marks its blocks with
 * .reveal-up / .reveal-left / .reveal-right; this upgrades them to GSAP:
 * headings rise line by line out of a mask, badges decode, blocks swing up in 3D,
 * images open from a frame, and cards tilt toward the pointer.
 */
export default function ScrollReveal() {
    const pathname = usePathname();

    useEffect(() => {
        const html = document.documentElement;
        const all = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-char');

        if (!html.classList.contains('o-motion')) {
            all.forEach((el) => el.classList.add('visible'));
            return;
        }

        const splits = [];
        const offs = [];
        let cancelled = false;

        const ctx = gsap.context(() => { });

        const run = () => ctx.add(() => {
            // CSS transitions off — GSAP owns these now
            all.forEach((el) => el.classList.add('o-gs', 'visible'));

            // 1. headings
            const heads = [...document.querySelectorAll(HEADINGS)];
            heads.forEach((el, i) => {
                const inHero = !!el.closest('.hero, .ab-hero');
                const split = SplitText.create(el, {
                    type: 'lines',
                    mask: 'lines',
                    autoSplit: true,
                    onSplit(self) {
                        gsap.set(el, { autoAlpha: 1, y: 0 });
                        return gsap.from(self.lines, {
                            yPercent: 115,
                            rotate: 2,
                            duration: 1.3,
                            ease: 'expo.out',
                            stagger: 0.1,
                            delay: inHero ? 0.35 : 0,
                            scrollTrigger: inHero ? undefined : { trigger: el, start: 'top 88%', once: true },
                        });
                    },
                });
                splits.push(split);
                el.dataset.fxDone = '1';
                if (i === 0) el.closest('.reveal-up')?.setAttribute('data-fx-done', '1');
            });

            // 2. badges decode
            document.querySelectorAll(BADGES).forEach((el) => {
                ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => scramble(el, { duration: 0.9 }) });
            });

            // 3. blocks: rise with a slight 3D swing and blur
            const blocks = [...all].filter((el) => !el.dataset.fxDone);
            gsap.set(blocks, { autoAlpha: 0, y: 70, rotateX: -14, transformPerspective: 1000, transformOrigin: '50% 100%', filter: 'blur(6px)' });
            ScrollTrigger.batch(blocks, {
                start: 'top 90%',
                once: true,
                onEnter: (batch) => gsap.to(batch, {
                    autoAlpha: 1, y: 0, rotateX: 0, filter: 'blur(0px)',
                    duration: 1.2, ease: 'expo.out', stagger: 0.1, overwrite: true,
                    clearProps: 'filter,transform',
                }),
            });

            // 4. images below the header open from a frame
            document.querySelectorAll('main img, section img').forEach((img) => {
                if (img.closest('.hero, .o-curtain, nav, header, footer') || img.width < 120) return;
                const box = img.parentElement;
                gsap.fromTo(box, { clipPath: 'inset(12% 10% 12% 10% round 24px)' }, {
                    clipPath: 'inset(0% 0% 0% 0% round 0px)', ease: 'none',
                    scrollTrigger: { trigger: box, start: 'top 95%', end: 'top 40%', scrub: 1 },
                });
                gsap.fromTo(img, { scale: 1.25 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: box, start: 'top 95%', end: 'top 40%', scrub: 1 } });
            });

            // 5. hero text drifts up as you leave it
            const hero = document.querySelector('.hero, .ab-hero');
            if (hero) {
                gsap.to(hero.querySelectorAll('.container > *, .ab-hero-grid > *'), {
                    y: (i) => -60 - i * 20, opacity: 0.2, ease: 'none',
                    scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true },
                });
            }
        });

        // 6. cards tilt toward the pointer
        if (!window.matchMedia('(pointer: coarse)').matches) {
            document.querySelectorAll(CARDS).forEach((card) => {
                if (card.closest('nav, header, footer')) return;
                const rx = gsap.quickTo(card, 'rotationX', { duration: 0.6, ease: 'power3.out' });
                const ry = gsap.quickTo(card, 'rotationY', { duration: 0.6, ease: 'power3.out' });
                gsap.set(card, { transformPerspective: 900 });
                const move = (e) => {
                    const r = card.getBoundingClientRect();
                    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
                    ry(px * 10); rx(-py * 10);
                    card.style.setProperty('--gx', `${(px + 0.5) * 100}%`);
                    card.style.setProperty('--gy', `${(py + 0.5) * 100}%`);
                };
                const leave = () => { rx(0); ry(0); };
                card.classList.add('o-tilt');
                card.addEventListener('pointermove', move);
                card.addEventListener('pointerleave', leave);
                offs.push(() => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', leave); });
            });
        }

        (document.fonts?.ready ?? Promise.resolve()).then(() => { if (!cancelled) run(); });

        return () => {
            cancelled = true;
            offs.forEach((f) => f());
            splits.forEach((s) => s.revert());
            ctx.revert();
        };
    }, [pathname]);

    return null;
}
