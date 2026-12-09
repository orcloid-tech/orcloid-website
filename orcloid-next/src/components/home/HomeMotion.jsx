'use client';
import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { scramble } from '../fx/scramble';
import { attachTilt } from '../fx/tilt';

gsap.registerPlugin(ScrollTrigger, SplitText);

/**
 * All home-page motion lives here and is driven by data attributes in the markup:
 *   data-split          heading lines rise out of a mask
 *   data-reveal         fade + lift on enter (batched, so neighbours stagger)
 *   data-clip           image opens from an inset frame while scrolling
 *   data-parallax="n"   drifts against the scroll by n
 *   data-scrub          paragraph words light up as you read
 *   data-count          number counts up once
 *   data-ticker         marquee whose speed/direction follow the scroll
 *   data-hscroll        pinned horizontal services rail (desktop)
 *   data-magnetic       button leans toward the pointer
 *   data-spotlight      card glow follows the pointer
 * Nothing runs when the visitor prefers reduced motion — the page is fully readable without it.
 */
export default function HomeMotion() {
    useEffect(() => {
        const html = document.documentElement;
        if (!html.classList.contains('o-motion')) return;

        let cancelled = false;
        const cleanups = [];
        const ctx = gsap.context(() => { });

        const setup = () => {
            ctx.add(() => {
                intro();
                hero();
                splitHeadings(cleanups);
                reveals();
                clips();
                parallax();
                scrubWords();
                counters();
                zoom();
                services();
                labels();
                benefits();
                steps();
                cta();
            });
            cleanups.push(ticker());
            cleanups.push(magnetic());
            cleanups.push(spotlight());
            cleanups.push(attachTilt(document.querySelectorAll('[data-tilt]')));
            ScrollTrigger.sort();
            ScrollTrigger.refresh();

            const onLoad = () => ScrollTrigger.refresh();
            window.addEventListener('load', onLoad);
            cleanups.push(() => window.removeEventListener('load', onLoad));
        };

        // lines can only be measured once the web fonts are in
        (document.fonts?.ready ?? Promise.resolve()).then(() => {
            if (!cancelled) setup();
        });

        return () => {
            cancelled = true;
            window.__homeReady = false;
            cleanups.forEach((fn) => fn && fn());
            ctx.revert();
        };
    }, []);

    return null;
}

/* ---------------------------------------------------------------- */

function intro() {
    const el = document.querySelector('.o-intro');
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    const show = el && getComputedStyle(el).display !== 'none';

    if (show) {
        window.__lenis?.stop();
        tl.fromTo('.o-intro-mark', { autoAlpha: 0, scale: 0.6, rotate: -40 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 1.1 })
            .fromTo('.o-intro-word span', { y: 0, yPercent: 110 }, { yPercent: 0, duration: 0.9, stagger: 0.04 }, '<0.15')
            .fromTo('.o-intro-bar i', { scaleX: 0 }, { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, '<')
            .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.05, ease: 'expo.inOut' }, '+=0.05')
            .add(() => {
                el.style.display = 'none';
                window.__lenis?.start();
            });
        try { sessionStorage.setItem('orcloid-intro', '1'); } catch { }
    }
    window.__oIntro = tl;
    window.__oIntroAt = show ? '-=0.6' : 0.05;
}

