'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const NAV_OFFSET = -88;

/**
 * Site-wide smooth scrolling. Lenis drives the scroll position and GSAP's ticker
 * drives Lenis, so ScrollTrigger animations stay perfectly in step with the page.
 * In-page anchor links (#id and /#id on the home page) glide instead of jumping.
 */
export default function SmoothScroll() {
    const pathname = usePathname();

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const lenis = new Lenis({
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
            wheelMultiplier: 0.95,
            touchMultiplier: 1.4,
        });
        window.__lenis = lenis;

        lenis.on('scroll', ScrollTrigger.update);
        const raf = (time) => lenis.raf(time * 1000);
        gsap.ticker.add(raf);
        gsap.ticker.lagSmoothing(0);

        const onClick = (e) => {
            const a = e.target.closest('a[href*="#"]');
            if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey) return;
            const url = new URL(a.href, window.location.href);
            if (url.pathname !== window.location.pathname || !url.hash || url.hash === '#') return;
            const target = document.querySelector(url.hash);
            if (!target) return;
            e.preventDefault();
            lenis.scrollTo(target, { offset: url.hash === '#hero' ? 0 : NAV_OFFSET, duration: 1.4 });
            history.replaceState(null, '', url.hash);
        };
        document.addEventListener('click', onClick);

        return () => {
            document.removeEventListener('click', onClick);
            gsap.ticker.remove(raf);
            lenis.destroy();
            window.__lenis = undefined;
        };
    }, []);

    // new page: start at the top and let ScrollTrigger re-measure
    useEffect(() => {
        window.__lenis?.scrollTo(0, { immediate: true });
        const id = requestAnimationFrame(() => ScrollTrigger.refresh());
        return () => cancelAnimationFrame(id);
    }, [pathname]);

    return null;
}
