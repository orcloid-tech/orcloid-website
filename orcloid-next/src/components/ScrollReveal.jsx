'use client';
import { useEffect } from 'react';

export default function ScrollReveal() {
    useEffect(() => {
        const elements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-char');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry, index) => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.classList.add('visible');
                        }, index * 80);
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
        );

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return null;
}
