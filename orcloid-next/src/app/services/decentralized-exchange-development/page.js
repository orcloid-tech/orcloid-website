import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'Decentralized Exchange (DEX) Development Company | AMM Protocol Solutions | ORCLOID',
    description: 'ORCLOID specializes in decentralized exchange (DEX) development, building high-performance AMM protocols with secure liquidity pools, yield farming, and non-custodial trading.',
    keywords: 'dex development, decentralized exchange development company, amm development, uniswap fork development, pancake swap clone',
    alternates: {
        canonical: '/services/decentralized-exchange-development',
    },
};

export default function DecentralizedExchangeDevelopment() {
    const dexServices = [
        {
            title: 'AMM Protocol Development',
            desc: 'We design and build automated market maker (AMM) protocols that enable users to swap assets instantly using algorithmic liquidity pools (like Uniswap or PancakeSwap) with no middleman.'
        },
        {
            title: 'Custom Liquidity Pool Engineering',
            desc: 'Our developers create multi-asset liquidity pools that allow users to supply assets and earn fees, featuring advanced logic for price discovery and capital efficiency.'
        },
        {
            title: 'Yield Farming & Staking Systems',
            desc: 'Boost your exchange engagement with our yield farming and staking modules. Users can lock their LP tokens to earn additional rewards, driving deep liquidity for your platform.'
        },
        {
            title: 'Non-Custodial Wallet Integration',
            desc: 'We implement seamless connections to major Web3 wallets like MetaMask, WalletConnect, and Rabby, ensuring your users maintain total control of their private keys and funds.'
        },
        {
            title: 'Advanced Token Swap Interfaces',
            desc: 'ORCLOID builds intuitive, high-performance swap UIs that provide real-time price charts, slippage tolerance settings, and transaction status monitoring for a professional trader experience.'
        },
        {
            title: 'Cross-Chain DEX Development',
            desc: 'Scale your liquidity across multiple networks. We implement cross-chain messaging and bridge protocols that allow users to swap assets between Ethereum, Solana, BSC, and more.'
        },
        {
            title: 'On-Chain Governance (DAOs)',
            desc: 'Empower your community with native governance frameworks. Stakeholders can propose and vote on protocol changes and treasury allocations, ensuring a truly decentralized future.'
        },
        {
            title: 'Audit-Ready Smart Contracts',
            desc: 'Security is paramount. Every DEX we build features highly optimized and documented smart contracts designed for rigorous multi-stage security auditing and formal verification.'
        }
    ];

    const adminConsoleFeatures = [
        'Total Value Locked (TVL) & Volume dashboard', 'Liquidity pool health & APY monitor hub', 'Incentive distribution rule configurator', 'Governance proposal & voting management center', 'Admin multi-sig treasury monitoring', 'DEX health & security incident alert center', 'Detailed on-chain event & log audits history', 'Protocol revenue & fee allocation status', 'System-wide pause & emergency "Circuit Breaker"', 'Developer SDK & API portal management', 'Token symbol symbol symbol management', 'Audit verification status & history logs'
    ];

    const exchangeLogicFeatures = [
        'High-precision AMM algorithmic price math', 'Latency-optimized data monitoring engine nodes', 'Real-time on-chain oracle (Chainlink) integration', 'Automated liquidity balancing & fee logic', 'Atomic multi-contract transaction fulfillment', 'Database for off-chain log & audit aggregation', 'Real-time state synchronization & retry logic', 'Slippage & price impact calculation layers', 'Encrypted secure log & session storage', 'Web3 wallet (MetaMask/Safe) integration protocols', 'Fault-tolerant sync & auto-reconnect node logic'
    ];

    const securityFeatures = [
        'Multi-stage smart contract logic audits', 'Formal verification of financial pool models', 'Zero-knowledge (ZK) proof integration support', 'Multi-signature safeguards for admin controls', 'Real-time "Dark Forest" mempool monitoring', 'Safe on-chain asset withdrawal checks', 'Threat detection and automated protocol halts', 'Hardware security module (HSM) support', 'Encrypted database for sensitive gateway logs', 'Session & login management hub'
    ];

    const faqData = [
        { q: '1. What is decentralized exchange (DEX) development?', a: 'DEX development is the process of building a trading platform that operates entirely on smart contracts. Unlike centralized exchanges, a DEX is non-custodial—users maintain control of their funds—and trades happen directly between users and algorithmic liquidity pools.' },
        { q: '2. How does an AMM (Automated Market Maker) work?', a: 'An AMM replaces the traditional order book with liquidity pools. These pools contain a ratio of two or more assets. When a user swaps A for B, they are trading against the pool, and the price is automatically adjusted based on a mathematical formula (like x*y=k).' },
        { q: '3. Is it safer to use a DEX?', a: 'DEXs are considered highly secure because they eliminate centralized "hot wallet" risk. Users trade from their own private wallets. However, the security of a DEX depends entirely on the quality and auditing of its underlying smart contracts.' },
        { q: '4. What are the costs associated with running a DEX?', a: 'The primary costs are the initial smart contract development and rigorous security auditing. Once deployed, a DEX has very low overhead because the "matching" and "ledgering" are handled by the blockchain itself.' },
        { q: '5. How long does it take to launch a professional DEX?', a: 'A production-ready DEX with an AMM protocol, liquidity pools, and a professional user interface typically takes 10-14 weeks to develop and launch, plus additional time for thorough security audits.' }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Decentralized Swap Mastery</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        Top <span className="accent-text">Decentralized Exchange Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Build the future of permissionless trading. Our professional decentralized exchange (DEX) development services help you launch secure, high-performance AMM protocols with deep liquidity and absolute asset sovereignty.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult DEX Experts
                        </Link>
                    </div>
                    
                    <div className="hero-stats reveal-up" style={{ justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap', display: 'flex', gap: '40px' }}>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>50+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Protocol Engineers</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>120+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>DEX Protocols Launched</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>$400M+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>TVL Managed in our Pools</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>0.01s</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Transaction Success Ratio</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* High End Development */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">DEX Protocol Mastery</span>
                        <h2 className="section-title">High End <span className="accent-text">DEX Protocol Development</span> by ORCLOID Expert</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Are you ready to join the decentralized finance revolution? Our DEX development services help you scale your protocol by building secure, high-performance AMM systems with unshakeable smart contract logic. Whether you need a simple community swap hub for your DAO or a massive liquidity layer with yield farming multipliers, our team of protocol engineers helps you design, build, and launch your DEX within 12–16 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '20px auto 0' }}>
                            ORCLOID develops DEX platforms with robust AMM price discovery, real-time TVL monitoring, and peer-to-peer liquidity management systems. We ensure that your exchange is not just fast, but also truly compatible with existing Web3 wallets like MetaMask and Safe. Our approach focuses on protocol-level security, high-yield execution, and providing a seamless dashboard for users to trade their digital wealth with total autonomy.
                        </p>
                    </div>
                    <div className="reveal-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginTop: '40px' }}>
                        {['AMM Price Discovery', 'Yield Farming Logic', 'Non-Custodial Swapping', 'Cross-Chain Liquidity'].map((item, i) => (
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
                        <span className="section-tag">DEX Capabilities</span>
                        <h2 className="section-title">Fully Packed <span className="accent-text">Decentralized Swap</span> Development Solutions</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Build the open trading world your users deserve. We provide a full range of services to ensure your protocol is decentralized, secure, and ready for mass adoption.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {dexServices.map((svc, i) => (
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
                        <h2 className="section-title">DEX Platform – <span className="accent-text">Key Features</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            A production-grade DEX protocol needs powerful administrative management, ultra-low latency logic, and unshakeable security connections. Our development solutions feature the core technical layers necessary for a secure decentralized ecosystem.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--teal-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Protocol Admin</h3>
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
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>DEX Engine Logic</h3>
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
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Security & Safety</h3>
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
                        <h2 className="section-title">Benefits of Our <span className="accent-text">DEX Protocol</span> Engineering</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Building a trading world with ORCLOID provides the best of both worlds: absolute user sovereignty and unshakeable technical performance.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {[
                            { title: 'Zero Counterparty Risk', desc: 'In a DEX, user funds are never held by the exchange. Trades are executed directly against smart contracts, ensuring users maintain total sovereignty over their wealth.' },
                            { title: 'Permissionless Global Access', desc: 'Any user with an internet connection and a Web3 wallet can trade on your platform. No more centralized gatekeepers deciding who can enter the market.' },
                            { title: 'Total Protocol Transparency', desc: 'Every swap and every rule is on-chain and verifiable. This builds unshakeable technical trust between your platform and its global community of traders.' },
                            { title: 'Lower Operational Overhead', desc: 'Remove the middleman. By automating matching and ledgering with smart contracts, you eliminate the massive infrastructure costs of traditional exchanges.' },
                            { title: 'Yield Generating Ecosystem', desc: 'Allow your community to put their assets to work. Liquidity providers earn fees and rewards directly from protocol volume, driving long-term sustainability.' },
                            { title: 'Resilient Unstoppable Uptime', desc: 'DEX protocols run on global node clusters. This means your exchange is always online, 24/7/365, regardless of single-point server failures.' },
                            { title: 'Production-Ready Expertise', desc: 'Our protocol engineers have years of experience building for the world\'s largest ecosystems. We ensure your DEX is secure, stable, and ready for launch.' }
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
                        <span className="section-tag">Rapid Market Entry</span>
                        <h2 className="section-title">White-Label <span className="accent-text">DEX Exchange Solutions</span> for Quick Launch</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Building a global decentralized trading hub from scratch involves massive technical hurdles in AMM logic and multi-contract security. Our DEX starter frameworks provide a robust, field-tested technical shortcut for fintechs and DAOs that want to go live in as little as 10-14 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            At ORCLOID, we use modular DEX stacks that include pre-built AMM protocols, liquidity pool splitters, and security modules. This allows our engineers to focus immediately on customizing your branding and specific localized yield-farming support.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '30px' }}>
                            Our starter DEX solutions are fully white-label—you can choose your own asset support list, fee models, and network integrations. This approach allows you to launch your own branded exchange faster while maintaining full technical control over your network’s mission. If you are looking for a reliable way to offer high-trust decentralized trading without a multi-year development cycle, our white-label solutions deliver the technology needed for a professional launch.
                        </p>
                        <Link href="#contact-us" className="btn-primary">
                            Request DEX Demo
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
                        <h2 className="section-title">Build a <span className="accent-text">Swap Protocol</span></h2>
                        <p className="section-desc">Reach out to our DEX protocol experts today and start building the future of decentralized trading.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
