'use client';
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const SERVICES = [
    {
        id: 'svc-custom',
        href: '/services/ai-agent-development-company',
        category: 'CONSULTING',
        title: 'AI Consulting',
        desc: 'Our AI consulting services help you identify where artificial intelligence can deliver real business value. We assess your existing systems and outline a clear action plan.',
        imgDark: '/img/ai-consulting-dark.png',
        imgLight: '/img/ai-consulting.png'
    },
    {
        id: 'svc-poc',
        href: '/services/generative-ai-development',
        category: 'DEVELOPMENT',
        title: 'Generative AI Development',
        desc: 'We develop generative AI solutions that create written content, visuals, summaries, and structured insights based on your business data.',
        imgDark: '/img/generative-ai-dark.png',
        imgLight: '/img/generative-ai.png'
    },
    {
        id: 'svc-game',
        href: '/services/ai-agent-development-company',
        category: 'AGENTS / AUTOMATION',
        title: 'AI Agent Development',
        desc: 'We build autonomous AI agents that can analyze inputs, make logical decisions, and complete assigned tasks effectively.',
        imgDark: '/img/ai-agent-dark.png',
        imgLight: '/img/ai-agent.png'
    },
    {
        id: 'svc-dapp',
        href: '/services/ai-integration',
        category: 'INTEGRATION',
        title: 'AI Integration',
        desc: 'Our team connects AI capabilities with your current software, platforms, and internal tools to improve coordination between systems.',
        imgDark: '/img/ai-integration-dark.png',
        imgLight: '/img/ai-integration.png'
    },
    {
        id: 'svc-smart',
        href: '/services/enterprise-ai-development',
        category: 'ENTERPRISE',
        title: 'Enterprise AI Development',
        desc: 'We design enterprise-level AI solutions built to manage high volumes of data and complex workflows.',
        imgDark: '/img/enterprise-ai-dark.png',
        posDark: '12% center',
        imgLight: '/img/enterprise-ai.png',
        posLight: '12% center'
    },
    {
        id: 'svc-wallet',
        href: '/services/ai-app-development',
        category: 'MOBILE / WEB',
        title: 'AI App Development',
        desc: 'We create intelligent applications for mobile, web, and enterprise use with data-backed insights.',
        imgDark: '/img/ai-app-dark.png',
        posDark: '15% center',
        imgLight: '/img/ai-app.png',
        posLight: '15% center'
    },
    {
        id: 'svc-layer2',
        href: '/services/ai-assistants-chatbot-development',
        category: 'SUPPORT',
        title: 'AI Assistants and Chatbots',
        desc: 'Our AI-powered assistants and chatbots manage customer interactions and internal queries efficiently.',
        imgDark: '/img/ai-chatbot-dark.png',
        posDark: '85% center',
        imgLight: '/img/ai-chatbot.png',
        posLight: '85% center'
    },
    {
        id: 'svc-token',
        href: '/services/computer-vision-development',
        category: 'VISION',
        title: 'Computer Vision Development',
        desc: 'We build computer vision systems that detect patterns, classify objects, and monitor environments in real time.',
        imgDark: '/img/computer-vision-dark.png',
        imgLight: '/img/computer-vision.png'
    },
    {
        id: 'svc-ico-strategy',
        href: '/services/ai-ml-strategy-consulting',
        category: 'STRATEGY',
        title: 'AI/ML Strategy Consulting',
        desc: 'We guide organizations in defining structured AI and machine learning strategies, identifying priority use cases.',
        imgDark: '/img/ai-strategy-dark.png',
        imgLight: '/img/ai-strategy.png'
    },
    {
        id: 'svc-adaptive',
        href: '/services/adaptive-ai-development',
        category: 'FLEXIBILITY',
        title: 'Adaptive AI Development',
        desc: 'We create AI systems that adjust based on new data and changing operational needs to maintain performance.',
        imgDark: '/img/adaptive-ai-dark.png',
        imgLight: '/img/adaptive-ai.png'
    },
];

const COUNT = SERVICES.length;
const AUTOPLAY_MS = 5500;

const pad = (n) => String(n).padStart(2, '0');

// shortest signed distance from the active item on a loop (so the dial wraps smoothly)
const offsetFrom = (index, active) => {
    let d = (index - active) % COUNT;
    if (d > COUNT / 2) d -= COUNT;
    if (d < -COUNT / 2) d += COUNT;
    return d;
};

