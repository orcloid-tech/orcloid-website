import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'DeFi Development Company | Decentralized Finance Solutions | ORCLOID',
    description: 'ORCLOID is a premier DeFi development company, building secure, high-performance decentralized finance protocols, including yield farming, staking, and custom smart contract ecosystems.',
    keywords: 'defi development, decentralized finance services, yield farming development, staking platform development, defi protocol development',
    alternates: {
        canonical: '/services/defi-development',
    },
};

export default function DeFiDevelopment() {
    const defiServices = [
        {
            title: 'DeFi Smart Contract Development',
            desc: 'We design and write secure, optimized smart contracts that act as the backbone of decentralized finance protocols, covering everything from simple token logic to complex multi-stage financial calculations.'
        },
        {
            title: 'Yield Farming & Staking Platforms',
            desc: 'Our developers build comprehensive yield farming and staking platforms that enable users to earn rewards on their digital assets through liquidity provision and network security participation.'
        },
        {
            title: 'Decentralized Autonomous Organizations (DAOs)',
            desc: 'We implement on-chain governance frameworks that allow communities and stakeholders to propose and vote on protocol changes, fund allocations, and strategic decisions in a truly decentralized manner.'
        },
        {
            title: 'Automated Market Maker (AMM) Engineering',
            desc: 'ORCLOID specializes in building high-performance AMM protocols (like Uniswap or PancakeSwap) that facilitate decentralized asset swapping using algorithmic liquidity pools.'
        },
        {
            title: 'Flash Loan Protocol Development',
            desc: 'We build advanced flash loan systems that allow users to borrow massive capital without collateral, as long as it is returned within a single blockchain block, enabling powerful arbitrage and liquidation strategies.'
        },
        {
            title: 'Stablecoin Architecture & Issuance',
            desc: 'We design and implement custom stablecoin protocols (algorithmic, collateralized, or custodial) that provide price stability within your ecosystem while supporting global decentralized payments.'
        },
        {
            title: 'DeFi Analytics & Monitoring Hubs',
            desc: 'We create powerful dashboards that provide real-time data on protocol health, TVL (Total Value Locked), liquidity distribution, and user performance in a clean, visual interface.'
        },
        {
            title: 'Cross-Chain DeFi Interoperability',
            desc: 'We implement bridge and messaging protocols that allow your DeFi ecosystem to exchange assets and data seamlessly across multiple blockchain networks like Ethereum, Solana, and BSC.'
        }
    ];

    const protocolAdminFeatures = [
        'Total Value Locked (TVL) monitoring console', 'Liquidity pool & APY management hub', 'Governance proposal & voting dashboard', 'Risk & security incident alert center', 'Smart contract status & update logs', 'Incentive distribution rule manager', 'Protocol revenue & treasury tracking', 'Security pause & emergency "Circuit Breaker"', 'Developer API portal & SDK portal', 'Audit history & verification status', 'Compliance monitoring for institutional flows'
    ];

    const protocolLogicFeatures = [
        'Custom algorithmic interest rate models', 'Automated liquidity balancing logic', 'On-chain price oracle integration hub', 'High-speed smart contract execution', 'Threshold signature & multi-sig vault logic', 'Data availability (DA) sync logic', 'Database for transaction & log audits', 'Atomic cross-contract execution hub', 'Encrypted secure data & log storage', 'Real-time state synchronization nodes', 'Fault-tolerant sync & retry logic'
    ];

    const securityFeatures = [
        'Multi-stage smart contract logic audits', 'Formal verification of financial logic', 'Zero-knowledge (ZK) proof integration', 'Multi-signature permissioning for admins', 'Real-time "Dark Forest" monitoring', 'Safe on-chain asset withdrawal checks', 'Threat detection and automated halts', 'Hardware security module (HSM) support', 'Encrypted cold-storage for protocol funds', 'Regular third-party security assessments'
    ];

    const faqData = [
        { q: '1. What is DeFi development?', a: 'DeFi (Decentralized Finance) development is the process of building financial services and protocols—like banks, exchanges, and lending platforms—using blockchain technology and smart contracts. These systems are permissionless, transparent, and operate without a central authority or intermediary.' },
        { q: '2. Is DeFi safe for institutional capital?', a: 'While the space is newer, we take extreme measures to ensure safety. This includes rigorous multi-stage smart contract audits, formal verification of the underlying financial logic, and implementing secure admin controls like multi-sig vaults and emergency "circuit breakers" to protect protocol treasury.' },
        { q: '3. Which blockchain is best for my DeFi protocol?', a: 'The choice depends on your goals. Ethereum and its Layer 2s (Arbitrum/Optimism) have the most liquidity, while Solana and BSC offer faster speeds and lower costs. We help you choose the right network based on your target users and protocol complexity.' },
        { q: '4. What is a DAO and why do I need one?', a: 'A Decentralized Autonomous Organization (DAO) is a governance framework that gives your community control over the protocol. This builds trust by ensuring that no single person can change the rules, and it allows stakeholders to vote on treasury spending and strategic upgrades.' },
        { q: '5. How long does it take to launch a professional DeFi protocol?', a: 'A production-ready DeFi protocol, including secure smart contracts, user dashboards, and initial audits, typically takes 3-6 months to develop and deploy, depending on the complexity of the financial logic and network selection.' }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Decentralized Finance Mastery</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        Top <span className="accent-text">DeFi Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        The future of finance is decentralized. Our professional DeFi development services help you launch secure, high-performance protocols designed for global scale, absolute transparency, and permissionless financial freedom.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult DeFi Experts
                        </Link>
                    </div>
                    
                    <div className="hero-stats reveal-up" style={{ justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap', display: 'flex', gap: '40px' }}>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>60+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Protocol Engineers</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>120+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>DeFi Projects Launched</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>$500M+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>TVL Managed in our Protocols</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>10+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Custom DeFi DAOs Built</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* High End Development */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">DeFi Protocol Mastery</span>
                        <h2 className="section-title">High End <span className="accent-text">DeFi Development</span> by ORCLOID Expert</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Is your organization ready to disrupt traditional banking? Our DeFi development services help creators and enterprises scale their vision through automated, on-chain financial protocols. Whether you need a simple staking hub for your community or a complex multi-asset AMM with governance triggers, our team of protocol engineers helps you design, build, and launch your decentralized ecosystem within 12–16 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '20px auto 0' }}>
                            ORCLOID develops DeFi platforms with robust smart contract logic, real-time TVL monitoring, and secure on-chain governance. We ensure that your protocol is not just fast, but also truly compatible with existing Web3 tools like MetaMask and Etherscan. Our approach focuses on protocol-level security, high-yield execution, and providing a seamless dashboard for users to participate in the future of finance with total ease.
                        </p>
                    </div>
                    <div className="reveal-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginTop: '40px' }}>
                        {['Audit-Ready Smart Contracts', 'High Yield Strategies', 'Decentralized Governance', 'Cross-Chain Liquidity'].map((item, i) => (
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
                        <span className="section-tag">DeFi Capabilities</span>
                        <h2 className="section-title">Fully Packed <span className="accent-text">DeFi</span> Development Solutions</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Build the open financial world your users deserve. We provide a full range of services to ensure your protocol is decentralized, secure, and ready for mass adoption.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {defiServices.map((svc, i) => (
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
                        <h2 className="section-title">DeFi Platform – <span className="accent-text">Key Features</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            A production-grade DeFi protocol needs powerful governance, high-performance logic software, and unshakeable security connections. Our development solutions feature the core technical layers necessary to run a secure decentralized ecosystem.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--teal-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Protocol Admin</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {protocolAdminFeatures.map((feat, i) => (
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
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Logic & Algorithms</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {protocolLogicFeatures.map((feat, i) => (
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
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>L1-L2 Security Hub</h3>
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
                        <span className="section-tag">DeFi Foundation</span>
                        <h2 className="section-title">Robust <span className="accent-text">Finance Protocol</span> Infrastructure</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We build end-to-end DeFi infrastructure for organizations planning to scale their financial world without limits. Our foundation is built for zero-downtime and unshakeable protocol integrity.
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Dynamic Yield Engines</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>Our engines automatically calculate and distribute rewards across thousands of liquidity positions, ensuring your users receive accurate returns 24/7.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Development of algorithmic APY/APR logic centers</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Real-time incentive token minting and distribution</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>High-precision portfolio growth tracking systems</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Lending & Borrowing interest rate models</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Automatic profit & yield harvesting bots</span></li>
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Decentralized Web3 Middleware</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>Our middleware provides a seamless bridge between your users and the on-chain protocol core, ensuring high performance even during network peak times.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Development of high-performance subgraphs (The Graph)</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Real-time node monitoring & RPC gateway services</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>L1-L2 cross-chain message relayer networks</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Decentralized storage (IPFS) for UI & metadata</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Custom Web3.js / Ethers.js integration SDKs</span></li>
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
                        <h2 className="section-title">Benefits of Our <span className="accent-text">DeFi Development</span> Engineering</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Scaling your financial world with DeFi provides the best of both worlds: the reach of global liquidity and the transparency of on-chain operations.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {[
                            { title: 'Global Liquidity Access', desc: 'Connect your business to a global pool of digital asset liquidity. No more 3-5 day waiting periods for international bank settlements or currency exchanges.' },
                            { title: 'Absolute Transparency', desc: 'In DeFi, the code is the law. Every transaction and rule is on-chain and verifiable by any user, building unshakeable trust and financial accountability.' },
                            { title: 'Permissionless Participation', desc: 'Open your financial products to anyone with an internet connection. No more centralized gatekeepers deciding who can and cannot use your services.' },
                            { title: 'Drastically Lower Costs', desc: 'Remove the middleman. By automating financial logic with smart contracts, you eliminate the massive overhead costs of traditional banking infrastructure.' },
                            { title: 'Institutional-Grade Security', desc: 'Our protocols are built with military-grade encryption and multi-signature safeguards to ensure that user funds are always protected by the most advanced tech.' },
                            { title: 'Unstoppable Uptime', desc: 'Decentralized networks run on global node clusters. This means your DeFi protocol is always online, 24/7/365, regardless of single point failures.' },
                            { title: 'Production-Ready Expertise', desc: 'Our DeFi protocol engineers have years of experience building for the world\'s largest ecosystems. We ensure your protocol is secure, stable, and ready for launch.' }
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
                        <h2 className="section-title">Let's <span className="accent-text">Build DeFi</span></h2>
                        <p className="section-desc">Reach out to our DeFi protocol experts today.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Script
                id="faq-schema-defi"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "What is DeFi development?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "DeFi (Decentralised Finance) development involves building financial applications on blockchain networks — including DEXs, lending protocols, yield farming platforms, staking pools, and liquidity management systems — without relying on traditional banks or intermediaries."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "What smart contract languages does ORCLOID use for DeFi?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "We primarily use Solidity for Ethereum and EVM-compatible chains, Rust for Solana and NEAR, and Move for Aptos and Sui. We follow security best practices and conduct audits for all smart contract deployments."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How do you ensure DeFi smart contract security?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "We follow a rigorous security process: static analysis with Slither and MythX, manual code review, internal audit, and recommending third-party audits from firms like CertiK or Trail of Bits before mainnet deployment."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Can ORCLOID build a complete DeFi protocol from scratch?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Yes. We offer end-to-end DeFi protocol development — from tokenomics design and smart contract architecture through to frontend integration, liquidity bootstrapping, and post-launch support."
                                }
                            }
                        ]
                    })
                }}
            />
            <Footer />
        </>
    );
}
