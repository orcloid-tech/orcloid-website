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
        { num: 1, title: 'Step 1 – Requirement Gathering & Planning', desc: 'We begin by understanding your business objectives, operational challenges, and expected outcomes. Clear AI goals are defined, and a structured roadmap is prepared to guide the development process. Every milestone is aligned with your business strategy to ensure focused execution.' },
        { num: 2, title: 'Step 2 – Data Collection & Preparation', desc: 'Relevant data is gathered from reliable sources and carefully organized. It is cleaned, structured, and validated to remove inconsistencies and improve quality. A well-prepared dataset creates a strong base for accurate and reliable model training.' },
        { num: 3, title: 'Step 3 – Model Development & Iteration', desc: 'AI models are built using a phased and iterative approach. Performance is evaluated regularly, and improvements are made based on testing results. Continuous refinement helps achieve stable and dependable outcomes.' },
        { num: 4, title: 'Step 4 – Validation & Testing', desc: 'Before deployment, models are tested against real-world scenarios and business requirements. Accuracy, performance stability, and operational compatibility are carefully verified. This stage ensures the solution meets defined objectives.' },
        { num: 5, title: 'Step 5 – Deployment & Monitoring', desc: 'Once approved, the AI solution is deployed into the live environment with structured integration. Ongoing monitoring tracks performance, detects issues, and supports necessary updates. This ensures consistent results and long-term reliability.' },
    ];

    return (
        <section id="process" className="process-section">
            <div className="container">
                <div className="section-header reveal-up">
                    <span className="section-tag">Our Process</span>
                    <h2 className="section-title">A Structured <span className="accent-text">AI Development Approach</span></h2>
                    <p className="section-desc">We follow a structured and practical AI development approach that focuses on clear planning, reliable data handling, systematic model building, detailed validation, and controlled deployment to deliver measurable outcomes.</p>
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
