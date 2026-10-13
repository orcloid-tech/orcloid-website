import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'DEX Aggregator Development Company | Best Price Swap Solutions | ORCLOID',
    description: 'ORCLOID specializes in DEX aggregator development, building high-performance swap platforms that discover the best prices across multiple liquidity pools with minimal slippage and gas optimization.',
    keywords: 'dex aggregator development, decentralized exchange aggregator, best price swap, liquidity aggregator development',
    alternates: {
        canonical: '/services/dex-aggregator-development',
    },
};

export default function DEXAggregatorDevelopment() {
    const aggregatorServices = [
        {
            title: 'Multi-DEX Price Scanners',
            desc: 'We develop the core search engines that scan hundreds of decentralized exchanges simultaneously to find the exact moment an asset is at its lowest price for your users.'
        },
        {
            title: 'Dynamic Smart Order Routing',
            desc: 'Our aggregators split single trades into multiple smaller orders across several liquidity pools, ensuring the best possible execution price and significantly reducing slippage.'
        },
        {
            title: 'Gas Optimization Engines',
            desc: 'ORCLOID builds aggregators with advanced gas-saving techniques, including meta-transactions and optimized route paths to ensure users pay the lowest possible fees for every swap.'
        },
        {
            title: 'Liquidity Pool Management',
            desc: 'We build unified liquidity layers that aggregate depth from Uniswap, Curve, Balancer, and dozens of other DEXs into a single, high-performance trading interface.'
        },
        {
            title: 'Token Swap Path Finding',
            desc: 'We implement advanced path-finding algorithms that identify the most efficient route for indirect swaps (e.g., swapping A to B through C) to capture hidden price advantages.'
        },
        {
            title: 'MEV (Maximal Extractable Value) Protection',
            desc: 'Our aggregators include native protection against sandwich attacks and front-running by utilizing private transaction relays and MEV-safe fulfillment networks like Flashbots.'
        },
        {
            title: 'Cross-Chain Aggregation Hubs',
            desc: 'Scale your reach with aggregators that discover prices across different blockchain networks, allowing users to swap assets on Ethereum for those on Solana or BSC seamlessly.'
        },
        {
            title: 'White-Label Aggregator Platforms',
            desc: 'Launch your own branded DEX aggregator in weeks. We provide a complete backend and frontend solution that you can customize with your own fee models and token support list.'
        }
    ];

    const aggregatorAdminFeatures = [
        'Total volume & swap performance dashboard', 'DEX integration & status monitoring hub', 'Custom fee & logic configurator', 'Security alert & incident console', 'Swap failure & retry audit logs', 'Asset symbol & pair management center', 'Protocol revenue & fee distribution tracking', 'Aggregator "Circuit Breaker" emergency halt', 'Developer API portal & SDK management', 'Liquidity health & spread analytics console', 'White-label & sub-account management'
    ];

    const aggregatorLogicFeatures = [
        'High-precision split-order optimization math', 'Latency-optimized data monitoring engine', 'Multi-DEX WebSocket price connectivity hub', 'Automated token path-finding algorithms', 'Real-time gas fee estimation logic', 'Atomic multi-transaction fulfillment hub', 'Database for swap history & user audits', 'Risk management & slippage protection layers', 'Encrypted secure data & log storage center', 'Web3 wallet (MetaMask/WalletConnect) integration', 'Fault-tolerant reconnect node logic'
    ];

    const securityFeatures = [
        'End-to-end transaction encryption (SSL/TLS)', 'Advanced "Sandwich Attack" protection logic', 'Multi-signature safeguards for admin controls', 'PCI-style security for user-data handling', 'Regular smart contract & router audits', 'IP whitelisting for backend endpoints', 'Threat detection and automated halts', 'Hardware security module (HSM) support', 'Encrypted database for sensitive gateway logs', 'Session & login management hub'
    ];

    const faqData = [
        { q: '1. What is a DEX aggregator?', a: 'A DEX aggregator is a decentralized platform that connects multiple decentralized exchanges (DEXs) into a single interface. When a user wants to swap tokens, the aggregator scans all connected DEXs to find the best price, often splitting the trade across different pools to minimize slippage and ensure the highest possible return.' },
        { q: '2. How does an aggregator get better prices than a single DEX?', a: 'By splitting a large order across multiple liquidity pools rather than just one. This prevents "slippage"—where a single large trade moves the price against the trader—ensuring that every part of the trade is executed at the best available market rate.' },
        { q: '3. What are "Gas-Optimized" routes?', a: 'Our aggregators use advanced mathematical models to find the path with the lowest overall cost, factoring in both the token price and the blockchain transaction (gas) fee. This ensures that users always get the most token for their money after all expenses are considered.' },
        { q: '4. Is it safe to use a DEX aggregator?', a: 'Yes. DEX aggregators are non-custodial, meaning they never touch your private keys or take control of your funds. They simply route your transaction to the best available exchange smart contracts. We also implement MEV protection to prevent attackers from front-running your trades.' },
        { q: '5. How long does it take to deploy a custom DEX aggregator?', a: 'A professional DEX aggregator with multi-exchange connectivity and a high-performance frontend can typically be developed and deployed in 10-14 weeks, depending on the number of networks and DEXs you wish to support.' }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">DEX Aggregator Mastery</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        Top <span className="accent-text">DEX Aggregator Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Find the best price, every time. Our professional DEX aggregator development services help you launch secure, high-performance platforms that discover deep liquidity and provide the lowest possible slippage across global decentralized markets.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult Aggregator Experts
                        </Link>
                    </div>
                    
                    <div className="hero-stats reveal-up" style={{ justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap', display: 'flex', gap: '40px' }}>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>45+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Algorithm Engineers</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>80+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Aggregators Delivered</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>0.01s</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Price Scanning Speed</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>25+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>DEXs Integrated</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* High End Development Intro */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Aggregation Strategy Mastery</span>
                        <h2 className="section-title">High End <span className="accent-text">DEX Aggregator Development</span> by ORCLOID Expert</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Is your trading platform losing user volume to better prices elsewhere? Our DEX aggregator development services help you capture market dominance by offering your users the absolute best price discovery in the decentralized world. Whether you need a simple swap aggregator for your community or a complex institutional order router with MEV protection, our team of quant engineers helps you design, build, and launch your aggregation network within 10–14 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '20px auto 0' }}>
                            ORCLOID develops aggregators with robust path-finding engines, real-time liquidity monitoring, and secure atomic transaction logic. We ensure that your platform is not just fast, but also truly compatible with existing Web3 wallets like MetaMask and Rabby. Our approach focuses on protocol-level security, low-slippage execution, and providing a seamless dashboard for users to trade global liquidity with total confidence.
                        </p>
                    </div>
                    <div className="reveal-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginTop: '40px' }}>
                        {['Best Price Discovery', 'Low-Slippage Routing', 'Gas Optimized Swaps', 'Private MEV-Safe Execution'].map((item, i) => (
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
                        <span className="section-tag">Aggregation Capabilities</span>
                        <h2 className="section-title">Fully Packed <span className="accent-text">DEX Aggregator</span> Development Solutions</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Unlock global liquidity for your users. We provide a full range of services to ensure your aggregator is decentralized, secure, and ready for mass trading volume.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {aggregatorServices.map((svc, i) => (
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
                        <h2 className="section-title">Aggregator Platform – <span className="accent-text">Key Features</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            A production-grade aggregator needs powerful administrative management, high-performance logic software, and unshakeable security connections. Our development solutions feature the core technical layers necessary to run a secure decentralized ecosystem.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--teal-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Aggregator Admin</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {aggregatorAdminFeatures.map((feat, i) => (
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
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Logic & Path-Finding</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {aggregatorLogicFeatures.map((feat, i) => (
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
                        <span className="section-tag">Aggregation Foundation</span>
                        <h2 className="section-title">Robust <span className="accent-text">Price Discovery</span> Infrastructure</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We build end-to-end price discovery infrastructure for organizations planning to scale their swap volume without limits. Our foundation is built for zero-downtime and unshakeable data integrity.
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>High-Speed Scanning Engines</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>Our scanners monitor thousands of liquidity pools simultaneously to ensure your users never pay a cent more than necessary for their digital assets.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Development of ultra-low latency price aggregators (WebSocket)</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Multi-DEX pair matching & symbol normalization logic</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Real-time Depth of Market (DOM) liquidity analysis</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Slippage calculation & path optimization math</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>DEX API bridging & route-limit optimization</span></li>
                            </ul>
                        </div>
                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Atomic Multi-Pool Execution</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>Finding a price is only half the battle. Our execution layer splits and bundles orders across multiple pools to capture the spread with millisecond precision.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>High-performance smart order routing (SOR) development</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Implementation of atomic transaction bundling for DEXs</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Gas fee estimation & route-cost optimization engines</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>MEV protection relays and private transaction support</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Cross-chain bridge relayers and finality tracking</span></li>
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
                        <h2 className="section-title">Benefits of Our <span className="accent-text">DEX Aggregator</span> Engineering</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Providing your users with the best prices through ORCLOID provides the best of both worlds: user loyalty and unshakeable technical performance.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {[
                            { title: 'Best Global Pricing 24/7', desc: 'Ensure your users always get the lowest buy price and highest sell price by scanning every major liquidity pool in the world simultaneously.' },
                            { title: 'Drastically Reduced Slippage', desc: 'Our smart routing splitting logic distributes trades across multiple pools, preventing price spikes on single DEXs and protecting user returns.' },
                            { title: 'Gas-Saving Path Logic', desc: 'We factor in the cost of the blockchain transaction to find the "cheapest overall path," often saving users significant money on fees.' },
                            { title: 'Unified Liquidity Access', desc: 'Give your users access to Uniswap, Curve, Balancer, and more through a single, clean user interface without needing multiple accounts.' },
                            { title: 'Institutional-Grade MEV Safety', desc: 'Protect your users from sandwich attacks and front-running with native integration to private transaction networks like Flashbots.' },
                            { title: 'Simple One-Click Swaps', desc: 'We hide the complexity of dozen of DEXs behind a simple interface, making professional-level trading accessible to every user.' },
                            { title: 'Production-Ready Expertise', desc: 'Our aggregator engineers have built systems for top DeFi protocols. We ensure your platform is secure, stable, and ready for high-volume trading.' }
                        ].map((item, i) => (
                            <div key={i} className="service-card reveal-up">
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px' }}>{item.title}</h3>
                                <p style={{ color: 'var(--silver)' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* White Label */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Rapid Market Entry</span>
                        <h2 className="section-title">White-Label <span className="accent-text">Aggregator Solutions</span> for Quick Launch</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Building a global price scanner and execution engine from scratch involves massive technical hurdles in multi-DEX connectivity and route math. Our aggregator starter frameworks provide a robust, field-tested technical shortcut for fintechs and DAOs that want to go live in as little as 10-14 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            At ORCLOID, we use modular aggregation stacks that include pre-built DEX adapters, path-finding math, and security modules. This allows our engineers to focus immediately on customizing your branding and specific asset support lists.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '30px' }}>
                            Our starter aggregator solutions are fully white-label—you can choose your own token pairings, fee models, and network integrations. This approach allows you to launch your own branded swap service faster while maintaining full technical control over your network’s mission. If you are looking for a reliable way to offer best-price swaps without a multi-year development cycle, our white-label solutions deliver the technology needed for a professional launch.
                        </p>
                        <Link href="#contact-us" className="btn-primary">
                            Request Aggregator Demo
                        </Link>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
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
            <section id="contact-us" style={{ padding: '80px 0' }}>
                <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 className="section-title">Let's <span className="accent-text">Scale Liquidity</span></h2>
                        <p className="section-desc">Reach out to our DEX aggregator experts today.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
