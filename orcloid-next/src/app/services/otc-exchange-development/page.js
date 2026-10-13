import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'OTC Exchange Development Company | Custom OTC Desk Solutions | ORCLOID',
    description: 'ORCLOID specializes in OTC exchange development, building secure, private trading desks for high-volume transactions with zero slippage, instant settlement, and institutional-grade security.',
    keywords: 'otc exchange development, over the counter exchange services, custom otc desk software, white-label otc exchange',
    alternates: {
        canonical: '/services/otc-exchange-development',
    },
};

export default function OTCExchangeDevelopment() {
    const otcServices = [
        {
            title: 'Institutional OTC Desk Engineering',
            desc: 'We build secure, private trading platforms designed to handle massive-volume transactions between buyers and sellers with zero slippage and absolute price privacy.'
        },
        {
            title: 'Instant Fiat-to-Crypto Settlement',
            desc: 'Our OTC platforms support lightning-fast settlement between digital assets and global fiat currencies, integrating with trusted banking partners to ensure smooth fund movements.'
        },
        {
            title: 'Secure Broker-Dealer Hubs',
            desc: 'We develop intuitive consoles for OTC brokers to manage trades, facilitate negotiations, and track multiple institutional client requests in a unified, professional interface.'
        },
        {
            title: 'Private Quote & Request (RFQ) Systems',
            desc: 'Protocol integrity is maintained through our custom RFQ systems, where institutional traders can request quotes privately and negotiate sizes without moving the public market price.'
        },
        {
            title: 'Escrow & Transaction Guardianship',
            desc: 'We implement unshakeable escrow logic and custodianship safeguards to ensure that massive fund movements are only completed when both sides of the trade are fully verified.'
        },
        {
            title: 'Automated Post-Trade Reporting',
            desc: 'Scale your institutional compliance with automated trade history logs, balance sheet reports, and regulatory data exports available with a single click from the admin dashboard.'
        },
        {
            title: 'High-Touch Multi-Asset Trading',
            desc: 'Build a desk for any digital wealth. Our OTC platforms support hundreds of assets, from major cryptocurrencies like BTC and ETH to custom enterprise tokens and stablecoins.'
        },
        {
            title: 'Liquidity Provider (LP) Bridging',
            desc: 'We provide bridges to global institutional liquidity providers, ensuring your OTC desk can fulfill even the largest market-moving orders with total confidence.'
        }
    ];

    const adminConsoleFeatures = [
        'Real-time OTC trade & volume analytics hub', 'Institutional client KYC & Whitelist management', 'Broker-performance monitoring & fee tracking', 'Private fund-flow & wallet security console', 'Admin staff role & permission management center', 'Manual trade-fulfillment & override controls', 'Detailed trade audit history & settlement logs', 'Security status & incident alert notification center', 'Platform-wide settlement status monitors', 'Custom fee & logic configurator for desks', 'Developer API & SDK portal management tools', 'Compliance verification status & reports logs'
    ];

    const exchangeLogicFeatures = [
        'High-precision private-quote calculation math', 'Latency-optimized data monitoring engine nodes', 'Multi-source institutional price connectivity', 'Automated RFQ matching & routing heuristics', 'Real-time fund management & ledger sync hub', 'Atomic settlement & custodial fulfillment logic', 'Database for private trade audits & history', 'Risk management & slippage protection layers', 'Encrypted secure log & session storage center', 'Web3 & banking wallet integration protocols', 'Fault-tolerant sync & auto-reconnect node logic'
    ];

    const securityFeatures = [
        'Institutional Hot/Cold wallet partitioning nodes', 'Multi-signature safeguards for large movements', 'End-to-end data encryption (AES-256 GCM)', 'Advanced DDoS protection for API & web portals', 'Strict IP whitelisting for broker & admin feeds', 'Regular penetration & logic security audits', 'Threat detection and automated halts center', 'Hardware security module (HSM) support', 'Encrypted database for sensitive gateway logs', 'Session & login management hub'
    ];

    const faqData = [
        { q: '1. What is an OTC exchange?', a: 'An OTC (Over-The-Counter) exchange is a private trading platform designed for high-volume transactions that happen directly between a buyer and a seller (or through a broker). Unlike a public exchange, OTC trades do not appear on an open order book, preventing large trades from moving the market price.' },
        { q: '2. Why do institutional traders use OTC desks?', a: 'Institutional traders use OTC desks to execute large orders without "slippage." On a public exchange, a massive buy order would drive the price up before the order is finished. OTC desks provide a fixed, private quote for the entire volume, ensuring price stability and total transaction privacy.' },
        { q: '3. How does the OTC settlement process work?', a: 'Typically, a trader requests a quote (RFQ) for a specific volume. Once agreed, the assets are moved into a secure escrow. The buyer sends the payment (fiat or crypto), and once verified, the escrow releases the assets to the buyer, completing the trade instantly.' },
        { q: '4. Is it possible to integrate bank accounts into an OTC platform?', a: 'Yes. We specialize in building OTC desks that bridge digital assets with traditional banking systems. We integrate secure fiat gateways that allow brokers to verify incoming bank wires and settle massive trades with traditional currencies.' },
        { q: '5. How long does it take to deploy a custom OTC desk?', a: 'A professional OTC exchange with RFQ systems, broker dashboards, and institutional security typically takes 10-14 weeks to develop and launch, including rigorous testing of the fund-flow and escrow logic.' }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Institutional Trading Mastery</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        Top <span className="accent-text">OTC Exchange Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Handle massive volume with total privacy. Our professional OTC exchange development services help you launch secure, high-performance private trading desks with zero slippage, instant settlement, and institutional-grade security.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult OTC Experts
                        </Link>
                    </div>
                    
                    <div className="hero-stats reveal-up" style={{ justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap', display: 'flex', gap: '40px' }}>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>40+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Fintech Quant Engineers</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>90+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>OTC Systems Delivered</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>$1B+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Volume Processed in our desks</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>24/7</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Institutional Trading Support</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* High End Development */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">OTC Strategy Mastery</span>
                        <h2 className="section-title">High End <span className="accent-text">OTC Desk Development</span> by ORCLOID Expert</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Are you ready to handle the world's largest digital asset trades? Our OTC exchange development services help you scale into the institutional market by building secure, private trading desks with millisecond quoting and unshakeable fund integrity. Whether you need a simple RFQ portal for your private clients or a massive global OTC desk with multi-currency banking support, our team of exchange engineers helps you design, build, and launch your project within 10–14 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '20px auto 0' }}>
                            ORCLOID develops OTC platforms with robust custodianship logic, real-time brokerage consoles, and secure banking-to-crypto synchronization systems. We ensure that your platform is not just fast, but also truly compatible with existing institutional reporting and compliance standards. Our approach focuses on trader-level privacy, high-volume security, and providing a seamless dashboard for brokers to settle the world's most significant trades with total peace of mind.
                        </p>
                    </div>
                    <div className="reveal-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginTop: '40px' }}>
                        {['Zero Slippage Quotes', 'Institutional RFQ Systems', 'Private Transaction Escrow', 'Global Fiat Settlement'].map((item, i) => (
                            <div key={i} style={{ padding: '12px 24px', background: 'var(--teal-dim)', color: 'var(--teal)', borderRadius: '50px', border: '1px solid var(--glass-border)', fontSize: '0.95rem', fontWeight: '500' }}>
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Included Services Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">OTC Capabilities</span>
                        <h2 className="section-title">Fully Packed <span className="accent-text">Private OTC</span> Development Solutions</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Build the trading world for the largest players. We provide a full range of services to ensure your OTC desk is secure, high-performance, and ready for institutional volume.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {otcServices.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px', color: 'var(--white)' }}>{svc.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6' }}>{svc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Technical Prowess</span>
                        <h2 className="section-title">OTC Platform – <span className="accent-text">Key Features</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            A production-grade OTC exchange needs powerful administrative management, ultra-low latency logic, and military-grade security. Our development solutions feature the core technical layers necessary to run a professional institutional ecosystem.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--teal-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Desk Admin</h3>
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
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>OTC Request Logic</h3>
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

            {/* Benefits Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Value Proposition</span>
                        <h2 className="section-title">Benefits of Our <span className="accent-text">OTC Desk</span> Engineering</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Building a trading world with ORCLOID provides the best of both worlds: unshakeable privacy and institutional-grade fund safety.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {[
                            { title: 'Zero Market Impact', desc: 'Execute billion-dollar trades without moving the public exchange price by a single Satoshi. Our OTC desks provide total liquidity depth without market distortion.' },
                            { title: 'Sovereign Institutional Privacy', desc: 'Secure your assets and trade strategy from prying eyes. OTC trades are off-book and confidential, accessible only to the parties and brokers involved.' },
                            { title: 'Instant Large-Fund Settlement', desc: 'Don\'t wait days for large settlements. Our platforms are designed for the high-frequency movement of institutional-level wealth with unshakeable speed.' },
                            { title: 'Custodial & Escrow Safeguards', desc: 'Sleep soundly while managing massive fund flows. Our automated escrow and vault partitions ensure the highest level of fund safety during every trade.' },
                            { title: 'Advanced Broker Management', desc: 'Empower your trading team with elite tools for quote management, institutional client onboarding, and real-time P&L reporting.' },
                            { title: 'Regulatory Compliance Ready', desc: 'Scale your desk into any major market with native KYC/AML and financial reporting integrations designed for institutional standards.' },
                            { title: 'Production-Ready Expertise', desc: 'Our exchange engineers have built systems for some of the world\'s largest private desks. We ensure your OTC platform is secure, stable, and ready for launch.' }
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
                        <h2 className="section-title">White-Label <span className="accent-text">OTC Desk Solutions</span> for Quick Launch</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Building a global institutional trading hub from scratch involves massive technical hurdles in quoting logic and custodial security. Our OTC starter frameworks provide a robust, field-tested technical shortcut for fintechs and institutions that want to go live in as little as 10-14 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            At ORCLOID, we use modular OTC stacks that include pre-built RFQ engines, broker consoles, and HSM-based security modules. This allows our engineers to focus immediately on customizing your branding and specific institutional settlement workflows.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '30px' }}>
                            Our starter OTC solutions are fully white-label—you can choose your own asset support list, fee models, and banking integration points. This approach allows you to launch your own branded desk faster while maintaining full technical control over your network’s mission. If you are looking for a reliable way to offer high-volume private trading without a multi-year development cycle, our white-label solutions deliver the technology needed for a professional launch.
                        </p>
                        <Link href="#contact-us" className="btn-primary">
                            Request OTC Desk Demo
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
                        <h2 className="section-title">Scale Your <span className="accent-text">Liquidity Desk</span></h2>
                        <p className="section-desc">Reach out to our OTC experts today and start building the future of institutional trading.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
