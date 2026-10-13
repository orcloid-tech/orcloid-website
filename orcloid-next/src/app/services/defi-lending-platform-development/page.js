import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'DeFi Lending Platform Development Company | On-Chain Borrowing | ORCLOID',
    description: 'ORCLOID specializes in DeFi lending platform development, building secure, decentralized borrowing systems with automated interest rate models and robust collateral management logic.',
    keywords: 'defi lending platform development, decentralized lending services, on-chain borrowing, collateralized crypto loans',
    alternates: {
        canonical: '/services/defi-lending-platform-development',
    },
};

export default function DeFiLendingPlatformDevelopment() {
    const lendingServices = [
        {
            title: 'Collateralized Loan Protocols',
            desc: 'We develop secure smart contracts that allow users to borrow crypto assets by locking up collateral, featuring automated Loan-to-Value (LTV) tracking and health-factor monitoring.'
        },
        {
            title: 'Automated Interest Rate Models',
            desc: 'Our developers implement dynamic interest rate algorithms that adjust borrowing costs and supply yields in real-time based on asset utilization and pool liquidity.'
        },
        {
            title: 'Flash Loan Integration Services',
            desc: 'ORCLOID builds advanced flash loan protocols that enable zero-collateral borrowing for users who can return the funds within a single blockchain block, powering arbitrage and market efficiency.'
        },
        {
            title: 'Liquidation Bot Engineering',
            desc: 'We build high-performance liquidation bots that monitor under-collateralized positions and execute automated liquidations to maintain protocol solvency and protect lenders.'
        },
        {
            title: 'Multi-Asset Lending Markets',
            desc: 'We create unified lending hubs that support dozens of digital assets, allowing users to supply or borrow stablecoins, native tokens, and yield-bearing assets through a single interface.'
        },
        {
            title: 'On-Chain Credit Scoring Models',
            desc: 'Scale your protocol with decentralized credit scoring. We integrate on-chain activity data to offer better interest rates and higher LTV ratios to reliable, long-term protocol participants.'
        },
        {
            title: 'Yield-Generating Collateral Support',
            desc: 'We implement advanced logic that allows users to earn yield on their locked collateral while borrowing against it, maximizing capital efficiency in the decentralized economy.'
        },
        {
            title: 'Institutional Lending Gateways',
            desc: 'Our developers build secure, semi-permissioned lending pools for institutional clients, featuring native KYC/AML integration and unshakeable fund management logic.'
        }
    ];

    const marketAdminFeatures = [
        'Total Value Locked (TVL) & Market monitoring', 'Asset utilization & supply/borrow dashboard', 'Interest rate & pool parameter management center', 'Risk & liquidation threshold configurator', 'Liquidation history & "Nuke" button audit logs', 'Collateral asset symbol & weight management center', 'Protocol revenue & treasury allocation tracking', 'Market-wide "Circuit Breaker" emergency halt', 'Developer API portal & SDK portal management', 'Pool health & insolvency analytics console', 'White-label & compliance monitoring'
    ];

    const lendingLogicFeatures = [
        'High-precision dynamic interest rate math centers', 'Latency-optimized data monitoring engine nodes', 'Multi-source on-chain price oracle integration hub', 'Automated Loan-to-Value (LTV) validation logic', 'Real-time pool state & balance synchronization', 'Atomic settlement & liquidation fulfillment hub', 'Database for borrow/supply history & user audits', 'Risk management & collateral haircut protections', 'Encrypted secure data & log storage center', 'Web3 wallet (MetaMask/Safe) integration protocols', 'Fault-tolerant reconnect & sync node logic'
    ];

    const securityFeatures = [
        'End-to-end transaction encryption (SSL/TLS)', 'Advanced "Recursive Borrowing" protection logic', 'Multi-signature safeguards for admin controls', 'Re-entrancy & logic audit-ready smart contracts', 'Formal verification of financial collateral models', 'IP whitelisting for backend endpoints', 'Threat detection and automated halts', 'Hardware security module (HSM) support', 'Encrypted database for sensitive gateway logs', 'Session & login management hub'
    ];

    const faqData = [
        { q: '1. What is a DeFi lending platform?', a: 'A DeFi lending platform is a decentralized protocol that enables users to lend and borrow digital assets without a middleman. Lenders provide liquidity to the platform to earn interest, while borrowers can take out loans by providing crypto collateral, all managed by transparent, unshakeable smart contracts.' },
        { q: '2. How are the interest rates determined?', a: 'Our lending platforms use algorithmic interest rate models based on "Asset Utilization." As more of an asset is borrowed from a pool, the interest rate automatically increases to encourage lenders to supply more and borrowers to repay, ensuring the market stays in equilibrium.' },
        { q: '3. What happens if the collateral value drops?', a: 'Every loan has a "Health Factor" based on the value of the collateral compared to the borrowed amount (LTV). If the collateral value drops below a certain threshold, the platform launches an "Automated Liquidation" where a portion of the collateral is sold to repay the loan and protect the lenders.' },
        { q: '4. Are flash loans available on your lending platforms?', a: 'Yes. We specialize in building lending protocols with native flash loan support. This allows professional users and developers to borrow massive capital without collateral, as long as the entire process is completed and the loan is repaid in a single blockchain transaction block.' },
        { q: '5. How long does it take to deploy a custom DeFi lending service?', a: 'A production-grade DeFi lending platform, including secure smart contracts, dynamic interest models, and a professional user dashboard, typically takes 12-16 weeks to develop, with additional time for thorough security auditing.' }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Decentralized Credit Mastery</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        Top <span className="accent-text">DeFi Lending Platform</span> Development Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        The future of credit is on-chain. Our professional DeFi lending platform development services help you launch secure, high-performance protocols designed for global capital efficiency, unshakeable collateral models, and absolute transparency.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult Lending Experts
                        </Link>
                    </div>
                    
                    <div className="hero-stats reveal-up" style={{ justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap', display: 'flex', gap: '40px' }}>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>55+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Fintech Protocol Engineers</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>100+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Lending Systems Built</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>$300M+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Total Borrowing Volume</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>15+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>LTV Safeguard Models</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* High End Development Intro */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Lending Protocol Mastery</span>
                        <h2 className="section-title">High End <span className="accent-text">DeFi Lending Platform Development</span> by ORCLOID Expert</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Is your organization ready to build the next generation of decentralized credit? Our DeFi lending development services help you scale capital efficiency through unshakeable on-chain borrowing protocols. Whether you need a simple community treasury with collateralized loans or a complex institutional market with flash loan logic, our team of protocol engineers helps you design, build, and launch your lending network within 12–16 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '20px auto 0' }}>
                            ORCLOID develops lending platforms with robust collateral management, real-time interest rate models, and secure liquidator nodes. We ensure that your platform is not just fast, but also truly compatible with existing Web3 tools like the MetaMask and Ledger wallets. Our approach focuses on protocol-level security, unshakeable solvency logic, and providing a seamless dashboard for users to supply and borrow global assets with total peace of mind.
                        </p>
                    </div>
                    <div className="reveal-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginTop: '40px' }}>
                        {['Audit-Ready Loan Logic', 'Dynamic Interest Models', 'Automated Liquidator Nodes', 'High-LTV Collateral Models'].map((item, i) => (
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
                        <span className="section-tag">Lending Capabilities</span>
                        <h2 className="section-title">Fully Packed <span className="accent-text">Lending Platform</span> Development Solutions</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Redefine credit for your global users. We provide a full range of services to ensure your protocol is secure, decentralized, and ready for high-volume borrowing.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {lendingServices.map((svc, i) => (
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
                        <h2 className="section-title">Lending Platform – <span className="accent-text">Key Features</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            A production-grade lending protocol needs powerful market administration, high-performance logic software, and unshakeable security connections. Our development solutions feature the core technical layers necessary to run a secure decentralized ecosystem.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--teal-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Market Admin</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {marketAdminFeatures.map((feat, i) => (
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
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Logic & Models</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {lendingLogicFeatures.map((feat, i) => (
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
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Security & Auth</h3>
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

            {/* Infrastructure Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Lending Foundation</span>
                        <h2 className="section-title">Robust <span className="accent-text">On-Chain Credit</span> Infrastructure</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We build end-to-end collateralized lending infrastructure for organizations planning to scale their financial volume without limits. Our foundation is built for zero-downtime and unshakeable protocol solvency.
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Dynamic Solvency Analyzers</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>Our analyzer nodes monitor thousands of loan positions simultaneously to ensure the market remains fully collateralized, even during periods of heavy volatility.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Development of ultra-low latency Health-Factor scanners</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Multi-asset LTV & liquidation buffer management hubs</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Real-time liquidation bots for insolvency protection</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Interest rate model adjustment & sync engines</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Protocol state database & sync node distribution</span></li>
                            </ul>
                        </div>
                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>High-Frequency Price Oracles</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>A lending platform is only as good as its price data. We build secure oracle bridges that provide millisecond-fast price feeds for all target assets.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Implementation of high-availability oracle relayers</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Chainlink & custom oracle protocol integration hubs</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>MEV-aware price update ordering & protection systems</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Cross-chain asset symbol & market mapping databases</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Real-time price divergence & flash crash monitoring</span></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Value Proposition</span>
                        <h2 className="section-title">Benefits of Our <span className="accent-text">DeFi Lending</span> Engineering</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Building a lending world with ORCLOID provides the best of both worlds: unshakeable solvency and machine-perfect financial logic.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {[
                            { title: 'Global Credit Access 24/7', desc: 'Secure loans instantly from anyone with a wallet, without waiting for bank approvals. Our platforms provide unshakeable 24/7/365 credit access.' },
                            { title: 'Efficient Yield Generation', desc: 'Allow your community to put their assets to work. Lenders earn consistent, on-chain yield directly from protocol borrowing demand.' },
                            { title: 'Atomic Safe Liquidations', desc: 'Protect protocol solvency automatically. Our high-speed liquidation bots sell under-collateralized assets instantly to ensure lenders are always whole.' },
                            { title: 'Dynamic Interest Perfection', desc: 'Our algorithmic models ensure that lending and borrowing rates are always in equilibrium, maximizing capital utilization across your target markets.' },
                            { title: 'Zero Collateral Flash Loans', desc: 'Empower developers and traders with flash loan access, enabling powerful arbitrage and yield-farming strategies within a single block.' },
                            { title: 'Total Asset Sovereignty', desc: 'As a non-custodial protocol, users always maintain ownership of their collateral through secure smart contracts, with no centralized middleman risk.' },
                            { title: 'Production-Ready Expertise', desc: 'Our protocol engineers have built systems for top decentralized banks. We ensure your lending platform is secure, stable, and ready for launch.' }
                        ].map((item, i) => (
                            <div key={i} className="service-card reveal-up">
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px' }}>{item.title}</h3>
                                <p style={{ color: 'var(--silver)' }}>{item.desc}</p>
                            </div>
                        ))}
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

            {/* Contact Form */}
            <section id="contact-us" style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 className="section-title">Let's <span className="accent-text">Build Credit</span></h2>
                        <p className="section-desc">Reach out to our DeFi lending protocol experts today.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
