'use client';
import { useEffect, useRef } from 'react';

const STATS = [
    { target: 60, percent: 95, title: 'AI Specialists' },
    { target: 110, percent: 100, title: 'Total Projects Successfully Delivered' },
    { target: 10, percent: 85, title: 'Custom AI Applications' },
    { target: 6, percent: 90, title: 'Years of Industry Experience' },
];

export default function StatsBar() {
    const gridRef = useRef(null);

    useEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        const counters = grid.querySelectorAll('.sg-number');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;

                grid.classList.add('in-view');

                counters.forEach((el) => {
                    const target = parseInt(el.dataset.target, 10);
                    if (reduced) {
                        el.textContent = target;
                        return;
                    }
                    const duration = 2000;
                    const startTime = performance.now();
                    const update = (t) => {
                        const progress = Math.min((t - startTime) / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        el.textContent = Math.floor(eased * target);
                        if (progress < 1) requestAnimationFrame(update);
                        else el.textContent = target;
                    };
                    requestAnimationFrame(update);
                });

                observer.disconnect();
            });
        }, { threshold: 0.3 });

        observer.observe(grid);
        return () => observer.disconnect();
    }, []);

    return (
        <section id="stats" className="stats-bar-section">
            <div className="container">
                <div className="stats-grid reveal-up" ref={gridRef}>
                    {STATS.map((s, i) => (
                        <div className="stat-col" key={s.title} style={{ '--fill': `${s.percent}%` }}>
                            <span className="sg-index">{String(i + 1).padStart(2, '0')}</span>
                            <div className="sg-value">
                                <span className="sg-number" data-target={s.target}>0</span>
                                <span className="sg-plus">+</span>
                            </div>
                            <div className="sg-bar"><span className="sg-bar-fill"></span></div>
                            <p className="sg-label">{s.title}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
