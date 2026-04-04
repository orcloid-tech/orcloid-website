import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';

export const metadata = {
    title: 'DeFi Staking Development Company | Staking Platform Development',
    description: 'ORCLOID builds secure and high-yield DeFi staking platforms. From smart contract development to staking dashboards, we deliver complete staking protocol solutions for blockchain projects.',
    keywords: 'defi staking development, staking platform development, staking smart contract, proof of stake development, crypto staking platform, staking protocol development',
    alternates: {
        canonical: '/services/defi-staking-development',
    },
};

export default function DeFiStakingDevelopment() {
    const services = [
        {
            title: 'Staking Smart Contract Development',
            desc: 'We develop audited, gas-optimised staking smart contracts that handle token locking, reward calculations, compounding logic, and unstaking cooldown periods with precision and security.'
        },
        {
            title: 'Single-Asset Staking Pools',
            desc: 'We build straightforward single-token staking pools where users lock a specific token and earn rewards over time. Configurable APY, lock periods, and reward schedules are all managed on-chain.'
        },
        {
            title: 'Liquidity Pool Staking (LP Staking)',
            desc: 'We develop LP token staking mechanisms that reward users for providing liquidity. This drives deeper liquidity on your DEX while incentivising long-term participation in your ecosystem.'
        },
        {
            title: 'Multi-Tier Staking Systems',
            desc: 'We create tiered staking platforms where higher commitment levels unlock greater rewards, governance privileges, or access to exclusive platform features — driving long-term holder retention.'
        },
        {
            title: 'Validator & Delegated Staking',
            desc: 'For proof-of-stake networks, we build validator node infrastructure and delegated staking systems, allowing token holders to participate in network security without running their own nodes.'
        },
        {
            title: 'Liquid Staking Protocols',
            desc: 'We develop liquid staking solutions that issue stakers a tradable receipt token representing their staked position, maintaining capital efficiency while preserving full staking reward accrual.'
        },
        {
            title: 'Staking Dashboard & Analytics',
            desc: 'We build comprehensive user-facing dashboards showing staked balances, accrued rewards, APY history, and one-click stake/unstake/claim actions across desktop and mobile.'
        },
        {
            title: 'Reward Distribution Engine',
            desc: 'We implement on-chain and off-chain reward distribution systems that handle complex reward schedules, token vesting, and emissions management for your staking programme.'
        }
    ];

    const features = [
        { title: 'Flexible Lock Periods', desc: 'Configurable lock durations from no-lock flexible pools to 12-month fixed-term staking, each with differentiated APY incentives.' },
        { title: 'Auto-Compounding', desc: 'Optional auto-compound functionality that automatically reinvests earned rewards to maximise staker returns without manual claiming.' },
        { title: 'Emergency Withdrawal', desc: 'Safe emergency withdrawal mechanisms with configurable penalty fees to give users an exit while protecting protocol stability.' },
        { title: 'Admin Controls', desc: 'Operator panel for adjusting reward rates, pausing pools, managing whitelists, and monitoring total value locked across all pools.' },
        { title: 'Multi-Chain Support', desc: 'Deploy staking contracts across Ethereum, BSC, Polygon, Arbitrum, Solana, and other leading chains from a single development engagement.' },
        { title: 'Security Audits', desc: 'All staking contracts go through rigorous internal review and we coordinate third-party security audits before any mainnet deployment.' },
    ];

    const processSteps = [
        { number: '01', title: 'Tokenomics & Reward Design', desc: 'We work with you to define the staking reward structure, emission schedule, lock tiers, and APY parameters that align with your project tokenomics.' },
        { number: '02', title: 'Smart Contract Development', desc: 'Our blockchain engineers write and internally audit the staking contracts, implementing all agreed logic with full test coverage.' },
        { number: '03', title: 'Frontend Dashboard Build', desc: 'We build the staking UI — connecting wallets, displaying live stats, and enabling stake, unstake, and claim actions in an intuitive interface.' },
        { number: '04', title: 'Testing & Audit', desc: 'Contracts are deployed to testnet and put through comprehensive scenario testing. Third-party audit coordination is available.' },
        { number: '05', title: 'Mainnet Deployment', desc: 'We deploy the staking protocol to mainnet, verify contracts on the relevant explorer, and configure all initial parameters.' },
        { number: '06', title: 'Post-Launch Support', desc: 'We remain available for reward schedule adjustments, new pool launches, contract upgrades, and ongoing technical support.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">DeFi Staking</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        DeFi <span className="accent-text">Staking Platform</span> Development
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Build secure, high-yield staking protocols that reward your community and drive long-term token holder engagement. ORCLOID delivers complete DeFi staking platform development from smart contracts to user dashboards.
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
                        <span className="section-tag">Why Staking?</span>
                        <h2 className="section-title">Turn Token Holders into <span className="accent-text">Long-Term Ecosystem Participants</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Staking is one of the most powerful mechanisms in decentralised finance for reducing circulating supply, rewarding loyal community members, and securing blockchain networks. A well-designed staking platform creates a virtuous cycle — users lock tokens to earn rewards, reducing sell pressure and increasing protocol health.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID builds staking platforms that balance user experience with protocol security. From simple single-asset pools to complex multi-tier, multi-chain staking ecosystems, our team has the smart contract expertise and frontend capability to deliver the full solution.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Audited contracts', 'Flexible APY', 'Multi-chain', 'Liquid staking'].map((item, i) => (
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
                        <span className="section-tag">Our Services</span>
                        <h2 className="section-title">Complete <span className="accent-text">Staking Development</span> Services</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {services.map((s, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.08 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><path d="M12 2L2 7l10 5 10-5-10-5z"></path><path d="M2 17l10 5 10-5"></path><path d="M2 12l10 5 10-5"></path></svg>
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
                        <span className="section-tag">Platform Capabilities</span>
                        <h2 className="section-title">Key Features of Our <span className="accent-text">Staking Platforms</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {features.map((f, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'var(--bg-surface)', borderBottom: '4px solid var(--teal)', borderRadius: '16px' }}>
                                <h3 style={{ fontSize: '1.2rem', color: 'var(--teal)', marginBottom: '12px' }}>{f.title}</h3>
                                <p style={{ color: 'var(--silver)', marginBottom: 0 }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)', padding: 'clamp(32px, 5vw, 60px) clamp(24px, 4vw, 60px)', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Ready to Build Your <span className="accent-text">Staking Protocol?</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Talk to our DeFi engineers and get a detailed scope and quote for your staking platform.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Start the Conversation</Link>
                    </div>
                </div>
            </section>

            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">How We Work</span>
                        <h2 className="section-title">Our Staking <span className="accent-text">Development Process</span></h2>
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
                        <h2 className="section-title">Why Choose ORCLOID for <span className="accent-text">DeFi Staking Development?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID brings deep smart contract expertise and a track record in decentralised finance development. We understand the security requirements of staking protocols — where bugs directly put user funds at risk — and we treat every contract with the rigour that demands.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            From early-stage tokenomics design through to post-launch pool management, we act as a committed technical partner for your staking ecosystem, not just a development vendor.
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
                            <p className="section-desc">Tell us about your staking platform requirements and our DeFi team will provide a detailed proposal.</p>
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