export default function Services() {
    const [active, setActive] = useState(0);
    const [paused, setPaused] = useState(false);
    const [inView, setInView] = useState(false);
    const sectionRef = useRef(null);

    // only auto-advance while the section is on screen
    useEffect(() => {
        const el = sectionRef.current;
        if (!el || typeof IntersectionObserver === 'undefined') return;
        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { threshold: 0.35 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!inView || paused) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const timer = setTimeout(() => setActive((a) => (a + 1) % COUNT), AUTOPLAY_MS);
        return () => clearTimeout(timer);
    }, [active, inView, paused]);

    const go = (dir) => setActive((a) => (a + dir + COUNT) % COUNT);

    const onKeyDown = (e) => {
        if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); go(1); }
        if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
    };

    return (
        <section id="pro-services" className="pro-services" ref={sectionRef}>
            <div className="container">
                <div className="section-header reveal-up">
                    <h2 className="section-title">Professional AI Development <br /><span className="accent-text">Services Designed for <br />Modern Businesses</span></h2>
                    <p className="section-desc">We deliver end-to-end AI development services that help businesses automate operations, improve efficiency, and explore new digital opportunities.</p>
                </div>

                <div
                    className="sd"
                    onMouseEnter={() => setPaused(true)}
                    onMouseLeave={() => setPaused(false)}
                    onKeyDown={onKeyDown}
                >
                    {/* ---- left: dial + active heading ---- */}
                    <div className="sd-left">
                        <div className="sd-dial" role="tablist" aria-label="AI services">
                            <div className="sd-ring" aria-hidden="true"></div>

                            {SERVICES.map((s, i) => {
                                const d = offsetFrom(i, active);
                                return (
                                    <button
                                        key={s.id}
                                        type="button"
                                        role="tab"
                                        aria-selected={d === 0}
                                        aria-label={s.title}
                                        className={`sd-item ${d === 0 ? 'is-active' : ''}`}
                                        style={{ '--d': d, '--abs': Math.abs(d) }}
                                        onClick={() => setActive(i)}
                                    >
                                        <span className="sd-dot"></span>
                                        <span className="sd-num">{pad(i + 1)}</span>
                                    </button>
                                );
                            })}

                            <div className="sd-pointer" aria-hidden="true"></div>

                            {/* active heading and text, one at a time */}
                            <div className="sd-text" aria-live="polite">
                                {SERVICES.map((s, i) => (
                                    <div key={s.id} className={`sd-text-item ${i === active ? 'is-active' : ''}`}>
                                        <span className="sd-cat">{s.category}</span>
                                        <h3 className="sd-title">{s.title}</h3>
                                        <p className="sd-desc">{s.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="sd-controls">
                            <button type="button" className="sd-btn" onClick={() => go(-1)} aria-label="Previous service">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M18 15l-6-6-6 6" /></svg>
                            </button>
                            <button type="button" className="sd-btn" onClick={() => go(1)} aria-label="Next service">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2"><path d="M6 9l6 6 6-6" /></svg>
                            </button>
                            <span className="sd-count">{pad(active + 1)} <i>/</i> {pad(COUNT)}</span>
                            <span className="sd-progress" aria-hidden="true">
                                <span
                                    key={`${active}-${paused}`}
                                    className={`sd-progress-fill ${inView && !paused ? 'run' : ''}`}
                                ></span>
                            </span>
                        </div>
                    </div>

                    {/* ---- right: the service card ---- */}
                    <div className="sd-right">
                        <div className="sd-cards">
                            {SERVICES.map((s, i) => (
                                <article key={s.id} id={s.id} className={`sd-card ${i === active ? 'is-active' : ''}`} aria-hidden={i !== active}>
                                    <div className="sd-card-visual">
                                        <Image src={s.imgDark} className="card-img card-img-dark" alt={s.title} fill sizes="(max-width: 900px) 100vw, 560px" style={s.posDark ? { objectPosition: s.posDark } : undefined} />
                                        <Image src={s.imgLight} className="card-img card-img-light" alt={s.title} fill sizes="(max-width: 900px) 100vw, 560px" style={s.posLight ? { objectPosition: s.posLight } : undefined} />
                                        <span className="sd-card-index">{pad(i + 1)}</span>
                                    </div>
                                    <div className="sd-card-foot">
                                        <span className="sd-card-title">{s.title}</span>
                                        <a href={s.href} className="card-link" tabIndex={i === active ? 0 : -1}>Learn More <span>→</span></a>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