function hero() {
    const tl = window.__oIntro;
    const at = window.__oIntroAt;

    tl.add(() => {
        window.__homeReady = true;
        window.dispatchEvent(new Event('home:ready'));
    }, at);

    tl.fromTo('.o-hero-title .o-line > span', { y: 0, yPercent: 115, rotate: 2.5 }, { yPercent: 0, rotate: 0, duration: 1.5, stagger: 0.11, ease: 'expo.out' }, at)
        .fromTo('[data-hero-in]', { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 1.3, stagger: 0.09, ease: 'expo.out' }, '<0.35')
        .fromTo('[data-hero-visual]', { autoAlpha: 0, scale: 0.82, rotate: -8 }, { autoAlpha: 1, scale: 1, rotate: 0, duration: 2, ease: 'expo.out' }, '<-0.6')
        .fromTo('.o-ring-draw', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.2, stagger: 0.18, ease: 'power3.inOut' }, '<0.1')
        .fromTo('[data-hero-chip]', { autoAlpha: 0, filter: 'blur(8px)' }, { autoAlpha: 1, filter: 'blur(0px)', duration: 1, stagger: 0.1, ease: 'power2.out' }, '<0.9');

    // leaving the hero: copy lifts away, the orbit sinks and turns
    const st = { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('[data-hero-copy]', { y: -110, opacity: 0.1, ease: 'none', scrollTrigger: st });
    gsap.to('[data-hero-scroll]', { y: 150, scale: 0.9, rotate: 10, ease: 'none', scrollTrigger: { ...st } });
    gsap.to('.o-hero-bg', { yPercent: 25, ease: 'none', scrollTrigger: { ...st } });
}

function splitHeadings(cleanups) {
    document.querySelectorAll('[data-split]').forEach((el) => {
        const split = SplitText.create(el, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'o-sl',
            autoSplit: true,
            onSplit(self) {
                gsap.set(el, { autoAlpha: 1 });
                return gsap.from(self.lines, {
                    yPercent: 110,
                    duration: 1.25,
                    ease: 'expo.out',
                    stagger: 0.09,
                    scrollTrigger: { trigger: el, start: 'top 88%', once: true },
                });
            },
        });
        cleanups.push(() => split.revert());
    });
}

function reveals() {
    gsap.set('[data-reveal]', { autoAlpha: 0, y: 44 });
    ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
            gsap.to(batch, { autoAlpha: 1, y: 0, duration: 1.15, ease: 'expo.out', stagger: 0.085, overwrite: true }),
    });
}

function clips() {
    document.querySelectorAll('[data-clip]').forEach((el) => {
        const img = el.querySelector('img');
        const st = { trigger: el, start: 'top 92%', end: 'top 25%', scrub: 1 };
        gsap.fromTo(el, { clipPath: 'inset(16% 14% 16% 14% round 32px)' }, { clipPath: 'inset(0% 0% 0% 0% round 24px)', ease: 'none', scrollTrigger: st });
        if (img) gsap.fromTo(img, { scale: 1.3 }, { scale: 1, ease: 'none', scrollTrigger: { ...st } });
    });
}

function parallax() {
    document.querySelectorAll('[data-parallax]').forEach((el) => {
        const v = parseFloat(el.dataset.parallax) || 0.1;
        gsap.fromTo(el, { yPercent: -v * 50 }, {
            yPercent: v * 50,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
        });
    });
}

function scrubWords() {
    document.querySelectorAll('[data-scrub]').forEach((el) => {
        gsap.fromTo(el.children, { opacity: 0.13 }, {
            opacity: 1,
            stagger: 0.08,
            ease: 'none',
            scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 48%', scrub: 0.6 },
        });
    });
}

function counters() {
    document.querySelectorAll('[data-count]').forEach((el) => {
        const target = parseInt(el.dataset.count, 10);
        const state = { v: 0 };
        el.textContent = '0';
        gsap.to(state, {
            v: target,
            duration: 2.2,
            ease: 'power3.out',
            onUpdate: () => { el.textContent = Math.round(state.v); },
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
        });
    });
}

