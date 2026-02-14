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

    return (
        <section id="hero" className="hero-banner">
            <div className="hero-banner-content">
                <div className="hero-badge reveal-up">
                    <span className="badge-dot"></span>
                    Blockchain Development Company
                </div>
                <h1 className="hero-title reveal-up">
                    <span className="hero-line1">Engineering</span>
                    <span className="hero-line2">Decentralized</span>
                    <span className="hero-line3"><span className="accent-text">Intelligence</span></span>
                </h1>
                <p className="hero-subtitle reveal-up">
                    We build secure, scalable blockchain infrastructure, smart contracts, and decentralized applications that power
                    the future of digital innovation.
                </p>
                <div className="hero-buttons reveal-up">
                    <a href="#pro-services" className="btn-primary" id="hero-cta-primary">
                        <span>Explore Services</span>
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </a>
                    <a href="#trusted" className="btn-secondary" id="hero-cta-secondary">
                        <span>Learn More</span>
                    </a>
                </div>
            </div>
            <div className="hero-visual">
                <div className="orb-container" id="orb-container" ref={containerRef}>
                    <div className="orb-ring orb-ring-1"></div>
                    <div className="orb-ring orb-ring-2"></div>
                    <div className="orb-ring orb-ring-3"></div>
                    <div className="orb-core" id="orb-core" ref={orbRef}>
                        <Image src="/orcloid-logo.png" alt="ORCLOID Logo" className="orb-logo" width={240} height={240} />
                    </div>
                    <div className="orbit-icon orbit-icon-1" title="Artificial Intelligence">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M12 2a4 4 0 014 4v1a1 1 0 001 1h1a4 4 0 010 8h-1a1 1 0 00-1 1v1a4 4 0 01-8 0v-1a1 1 0 00-1-1H6a4 4 0 010-8h1a1 1 0 001-1V6a4 4 0 014-4z" />
                            <circle cx="12" cy="12" r="3" />
                        </svg>
                    </div>
                    <div className="orbit-icon orbit-icon-2" title="Blockchain">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <rect x="1" y="4" width="8" height="8" rx="1" />
                            <rect x="15" y="4" width="8" height="8" rx="1" />
                            <rect x="8" y="12" width="8" height="8" rx="1" />
                            <path d="M9 8h6M12 12V8" />
                        </svg>
                    </div>
                    <div className="orbit-icon orbit-icon-3" title="Cloud">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M18 10h-1.26A8 8 0 109 20h9a5 5 0 000-10z" />
                        </svg>
                    </div>
                    <div className="orbit-icon orbit-icon-4" title="Security">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                    </div>
                </div>
            </div>
        </section>
    );
}
