import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';

export const metadata = {
    title: 'DeFi Yield Farming Development | Yield Farming Platform Development',
    description: 'ORCLOID develops custom DeFi yield farming platforms with optimised smart contracts, liquidity incentive programmes, and auto-compounding vaults. Launch your yield farming protocol today.',
    keywords: 'defi yield farming development, yield farming platform, yield farming smart contract, liquidity mining development, farming protocol development, defi farming dapp',
    alternates: {
        canonical: '/services/defi-yield-farming-development',
    },
};

export default function DeFiYieldFarmingDevelopment() {
    const services = [
        {
            title: 'Yield Farming Smart Contracts',
            desc: 'We develop secure, gas-optimised farming contracts that distribute rewards proportionally based on liquidity provided. Contracts support multiple reward tokens, variable emission rates, and time-weighted allocations.'
        },
        {
            title: 'Liquidity Mining Programmes',
            desc: 'We build liquidity mining systems that incentivise users to deposit assets into your protocol by distributing governance or reward tokens proportional to their contribution and duration.'
        },
        {
            title: 'Auto-Compounding Vaults',
            desc: 'Our yield optimiser vaults automatically harvest rewards and reinvest them, compounding user returns without requiring manual claiming. Vault strategies are configurable per asset pool.'
        },
        {
            title: 'Multi-Pool Farming Platforms',
            desc: 'We create farming platforms with multiple pools across different asset pairs and risk profiles, giving users flexibility to allocate capital according to their yield expectations and risk tolerance.'
        },
        {
            title: 'Yield Aggregator Development',
            desc: 'We build yield aggregators that automatically route user funds to the highest-yielding opportunities across multiple DeFi protocols, maximising returns through intelligent strategy execution.'
        },
        {
            title: 'Boosted Yield Mechanisms',
            desc: 'We implement vote-escrowed (veToken) and gauge-based boosting systems where users can lock governance tokens to amplify their farming rewards — driving long-term ecosystem participation.'
        },
        {
            title: 'Farming Dashboard & Analytics',
            desc: 'We build user-friendly dashboards displaying TVL, APY, pending rewards, position value, and one-click harvest/compound actions across all farming pools.'
        },
        {
            title: 'Cross-Chain Yield Farming',
            desc: 'We develop multi-chain farming deployments, allowing your protocol to capture liquidity across Ethereum, BSC, Polygon, Arbitrum, and other leading networks simultaneously.'
        }
    ];

    const farmingTypes = [
        { title: 'Single-Token Farms', desc: 'Users deposit a single asset and earn rewards — the simplest farming structure, ideal for bootstrapping early protocol participation.' },
        { title: 'LP Token Farms', desc: 'Users stake liquidity provider tokens from AMMs to earn additional rewards on top of trading fee income.' },
        { title: 'veToken Farms', desc: 'Vote-escrow models where token lockups grant boosted emissions and governance power, pioneered by protocols like Curve Finance.' },
        { title: 'Dual-Reward Farms', desc: 'Pools that distribute two different reward tokens simultaneously, often used in partnership programmes between DeFi protocols.' },
        { title: 'Vault Strategies', desc: 'Automated strategy vaults that compound yields across multiple protocols, abstracting complexity for users.' },
        { title: 'Emission Schedule Farms', desc: 'Farms with predefined halving or decay schedules that create predictable token distribution curves for long-term programmes.' },
    ];

    const processSteps = [
        { number: '01', title: 'Strategy & Tokenomics Design', desc: 'We define the farming architecture, reward token emission schedule, pool allocations, and boost mechanics alongside your team.' },
        { number: '02', title: 'Smart Contract Development', desc: 'Farming contracts, vault strategies, and reward distribution logic are written with full test suites and internal review.' },
        { number: '03', title: 'Frontend Integration', desc: 'We build the farming UI — wallet connection, pool listings, position management, and reward tracking — in an intuitive interface.' },
        { number: '04', title: 'Security Testing', desc: 'Contracts are deployed to testnet, stress-tested across scenarios, and reviewed for vulnerabilities before mainnet.' },
        { number: '05', title: 'Mainnet Launch', desc: 'We deploy and configure the farming protocol on mainnet, verify all contracts, and support the initial launch period.' },
        { number: '06', title: 'Ongoing Support', desc: 'Post-launch, we support new pool additions, emission adjustments, strategy upgrades, and emergency response if needed.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">DeFi Yield Farming</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        DeFi Yield Farming <span className="accent-text">Development</span>
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Build incentive-rich yield farming protocols that attract deep liquidity and reward your community. ORCLOID delivers complete yield farming platform development — from smart contracts and vaults to dashboards and analytics.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">Get a Free Quote</Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Liquidity Incentives</span>
                        <h2 className="section-title">Attract Deep Liquidity with <span className="accent-text">Yield Farming Protocols</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Yield farming has proven to be one of the most effective mechanisms for bootstrapping liquidity in DeFi protocols. By distributing token rewards to liquidity providers, projects can rapidly build the TVL needed to function, drive trading volume, and create self-sustaining ecosystems.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID develops yield farming platforms that are technically sound and economically well-designed. We help you structure reward programmes that attract genuine liquidity without creating unsustainable inflationary pressure, deploying contracts that are battle-tested and ready for production use.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Auto-compounding', 'Multi-pool support', 'veToken boosting', 'Cross-chain'].map((item, i) => (
                                <div key={i} style={{ padding: '15px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span style={{ fontWeight: 600, color: 'var(--teal)' }}>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Development Services</span>
                        <h2 className="section-title">Full-Stack <span className="accent-text">Yield Farming</span> Development</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {services.map((s, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.08 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                                </div>
                                <h3 style={{ fontSize: '1.3rem', color: 'var(--white)', marginBottom: '15px' }}>{s.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.7' }}>{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Farming Models</span>
                        <h2 className="section-title">Types of <span className="accent-text">Yield Farming</span> We Build</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {farmingTypes.map((t, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'var(--bg-surface)', borderBottom: '4px solid var(--teal)', borderRadius: '16px' }}>
                                <h3 style={{ fontSize: '1.2rem', color: 'var(--teal)', marginBottom: '12px' }}>{t.title}</h3>
                                <p style={{ color: 'var(--silver)', marginBottom: 0 }}>{t.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)', padding: 'clamp(32px, 5vw, 60px) clamp(24px, 4vw, 60px)', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Launch Your <span className="accent-text">Yield Farming Protocol</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Connect with our DeFi team for a technical consultation and detailed project proposal.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Talk to Our Team</Link>
                    </div>
                </div>
            </section>

            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Development Process</span>
                        <h2 className="section-title">From Design to <span className="accent-text">Live Protocol</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        {processSteps.map((step, i) => (
                            <div key={i} className="reveal-up" style={{ position: 'relative', padding: '30px', background: 'var(--glass-bg)', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
                                <span style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--teal)', opacity: 0.2, position: 'absolute', top: '10px', left: '20px' }}>{step.number}</span>
                                <div style={{ position: 'relative', zIndex: 1, marginTop: '20px' }}>
                                    <h3 style={{ fontSize: '1.2rem', color: 'var(--white)', marginBottom: '12px' }}>{step.title}</h3>
                                    <p style={{ color: 'var(--silver)', fontSize: '0.95rem' }}>{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '1000px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">The Orcloid Edge</span>
                        <h2 className="section-title">Why Choose ORCLOID for <span className="accent-text">Yield Farming Development?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID combines DeFi protocol expertise with a strong security focus. We have built farming and staking systems for blockchain projects across multiple chains and understand the economic and technical risks that poorly designed protocols face.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            We don't just write contracts — we help you design a sustainable yield programme that attracts genuine liquidity, rewards your community fairly, and maintains protocol health over the long term.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">Get a Free Consultation</Link>
                    </div>
                </div>
            </section>

            <section id="contact-us" style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'center' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Contact Us</span>
                            <h2 className="section-title">Ready to <span className="accent-text">Start Your Project?</span></h2>
                            <p className="section-desc">Reach out to our DeFi specialists and we will design the right yield farming solution for your protocol.</p>
                            <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--teal-dim)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                    </div>
                                    <span style={{ color: 'var(--white)' }}>hello@orcloid.com</span>
                                </div>
                            </div>
                        </div>
                        <div className="reveal-up">
                            <div style={{ background: 'var(--bg-surface)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
