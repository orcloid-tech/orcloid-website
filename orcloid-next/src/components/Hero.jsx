'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

export default function Hero() {
    const orbRef = useRef(null);
    const containerRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        const orb = orbRef.current;
        if (!container || !orb) return;

        const onMove = (e) => {
            const rect = container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            orb.style.transform = `translateY(${Math.sin(Date.now() / 1000) * -15}px) rotateY(${x * 30}deg) rotateX(${-y * 30}deg)`;
        };
        const onLeave = () => { orb.style.transform = ''; };

        container.addEventListener('mousemove', onMove);
        container.addEventListener('mouseleave', onLeave);
        return () => {
            container.removeEventListener('mousemove', onMove);
            container.removeEventListener('mouseleave', onLeave);
        };
    }, []);

    const splitWords = (text, baseDelay, extraClass = "") => {
        return text.split(' ').map((word, index) => (
            <span 
                key={index} 
                className={`reveal-char ${extraClass}`} 
                style={{ 
                    transitionDelay: `${baseDelay + (index * 0.15)}s`,
                    marginRight: '0.3em'
                }}
            >
                {word}
            </span>
        ));
    };

    return (
        <section id="hero" className="hero-banner">
            <div className="hero-banner-content">
                <div className="hero-badge reveal-left" style={{ transitionDelay: '0.1s' }}>
                    <span className="badge-dot"></span>
                    AI & Blockchain Development Company
                </div>
                <h1 className="hero-title">
                    <span className="hero-line1">
                        {splitWords("AI Development", 0.3)}
                    </span>
                    <span className="hero-line2">
                        {splitWords("Company Delivering", 0.7)}
                    </span>
                    <span className="hero-line3">
                        {splitWords("Intelligent Business", 1.2, "accent-text")}
                    </span>
                    <span className="hero-line4">
                        {splitWords("Solutions", 1.5, "accent-text")}
                    </span>
                </h1>
                <p className="hero-subtitle reveal-left" style={{ transitionDelay: '0.5s' }}>
                    ORCLOID is a trusted AI development company delivering AI solutions for fintech and enterprises to streamline workflows and boost efficiency.
                </p>
                <div className="hero-buttons reveal-left" style={{ transitionDelay: '0.7s' }}>
                    <a href="#pro-services" className="btn-primary" id="hero-cta-primary">
                        <span>Explore Services</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                </div>
            </div>
            <div className="hero-visual">
                <div className="orb-container" id="orb-container" ref={containerRef}>
                    <div className="orb-ring orb-ring-1"></div>
                    <div className="orb-ring orb-ring-2"></div>
                    <div className="orb-ring orb-ring-3"></div>
                    <div className="orb-core" id="orb-core" ref={orbRef}>
                        <Image src="/orcloid-logo-light.jpg" alt="ORCLOID Logo" className="orb-logo light-theme-logo" width={240} height={240} />
                        <Image src="/orcloid-logo-dark.jpg" alt="ORCLOID Logo" className="orb-logo dark-theme-logo" width={240} height={240} />
                    </div>
                    <div className="orbit-icon orbit-icon-1" title="Brainstorming & Strategy">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                            <path d="M12 5c-3.3 0-6 2.7-6 6 0 1.8 1 3.4 2.5 4.3.5.3.8.8.8 1.4v.3c0 .6.4 1 1 1h3.4c.6 0 1-.4 1-1v-.3c0-.6.3-1.1.8-1.4 1.5-.9 2.5-2.5 2.5-4.3 0-3.3-2.7-6-6-6z" />
                            <path d="M9 21h6M10 18h4" strokeLinecap="round" />
                            <circle cx="12" cy="11" r="2" fill="currentColor" fillOpacity="0.2" />
                            <path d="M12 7v2M9 8l1 1M15 8l-1 1" strokeOpacity="0.6" />
                        </svg>
                    </div>
                    <div className="orbit-icon orbit-icon-2" title="Fintech & Digital Assets">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                            <path d="M19 8c0 1.7-3.1 3-7 3S5 9.7 5 8m14 0c0-1.7-3.1-3-7-3S5 6.3 5 8m14 0v8c0 1.7-3.1 3-7 3s-7-1.3-7-3V8" />
                            <path d="M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" strokeOpacity="0.5" />
                            <circle cx="12" cy="8" r="2" fill="currentColor" fillOpacity="0.2" />
                        </svg>
                    </div>

                    <div className="orbit-icon orbit-icon-3" title="Robotics & Core AI">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                            <rect x="5" y="8" width="14" height="10" rx="3" />
                            <circle cx="9" cy="13" r="1.5" fill="currentColor" />
                            <circle cx="15" cy="13" r="1.5" fill="currentColor" />
                            <path d="M10 16h4M7 8l-1-3M17 8l1-3" strokeLinecap="round" />
                            <circle cx="6" cy="5" r="1" />
                            <circle cx="18" cy="5" r="1" />
                            <path d="M9 18v2M15 18v2M12 18v1" strokeOpacity="0.4" />
                        </svg>
                    </div>
                    <div className="orbit-icon orbit-icon-4" title="AI Neural Connectivity">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                            <circle cx="12" cy="12" r="3" fill="currentColor" />
                            <path d="M12 12L12 4M12 12l7 7M12 12l-7 7M12 12H20M12 12H4" strokeOpacity="0.6" />
                            <circle cx="12" cy="4" r="2" strokeDasharray="1 1" />
                            <circle cx="19" cy="19" r="2" strokeDasharray="1 1" />
                            <circle cx="5" cy="19" r="2" strokeDasharray="1 1" />
                            <circle cx="20" cy="12" r="2" strokeDasharray="1 1" />
                            <circle cx="4" cy="12" r="2" strokeDasharray="1 1" />
                        </svg>
                    </div>

                </div>
            </div>
        </section>
    );
}
