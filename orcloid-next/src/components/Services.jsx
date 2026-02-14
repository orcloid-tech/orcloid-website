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
        { id: 'svc-custom', title: 'Customized Blockchain Development', desc: 'Custom blockchain solutions provide stronger security, lower costs, faster transactions, and simpler data management with real-time updates and easy data migration.', icon: <><rect x="4" y="4" width="40" height="40" rx="8" /><path d="M16 16l8 8-8 8M26 32h10" /></> },
        { id: 'svc-poc', title: 'Proof of Concept (POC)', desc: 'POC blockchain development allows businesses to test ideas before full-scale implementation, reducing risks and validating technical feasibility.', icon: <><circle cx="24" cy="24" r="18" /><path d="M24 14v10l7 7" /></> },
        { id: 'svc-game', title: 'Blockchain Game Development', desc: 'Blockchain-based games with NFT support and smart contracts that give players full control over their in-game assets through play-to-earn ecosystems.', icon: <><rect x="4" y="12" width="40" height="24" rx="12" /><circle cx="16" cy="22" r="2" fill="currentColor" /><circle cx="16" cy="28" r="2" fill="currentColor" /><circle cx="34" cy="21" r="3" /><circle cx="38" cy="27" r="2" /></> },
        { id: 'svc-dapp', title: 'Blockchain DApp Development', desc: 'Decentralized applications for finance, gaming, and logistics — designed to match business needs and supported by smart contracts.', icon: <><circle cx="24" cy="24" r="18" /><ellipse cx="24" cy="24" rx="8" ry="18" /><path d="M6 24h36" /></> },
        { id: 'svc-smart', title: 'Smart Contract Development', desc: 'Secure smart contracts that automate processes across DeFi, logistics, finance, and more — removing the need for manual handling or third-party control.', icon: <><path d="M24 4L6 12v12c0 11 18 20 18 20s18-9 18-20V12L24 4z" /><path d="M16 24l5 5 11-11" /></> },
        { id: 'svc-wallet', title: 'Crypto Wallet Development', desc: 'Secure wallets with QR code scanning and biometric login, giving users a simple and reliable way to manage their digital assets.', icon: <><rect x="4" y="10" width="40" height="28" rx="4" /><path d="M4 18h40" /><circle cx="36" cy="28" r="3" /></> },
        { id: 'svc-layer2', title: 'Layer 2 Development', desc: 'Layer 2 solutions using Polygon, Optimism, and Arbitrum for faster performance and better scalability in Web3 projects.', icon: <><path d="M4 32l20 10 20-10" /><path d="M4 24l20 10 20-10" /><path d="M4 16l20 10 20-10L24 6 4 16z" /></> },
        { id: 'svc-token', title: 'Asset Tokenization', desc: 'Platforms for asset tokenization that support digital marketplaces, increase liquidity, and help businesses enter new revenue channels.', icon: <><circle cx="24" cy="24" r="18" /><path d="M24 14v20M18 18h12M18 30h12" /></> },
        { id: 'svc-ico', title: 'ICO & IEO Development', desc: 'ICO/IEO platforms that support token launches, investor dashboards, and exchange listings backed by secure development and regulatory standards.', icon: <><path d="M24 4l6 12h14l-11 8 4 14-13-10-13 10 4-14L4 16h14z" /></> },
    ];

    return (
        <section id="pro-services" className="pro-services">
            <div className="container">
                <div className="section-header reveal-up">
                    <span className="section-tag">What We Do</span>
                    <h2 className="section-title">Professional Blockchain <span className="accent-text">Development Services</span></h2>
                    <p className="section-desc">Use blockchain technology to create secure, scalable, and future-ready solutions. Our team of experts provides effective execution, building a strong foundation for long-term success.</p>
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
