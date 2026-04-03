'use client';
import { useEffect, useRef } from 'react';

export default function StatsBar() {
    const barRef = useRef(null);

    useEffect(() => {
        const bar = barRef.current;
        if (!bar) return;

        const counters = bar.querySelectorAll('.stat-number');
        const rings = bar.querySelectorAll('.ring-progress');
        const circumference = 2 * Math.PI * 52;

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    counters.forEach((el) => {
                        const target = parseInt(el.dataset.target, 10);
                        const duration = 2000;
                        const startTime = performance.now();
                        const update = (t) => {
                            const elapsed = t - startTime;
                            const progress = Math.min(elapsed / duration, 1);
                            const eased = 1 - Math.pow(1 - progress, 3);
                            el.textContent = Math.floor(eased * target);
                            if (progress < 1) requestAnimationFrame(update);
                            else el.textContent = target;
                        };
                        requestAnimationFrame(update);
                    });

                    rings.forEach((circle) => {
                        const percent = parseFloat(circle.getAttribute('data-percent')) || 0;
                        const offset = circumference - (circumference * percent / 100);
                        circle.style.strokeDashoffset = offset;
                    });

                    observer.disconnect();
                }
            });
        }, { threshold: 0.3 });

        observer.observe(bar);
        return () => observer.disconnect();
    }, []);

    const stats = [
        { target: 60, percent: 95, title: 'AI Specialists', desc: '' },
        { target: 110, percent: 100, title: 'Total Projects Successfully Delivered', desc: '' },
        { target: 10, percent: 85, title: 'Custom AI Applications', desc: '' },
        { target: 6, percent: 90, title: 'Years of Industry Experience', desc: '' },
    ];

    return (
        <section id="stats" className="stats-bar-section">
            <div className="container">
                <div className="stats-bar reveal-up" ref={barRef}>
                    {stats.map((s, i) => (
                        <div key={i} style={{ display: 'contents' }}>
                            {i > 0 && <div className="stat-divider" />}
                            <div className="stat-ring-item">
                                <div className="stat-ring-wrap">
                                    <svg className="stat-ring-svg" viewBox="0 0 120 120">
                                        <circle className="ring-bg" cx="60" cy="60" r="52" />
                                        <circle className="ring-progress" cx="60" cy="60" r="52" strokeDasharray="327" strokeDashoffset="327" data-percent={s.percent} />
                                    </svg>
                                    <div className="stat-ring-value">
                                        <span className="stat-number" data-target={s.target}>0</span>
                                        <span className="stat-plus">+</span>
                                    </div>
                                </div>
                                <div className="stat-ring-info">
                                    <h4>{s.title}</h4>
                                    {s.desc ? <p>{s.desc}</p> : null}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
