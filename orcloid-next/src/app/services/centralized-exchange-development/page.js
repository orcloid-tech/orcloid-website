import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'Centralized Crypto Exchange Development Company | Custom CEX Software | ORCLOID',
    description: 'ORCLOID specializes in centralized exchange development, building high-performance CEX platforms with ultra-fast order matching engines, hot/cold wallet security, and deep liquidity.',
    keywords: 'centralized exchange development, cex development company, custom crypto exchange software, white-label exchange',
    alternates: {
        canonical: '/services/centralized-exchange-development',
    },
};

export default function CentralizedExchangeDevelopment() {
    const cexServices = [
        {
            title: 'High-Performance Matching Engine',
            desc: 'We develop the core engine that processes thousands of orders per second with millisecond-level precision, ensuring a lightning-fast trading experience for users regardless of the market scale.'
        },
        {
            title: 'Secure Hot & Cold Wallet Integration',
            desc: 'Our CEX platforms feature institutional-grade security with multi-tier wallet systems. We implement cold storage for the majority of funds and high-security hot wallets for instant user withdrawals.'
        },
        {
            title: 'Unified Liquidity Aggregation',
            desc: 'We provide bridges to major global exchanges to ensure your CEX has deep order books and competitive spreads from day one, allowing users to trade with minimal slippage.'
        },
        {
            title: 'Advanced Order Types support',
            desc: 'ORCLOID builds exchanges with full support for professional trading, including Market, Limit, Stop-Loss, Take-Profit, and OCO (One-Cancels-the-Other) order combinations.'
        },
        {
            title: 'Comprehensive Admin Console',
            desc: 'Take full control of your platform with our powerful backend management. Monitor trade volume, manage user accounts, adjust fee structures, and track real-time fund flows in a clean interface.'
        },
        {
            title: 'Fiat Gateway Integration',
            desc: 'Scale your user base by allowing customers to fund their accounts using traditional bank transfers and credit cards through our secure on-ramp and off-ramp partner integrations.'
        },
        {
            title: 'Robust KYC & AML Integration',
            desc: 'Automate your regulatory compliance with our integrated verification systems, featuring real-time ID checks, face matching, and AML status monitoring for every global user.'
        },
        {
            title: 'Multi-Language & Global Support',
            desc: 'We build platforms designed for global reach, featuring native support for dozens of languages and time zones, ensuring a local feel for every trader regardless of their region.'
        }
    ];

    const adminConsoleFeatures = [
        'Real-time trade & matching engine stats', 'Multi-level user account management dashboard', 'Fee configurator & revenue tracking console', 'Security status & incident alert notification center', 'KYC/AML verification & compliance hub', 'Exchange liquidity & wallet balance monitor', 'Detailed trade audits & historical logs', 'Withdrawal approval & manual override controls', 'Admin staff permission & role management center', 'System-wide maintenance & feature toggles', 'Developer API & SDK management portal', 'Platform-wide notification & email broadcast tool'
    ];

    const exchangeLogicFeatures = [
        'High-speed millisecond order matching math', 'Latency-optimized data monitoring engine nodes', 'Multi-exchange WebSocket price connectivity', 'Automated order-book depth synchronization logic', 'Real-time fund management & ledger sync', 'Atomic database transaction management hub', 'Scalable microservices-based CEX architecture', 'Real-time performance monitoring & alerts center', 'Encrypted secure data & session storage layer', 'Fault-tolerant sync & auto-reconnect node logic', 'System-wide log aggregation & audit trail'
    ];

    const securityFeatures = [
        'Military-grade Hot/Cold wallet partitioning', 'Multi-signature safeguards for large fund movements', 'End-to-end data encryption (AES-256 GCM)', 'Advanced DDoS protection for web/API endpoints', 'IP whitelisting & rate-limit logic protocols', 'Regular penetration & logic security audits', 'Threat detection and automated halts center', 'Hardware security module (HSM) support', 'Encrypted database for sensitive gateway logs', 'Strict session & login management hub'
    ];

    const faqData = [
        { q: '1. What is centralized exchange (CEX) development?', a: 'Centralized exchange development is the process of building a trading platform where the operator manages the order book, secures user funds in custodial wallets, and facilitates trades between users in a fast, centralized environment. CEXs are the most popular type of exchange due to their speed and user-friendly features.' },
        { q: '2. How secure is a centralized exchange?', a: 'Security is the highest priority for any CEX. We implement multi-tier wallet systems—where the majority of funds are in offline "Cold Storage" and only a small portion is in a secure "Hot Wallet" for withdrawals. We also use multi-signature protocols and regular external audits to ensure unshakeable asset safety.' },
        { q: '3. What is a "Matching Engine" and why is speed important?', a: 'The matching engine is the heart of the exchange. It is the software that matches buy orders with sell orders. Speed is critical for professional traders who need high-frequency execution to capture market opportunities. Our engines are built for millisecond performance at massive scale.' },
        { q: '4. Do you provide liquidity for new exchanges?', a: 'Yes. We provide technical bridges that connect your new exchange to some of the world\'s largest liquidity pools. This ensures your order books are full and your users can execute trades at competitive prices the moment your platform launches.' },
        { q: '5. How long does it take to launch a professional CEX?', a: 'A production-ready CEX with a custom matching engine, user dashboards, and mobile app support typically takes 12-16 weeks to develop and launch, including rigorous stress testing before going live.' }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Centralized Exchange Mastery</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        Top <span className="accent-text">Centralized Exchange Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Build a global trading giant. Our professional centralized exchange development services help you launch secure, high-performance CEX platforms with millisecond matching engines, institutional security, and deep global liquidity.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult CEX Experts
                        </Link>
                    </div>
                    
                    <div className="hero-stats reveal-up" style={{ justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap', display: 'flex', gap: '40px' }}>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>65+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Matching Engine Quants</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>180+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>CEX Systems Built</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>&lt;10ms</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Order Matching Latency</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>30+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Global Liquidity Partners</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* High End Development */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Trading Infrastructure Mastery</span>
                        <h2 className="section-title">High End <span className="accent-text">CEX Exchange Development</span> by ORCLOID Expert</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Are you ready to compete on the world stage of crypto trading? Our centralized exchange development services help you scale your vision by building high-performance hubs with ultra-fast order matching and unshakeable asset security. Whether you need a local trading desk for your region or a massive global exchange with institutional order types, our team of quant engineers helps you design, build, and launch your CEX within 12–16 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '20px auto 0' }}>
                            ORCLOID develops CEX platforms with robust hot/cold wallet partitioning, real-time ledger synchronization, and comprehensive administrative management consoles. We ensure that your platform is not just fast, but also truly compatible with existing mobile banking and KYC infrastructures. Our approach focuses on protocol-level security, high-frequency execution, and providing a seamless dashboard for users to manage their wealth with total confidence.
                        </p>
                    </div>
                    <div className="reveal-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginTop: '40px' }}>
                        {['Millisecond Order Matching', 'Cold Storage Guard', 'Deep Liquidity Bridges', 'Institutional Admin Controls'].map((item, i) => (
                            <div key={i} style={{ padding: '12px 24px', background: 'var(--teal-dim)', color: 'var(--teal)', borderRadius: '50px', border: '1px solid var(--glass-border)', fontSize: '0.95rem', fontWeight: '500' }}>
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Included Services */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">CEX Capabilities</span>
                        <h2 className="section-title">Fully Packed <span className="accent-text">Centralized Exchange</span> Development Solutions</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Build the next trading giant. We provide a full range of services to ensure your CEX is secure, high-performance, and ready for global mass adoption.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {cexServices.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px', color: 'var(--white)' }}>{svc.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6' }}>{svc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Technical Prowess</span>
                        <h2 className="section-title">CEX Platform – <span className="accent-text">Key Features</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            A production-grade centralized exchange needs powerful administrative management, ultra-low latency logic, and military-grade security. Our development solutions feature the core technical layers necessary for a professional trader ecosystem.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--teal-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Exchange Admin</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {adminConsoleFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)', transitionDelay: '100ms' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--blue-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Matching engine Logic</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {exchangeLogicFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12"/></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)', transitionDelay: '200ms' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(234, 179, 8, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Institutional Security</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {securityFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12"/></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Value Proposition</span>
                        <h2 className="section-title">Benefits of Our <span className="accent-text">CEX Exchange</span> Engineering</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Building a trading world with ORCLOID provides the best of both worlds: unshakeable speed and total platform administrative control.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {[
                            { title: 'Extreme Millisecond Speed', desc: 'Our centralized matching engines ensure that users can enter and exit trades with almost zero latency, capturing every market gap instantly.' },
                            { title: 'Total Institutional Security', desc: 'Sleep soundly while managing billions. Our multi-tier wallet systems and HSM-based safeguards ensure that asset security is unshakeable 24/7.' },
                            { title: 'Native Global Liquidity', desc: 'Don\'t launch an empty order book. Our bridges to top global exchanges ensure that every market is deep and competitive from the first second.' },
                            { title: 'Professional Trader Tools', desc: 'Attract the world\'s most high-volume traders with professional-grade order types, including Stop-Loss, Take-Profit, and complex OCO combinations.' },
                            { title: 'Comprehensive Admin Grip', desc: 'Maintain total protocol integrity with our admin console, giving your team power to monitor every trade and manage every user account with ease.' },
                            { title: 'Seamless Regulatory Compliance', desc: 'Scale into any country with confidence. Our integrated KYC/AML systems ensure that you meet global standards while providing a seamless user onboarding.' },
                            { title: 'Production-Ready Expertise', desc: 'Our exchange engineers have built systems for top global giants. We ensure your CEX is secure, stable, and ready for high-volume traders.' }
                        ].map((item, i) => (
                            <div key={i} className="service-card reveal-up">
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px' }}>{item.title}</h3>
                                <p style={{ color: 'var(--silver)' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* White Label Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Rapid Market Launch</span>
                        <h2 className="section-title">White-Label <span className="accent-text">CEX Exchange Solutions</span> for Quick Launch</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Building a global centralized trading hub from scratch involves massive technical hurdles in matching logic and fund security. Our CEX starter frameworks provide a robust, field-tested technical shortcut for fintechs and institutions that want to go live in as little as 12-16 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            At ORCLOID, we use modular CEX stacks that include pre-built matching engines, hot/cold wallet splitters, and security modules. This allows our engineers to focus immediately on customizing your branding and specific localized fiat support.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '30px' }}>
                            Our starter CEX solutions are fully white-label—you can choose your own asset support list, fee models, and regional banking integrations. This approach allows you to launch your own branded exchange faster while maintaining full technical control over your network’s mission. If you are looking for a reliable way to offer high-speed centralized trading without a multi-year development cycle, our white-label solutions deliver the technology needed for a professional launch.
                        </p>
                        <Link href="#contact-us" className="btn-primary">
                            Request CEX Demo
                        </Link>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 className="section-title">Frequently Asked <span className="accent-text">Questions</span></h2>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {faqData.map((faq, i) => (
                            <div key={i} className="reveal-up" style={{ background: 'rgba(255, 255, 255,0.02)', padding: '24px', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.15rem', color: 'var(--white)', marginBottom: '12px' }}>{faq.q}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: 0 }}>{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Us Form */}
            <section id="contact-us" style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 className="section-title">Build a <span className="accent-text">Trading Giant</span></h2>
                        <p className="section-desc">Reach out to our CEX experts today and start building the future of centralized crypto trading.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
