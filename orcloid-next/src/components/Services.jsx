'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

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
                if (glow) {
                    glow.style.top = `${y * 100 - 50}%`;
                    glow.style.left = `${x * 100 - 50}%`;
                }
            };
            const onLeave = () => {
                card.style.transform = '';
            };
            card.addEventListener('mousemove', onMove);
            card.addEventListener('mouseleave', onLeave);
        });
    }, []);

    const services = [
        {
            id: 'svc-custom',
            category: 'CONSULTING',
            title: 'AI Consulting',
            href: '/services/ai-agent-development-company',
            desc: 'Our AI consulting services help you identify where artificial intelligence can deliver real business value. We assess your existing systems and outline a clear action plan.',
            imgDark: '/img/WhatsApp Image 2026-03-27 at 12.53.52 PM (1).jpeg',
            imgLight: '/img/WhatsApp Image 2026-03-27 at 12.53.52 PM.jpeg'
        },
        {
            id: 'svc-poc',
            category: 'DEVELOPMENT',
            title: 'Generative AI Development',
            href: '/services/generative-ai-development',
            desc: 'We develop generative AI solutions that create written content, visuals, summaries, and structured insights based on your business data.',
            imgDark: '/img/WhatsApp Image 2026-03-27 at 1.05.54 PM (1).jpeg',
            imgLight: '/img/WhatsApp Image 2026-03-27 at 1.07.49 PM (1).jpeg'
        },
        {
            id: 'svc-game',
            category: 'AGENTS / AUTOMATION',
            title: 'AI Agent Development',
            href: '/services/ai-agent-development-company',
            desc: 'We build autonomous AI agents that can analyze inputs, make logical decisions, and complete assigned tasks effectively.',
            imgDark: '/img/WhatsApp Image 2026-03-27 at 1.19.08 PM (1).jpeg',
            imgLight: '/img/WhatsApp Image 2026-03-27 at 1.19.08 PM.jpeg'
        },
        {
            id: 'svc-dapp',
            category: 'INTEGRATION',
            title: 'AI Integration',
            href: '/services/ai-agent-development-company',
            desc: 'Our team connects AI capabilities with your current software, platforms, and internal tools to improve coordination between systems.',
            imgDark: '/img/WhatsApp Image 2026-03-27 at 2.19.02 PM.jpeg',
            imgLight: '/img/WhatsApp Image 2026-03-27 at 2.19.01 PM.jpeg'
        },
        {
            id: 'svc-smart',
            category: 'ENTERPRISE',
            title: 'Enterprise AI Development',
            href: '/services/generative-ai-development',
            desc: 'We design enterprise-level AI solutions built to manage high volumes of data and complex workflows.',
            imgDark: '/img/WhatsApp Image 2026-03-27 at 2.31.51 PM.jpeg',
            imgLight: '/img/WhatsApp Image 2026-03-27 at 2.31.50 PM.jpeg'
        },
        {
            id: 'svc-wallet',
            category: 'MOBILE / WEB',
            title: 'AI App Development',
            href: '/services/generative-ai-development',
            desc: 'We create intelligent applications for mobile, web, and enterprise use with data-backed insights.',
            imgDark: '/img/WhatsApp Image 2026-03-27 at 2.43.04 PM (1).jpeg',
            imgLight: '/img/WhatsApp Image 2026-03-27 at 2.43.04 PM.jpeg'
        },
        {
            id: 'svc-layer2',
            category: 'SUPPORT',
            title: 'AI Assistants and Chatbots',
            href: '/services/ai-agent-development-company',
            desc: 'Our AI-powered assistants and chatbots manage customer interactions and internal queries efficiently.',
            imgDark: '/img/WhatsApp Image 2026-03-27 at 2.50.01 PM (1).jpeg',
            imgLight: '/img/WhatsApp Image 2026-03-27 at 2.50.01 PM.jpeg'
        },
        {
            id: 'svc-token',
            category: 'VISION',
            title: 'Computer Vision Development',
            href: '/services/generative-ai-development',
            desc: 'We build computer vision systems that detect patterns, classify objects, and monitor environments in real time.',
            imgDark: '/img/Gemini_Generated_Image_rj9cz8rj9cz8rj9c.png',
            imgLight: '/img/Gemini_Generated_Image_t1fqh4t1fqh4t1fq (1).png'
        },
        {
            id: 'svc-ico-strategy',
            category: 'STRATEGY',
            title: 'AI/ML Strategy Consulting',
            href: '/services/ai-agent-development-company',
            desc: 'We guide organizations in defining structured AI and machine learning strategies, identifying priority use cases.',
            imgDark: '/img/WhatsApp Image 2026-03-27 at 7.57.24 PM (1).jpeg',
            imgLight: '/img/WhatsApp Image 2026-03-27 at 7.57.24 PM.jpeg'
        },
        {
            id: 'svc-adaptive',
            category: 'FLEXIBILITY',
            title: 'Adaptive AI Development',
            href: '/services/llm-development',
            desc: 'We create AI systems that adjust based on new data and changing operational needs to maintain performance.',
            imgDark: '/img/WhatsApp Image 2026-03-27 at 5.23.58 PM (1).jpeg',
            imgLight: '/img/WhatsApp Image 2026-03-27 at 5.23.58 PM.jpeg'
        },
    ];


    const [activePage, setActivePage] = (typeof window !== 'undefined') ? require('react').useState(0) : [0, () => { }];

    useEffect(() => {
        const grid = gridRef.current;
        if (!grid) return;

        const handleScroll = () => {
            const scrollLeft = grid.scrollLeft;
            const cardWidth = grid.querySelector('.service-card')?.offsetWidth + 24 || 364; // card + gap
            const newIndex = Math.round(scrollLeft / cardWidth);
            if (activePage !== newIndex) setActivePage(newIndex);
        };

        grid.addEventListener('scroll', handleScroll);
        return () => grid.removeEventListener('scroll', handleScroll);
    }, [activePage]);

    const scrollToPage = (index) => {
        const grid = gridRef.current;
        if (!grid) return;
        const cardWidth = grid.querySelector('.service-card')?.offsetWidth + 24 || 364;
        grid.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
    };

    const scroll = (direction) => {
        const grid = gridRef.current;
        if (!grid) return;
        const cardWidth = grid.querySelector('.service-card')?.offsetWidth + 24 || 364;
        const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
        grid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    };

    return (
        <section id="pro-services" className="pro-services">
            <div className="container">
                <div className="section-header reveal-up">
                    <h2 className="section-title">Professional AI Development <br /><span className="accent-text">Services Designed for <br />Modern Businesses</span></h2>
                    <p className="section-desc">We deliver end-to-end AI development services that help businesses automate operations, improve efficiency, and explore new digital opportunities.</p>
                </div>

                <div className="services-slider-wrapper">
                    <div className="services-grid slider" ref={gridRef}>
                        {services.map((s) => (
                            <div className="service-card reveal-up" id={s.id} key={s.id}>
                                <div className="card-visual">
                                    <Image
                                        src={s.imgDark}
                                        className="card-img card-img-dark"
                                        alt={s.title}
                                        fill
                                        sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 400px"
                                    />
                                    <Image
                                        src={s.imgLight}
                                        className="card-img card-img-light"
                                        alt={s.title}
                                        fill
                                        sizes="(max-width: 600px) 100vw, (max-width: 1024px) 50vw, 400px"
                                    />
                                    <div className="card-overlay"></div>
                                </div>

                                <div className="card-content">
                                    <span className="card-category">{s.category}</span>
                                    <h3>{s.title}</h3>
                                    <p>{s.desc}</p>
                                    <a href={s.href} className="card-link">Learn More <span>→</span></a>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="slider-nav">
                        <button className="slider-btn prev" onClick={() => scroll('left')}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M15 18l-6-6 6-6" /></svg>
                        </button>
                        <div className="slider-dots">
                            {services.map((_, i) => (
                                <span
                                    key={i}
                                    className={`dot ${activePage === i ? 'active' : ''}`}
                                    onClick={() => scrollToPage(i)}
                                ></span>
                            ))}
                        </div>
                        <button className="slider-btn next" onClick={() => scroll('right')}>
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M9 18l6-6-6-6" /></svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}

