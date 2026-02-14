'use client';
import { useEffect, useRef } from 'react';

export default function Process() {
    const lineRef = useRef(null);

    useEffect(() => {
        const line = lineRef.current;
        if (!line) return;
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) line.classList.add('active');
            });
        }, { threshold: 0.2 });
        observer.observe(line.parentElement);
        return () => observer.disconnect();
    }, []);

    const steps = [
        { num: 1, title: 'Discovery & Requirements', desc: 'We begin by understanding your goals, outlining key features, functionalities and gathering all the information needed to move the project forward.' },
        { num: 2, title: 'Strategy & Concept Development', desc: 'We shape your idea into a clear concept and build a structured plan to guide the project from start to finish.' },
        { num: 3, title: 'Design & Build', desc: 'Our team works on both the visual design and technical development to bring your vision to life.' },
        { num: 4, title: 'Testing & Final Touches', desc: 'We thoroughly test the product, refine each detail, and make sure everything is ready for launch.' },
        { num: 5, title: 'Launch & Ongoing Support', desc: 'After launch, ORCLOID provides support through updates, maintenance, and technical assistance as needed.' },
    ];

    return (
        <section id="process" className="process-section">
            <div className="container">
                <div className="section-header reveal-up">
                    <span className="section-tag">Our Process</span>
                    <h2 className="section-title">From <span className="accent-text">Idea to Launch</span></h2>
                </div>
                <div className="process-timeline">
                    <div className="process-line" id="process-line" ref={lineRef}></div>
                    {steps.map((s) => (
                        <div className="process-step reveal-up" key={s.num}>
                            <div className="process-dot"><span>{s.num}</span></div>
                            <div className="process-content">
                                <h3>{s.title}</h3>
                                <p>{s.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