function services() {
    const sec = document.querySelector('[data-hscroll]');
    if (!sec) return;
    const track = sec.querySelector('[data-hscroll-track]');
    const bar = sec.querySelector('[data-hscroll-bar]');
    const count = sec.querySelector('[data-hscroll-count]');
    const total = track.querySelectorAll('article').length;

    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
        const distance = () => track.scrollWidth - track.parentElement.clientWidth;
        let last = 1;

        const tween = gsap.to(track, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
                trigger: sec,
                start: 'top top',
                end: () => `+=${distance()}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
                onUpdate(self) {
                    if (bar) bar.style.transform = `scaleX(${self.progress})`;
                    const n = Math.min(total, Math.floor(self.progress * total) + 1);
                    if (n !== last && count) {
                        last = n;
                        count.textContent = String(n).padStart(2, '0');
                    }
                },
            },
        });

        // cards turn like panels on a carousel as they cross the screen
        sec.querySelectorAll('[data-svc]').forEach((card) => {
            gsap.timeline({
                scrollTrigger: { trigger: card, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
            })
                .fromTo(card, { rotationY: -28, z: -140, transformPerspective: 1400, transformOrigin: '0% 50%' }, { rotationY: 0, z: 0, ease: 'none' })
                .to(card, { rotationY: 22, z: -120, transformOrigin: '100% 50%', ease: 'none' });
        });

        sec.querySelectorAll('[data-hscroll-img]').forEach((img) => {
            gsap.fromTo(img, { xPercent: -7 }, {
                xPercent: 7,
                ease: 'none',
                scrollTrigger: { trigger: img.closest('.o-svc'), containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
            });
        });
    });
}

function zoom() {
    const sec = document.querySelector('[data-zoom]');
    if (!sec) return;
    const words = sec.querySelector('[data-zoom-words]');
    const o = sec.querySelector('[data-zoom-origin]');
    const lines = sec.querySelectorAll('.o-zoom-w > span');
    const fade = sec.querySelectorAll('[data-zoom-label], [data-zoom-sub]');

    // the zoom pivots on the hollow of the "o" (offsets ignore transforms, so this stays stable)
    const origin = () => {
        let x = o.offsetWidth / 2, y = o.offsetHeight * 0.6, n = o;
        while (n && n !== words) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
        return `${x}px ${y}px`;
    };

    const setDolly = (v) => {
        const fx = window.__fx;
        if (!fx) return;
        gsap.killTweensOf(fx.world, 'dolly');
        fx.world.dolly = v;
    };
    const resetDolly = () => window.__fx && gsap.to(window.__fx.world, { dolly: 0, duration: 1.4, ease: 'power2.inOut' });

    gsap.set(lines, { yPercent: 110 });
    gsap.set(fade, { autoAlpha: 0 });

    gsap.timeline({
        scrollTrigger: {
            trigger: sec,
            start: 'top top',
            end: '+=280%',
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            // only fly the camera while this section is on screen; jumping past it must not leave it in the tunnel
            onUpdate: (self) => { if (self.isActive) setDolly(gsap.utils.clamp(0, 1, (self.progress - 0.5) / 0.5) * 12); },
            onToggle: (self) => { if (!self.isActive) resetDolly(); },
        },
    })
        .to(fade, { autoAlpha: 1, duration: 0.4 }, 0)
        .add(() => scramble(sec.querySelector('[data-zoom-label]'), { duration: 0.6 }), 0.05)
        .to(lines, { yPercent: 0, duration: 0.55, stagger: 0.35, ease: 'power3.out' }, 0.1)
        .to(lines[0], { opacity: 0.18, duration: 0.3 }, 0.75)
        .to(lines[1], { opacity: 0.18, duration: 0.3 }, 1.1)
        .to(fade, { autoAlpha: 0, duration: 0.3 }, 1.55)
        .to(lines[0].parentElement, { yPercent: -60, opacity: 0, duration: 0.6, ease: 'power2.in' }, 1.55)
        .to(lines[1].parentElement, { yPercent: -40, opacity: 0, duration: 0.6, ease: 'power2.in' }, 1.6)
        .fromTo(words, { scale: 1, transformOrigin: origin }, { scale: 90, duration: 1.6, ease: 'power3.in', immediateRender: false }, 1.65)
        .to(words, { opacity: 0, duration: 0.3 }, 2.95);
}

function labels() {
    document.querySelectorAll('.o-home .o-label:not([data-zoom-label]), .o-home .o-tag').forEach((el) => {
        ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => scramble(el, { duration: 0.8 }) });
    });
}

function benefits() {
    const roll = document.querySelector('[data-benefit-roll]');
    const items = [...document.querySelectorAll('[data-benefit]')];
    if (!items.length) return;
    const n = items.length;
    let current = -1;

    // the active row is the last one whose top has crossed 62% of the viewport
    const update = () => {
        const line = window.innerHeight * 0.62;
        let idx = 0;
        items.forEach((li, i) => { if (li.getBoundingClientRect().top < line) idx = i; });
        if (idx === current) return;
        current = idx;
        items.forEach((li, i) => li.classList.toggle('is-active', i === idx));
        if (roll) gsap.to(roll, { yPercent: (-100 * idx) / n, duration: 0.8, ease: 'expo.out', overwrite: true });
    };

    ScrollTrigger.create({
        trigger: items[0].parentElement,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: update,
        onRefresh: update,
    });
}

function steps() {
    const list = document.querySelector('[data-steps]');
    if (!list) return;
    gsap.fromTo('[data-steps-fill]', { scaleY: 0 }, {
        scaleY: 1,
        ease: 'none',
        scrollTrigger: { trigger: list, start: 'top 60%', end: 'bottom 60%', scrub: 0.6 },
    });
    list.querySelectorAll('[data-step]').forEach((step) => {
        ScrollTrigger.create({
            trigger: step,
            start: 'top 60%',
            onEnter: () => step.classList.add('is-active'),
            onLeaveBack: () => step.classList.remove('is-active'),
        });
    });
}

function cta() {
    const el = document.querySelector('[data-cta]');
    if (!el) return;
    gsap.fromTo(el, { scale: 0.9, borderRadius: 64 }, {
        scale: 1,
        borderRadius: 32,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'top 35%', scrub: true },
    });
}

/* ---------------------------------------------------------------- */

function ticker() {
    const track = document.querySelector('[data-ticker]');
    if (!track) return null;
    const first = track.children[0];
    let width = first.offsetWidth;
    let x = 0;
    let dir = -1;
    let boost = 0;
    const skew = gsap.quickTo(track, 'skewX', { duration: 0.5, ease: 'power3.out' });

    const st = ScrollTrigger.create({
        trigger: track,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate(self) {
            const v = self.getVelocity();
            dir = self.direction === 1 ? -1 : 1;
            boost = Math.min(Math.abs(v) / 120, 16);
            skew(gsap.utils.clamp(-8, 8, v / -260));
        },
    });

    const tick = (time, delta) => {
        const step = (0.045 + boost * 0.02) * delta;
        boost *= 0.92;
        if (boost < 0.05) skew(0);
        x += dir * step;
        if (x <= -width) x += width;
        if (x > 0) x -= width;
        gsap.set(track, { x });
    };
    gsap.ticker.add(tick);

    const onResize = () => { width = first.offsetWidth; };
    window.addEventListener('resize', onResize);

    return () => {
        gsap.ticker.remove(tick);
        window.removeEventListener('resize', onResize);
        st.kill();
    };
}

function magnetic() {
    if (window.matchMedia('(pointer: coarse)').matches) return null;
    const offs = [];
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
        const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3.out' });
        const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3.out' });
        const move = (e) => {
            const r = el.getBoundingClientRect();
            xTo((e.clientX - (r.left + r.width / 2)) * 0.28);
            yTo((e.clientY - (r.top + r.height / 2)) * 0.38);
        };
        const leave = () => {
            gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.4)' });
        };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        offs.push(() => {
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerleave', leave);
        });
    });
    return () => offs.forEach((f) => f());
}

function spotlight() {
    const move = (e) => {
        const card = e.target.closest?.('[data-spotlight]');
        if (!card) return;
        const r = card.getBoundingClientRect();
        card.style.setProperty('--sx', `${e.clientX - r.left}px`);
        card.style.setProperty('--sy', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', move, { passive: true });
    return () => document.removeEventListener('pointermove', move);
}
