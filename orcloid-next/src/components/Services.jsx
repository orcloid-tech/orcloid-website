'use client';
import { useEffect, useRef } from 'react';

export default function Services() {
    const gridRef = useRef(null);

    useEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        const cards = grid.querySelectorAll('.service-card');
        cards.forEach((card) => {
            const onMove = (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                const tiltX = (y - 0.5) * -8;
                const tiltY = (x - 0.5) * 8;
                card.style.transform = `translateY(-12px) perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
                const glow = card.querySelector('.card-glow');
                if (glow) { glow.style.top = `${y * 100 - 50}%`; glow.style.left = `${x * 100 - 50}%`; }
            };
            const onLeave = () => { card.style.transform = ''; };
            card.addEventListener('mousemove', onMove);
            card.addEventListener('mouseleave', onLeave);
        });
    }, []);

    const services = [
        { id: 'svc-custom', title: 'AI Consulting', desc: 'Our AI consulting services help you identify where artificial intelligence can deliver real business value. We assess your existing systems, evaluate data quality, and outline a clear action plan that supports practical and goal-oriented implementation.', icon: <><circle cx="24" cy="24" r="20" strokeDasharray="4 4" /><path d="M24 14v10l6 6" /><circle cx="24" cy="24" r="4" fill="var(--teal)" /></> },
        {
            id: 'svc-poc', title: 'Generative AI Development', desc: 'We develop generative AI solutions that create written content, visuals, summaries, and structured insights based on your business data. These tools reduce manual workload, maintain consistency, and support teams across marketing, operations, and product function.', icon: <><path d="M24 8l4 8 8 4-8 4-4 8-4-8-8-4 8-4 4-8z" fill="var(--teal)" style={{ opacity: 0.3 }} /><path d="M36 12l2 4 4 2-4 2-2 4-2-4-4-2 4-2 2-4z" /><path d="M12 30l1.5 3 3 1.5-3 1.5-1.5 3-1.5-3-3-1.5 3-1.5 1.5-3z" /></>
        },
        { id: 'svc-game', title: 'AI Agent Development', desc: 'We build autonomous AI agents that can analyze inputs, make logical decisions, and complete assigned tasks. These agents assist with workflow automation, operational support, and real-time business processes.', icon: <><rect x="10" y="14" width="28" height="20" rx="5" /><path d="M18 14V10c0-2 2-4 6-4s6 2 6 4v4" /><circle cx="18" cy="24" r="2" fill="currentColor" /><circle cx="30" cy="24" r="2" fill="currentColor" /><path d="M20 30h8" /></> },
        { id: 'svc-dapp', title: 'AI Integration', desc: 'Our team connects AI capabilities with your current software, platforms, and internal tools. This structured integration improves coordination between systems while keeping your ongoing operations stable.', icon: <><path d="M12 12h24v24H12z" strokeDasharray="4 4" /><circle cx="12" cy="12" r="4" fill="var(--teal)" /><circle cx="36" cy="36" r="4" fill="var(--teal)" /><circle cx="12" cy="36" r="4" /><circle cx="36" cy="12" r="4" /><path d="M16 12h16M16 36h16M12 16v16M36 16v16" /></> },
        {
            id: 'svc-smart', title: 'Enterprise AI Development', desc: 'We design enterprise-level AI solutions built to manage high volumes of data and complex workflows. These systems improve cross-department collaboration and support structured decision-making at scale.', icon: <><path d="M38 42H10a4 4 0 01-4-4V10a4 4 0 014-4h18l14 14v22a4 4 0 01-4 4z" /><path d="M30 6v14h12" /><path d="M14 26h20M14 32h20M14 20h8" /></>
        },
        {
            id: 'svc-wallet', title: 'AI App Development', desc: 'We create intelligent applications for mobile, web, and enterprise use. These apps offer data-backed insights, smoother user journeys, and improved functionality aligned with business requirements.', icon: <><rect x="12" y="6" width="24" height="36" rx="4" /><path d="M12 12h24M12 36h24" /><circle cx="24" cy="38" r="1.5" /><path d="M20 18h8M20 22h8" /></>
        },
        { id: 'svc-layer2', title: 'AI Assistants and Chatbot Development', desc: 'Our AI-powered assistants and chatbots manage customer interactions and internal queries efficiently. They interpret user intent, provide accurate responses, and reduce the burden on support teams.', icon: <><path d="M40 24c0 8.8-7.2 16-16 16s-16-7.2-16-16 7.2-16 16-16" /><path d="M24 12v12l-6 6" /><circle cx="24" cy="24" r="2" fill="var(--teal)" /><path d="M34 14l6-6M8 40l6-6" /></> },
        {
            id: 'svc-token', title: 'Computer Vision Development', desc: 'We build computer vision systems that detect patterns, classify objects, and monitor environments in real time. These solutions improve inspection processes, security monitoring, and operational accuracy.', icon: <><path d="M4 12V8a4 4 0 014-4h4m24 0h4a4 4 0 014 4v4m0 24v4a4 4 0 01-4 4h-4m-24 0H8a4 4 0 01-4-4v-4" /><circle cx="24" cy="24" r="8" /><circle cx="24" cy="24" r="2" fill="var(--teal)" /></>
        },
        { id: 'svc-ico-strategy', title: 'AI/ML Strategy Consulting', desc: 'We guide organizations in defining structured AI and machine learning strategies. Our approach focuses on identifying priority use cases, planning phased implementation, and aligning technology adoption with business goals.', icon: <><rect x="8" y="8" width="32" height="32" rx="4" /><path d="M16 28l6-6 4 4 8-8" /><path d="M26 18h8v8" /></> },
        { id: 'svc-adaptive', title: 'Adaptive AI Development', desc: 'We create AI systems that adjust based on new data and changing operational needs. These solutions remain flexible, helping businesses maintain performance and respond effectively to growth demands.', icon: <><path d="M24 6c10 0 18 8 18 18s-8 18-18 18S6 34 6 24" /><path d="M16 24a8 8 0 018-8" /><path d="M32 24a8 8 0 01-8 8" /><path d="M24 12v8m8 4h-8" /></> },
    ];

    return (
        <section id="pro-services" className="pro-services">
            <div className="container">
                <div className="section-header reveal-up">
                    <h2 className="section-title">Professional AI Development   <span className="accent-text">Services Designed for Modern Businesses</span></h2>
                    <p className="section-desc">We deliver end-to-end AI development services that help businesses automate operations, improve efficiency, and explore new digital opportunities. From consultation to deployment, our solutions are tailored to your specific goals and workflows.</p>
                </div>
                <div className="services-grid" ref={gridRef}>
                    {services.map((s) => (
                        <div className="service-card reveal-up" id={s.id} key={s.id}>
                            <div className="card-glow"></div>
                            <div className="card-icon">
                                <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5">{s.icon}</svg>
                            </div>
                            <h3>{s.title}</h3>
                            <p>{s.desc}</p>
                            <a href="#" className="card-link">Learn More <span>→</span></a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
