import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';

export const metadata = {
    title: 'Margin Exchange Solution | Crypto Margin Trading Platform',
    description: 'ORCLOID develops margin exchange solutions that enable leveraged cryptocurrency spot trading. Build a secure, high-performance crypto margin trading platform with advanced risk controls.',
    keywords: 'margin exchange solution, crypto margin trading platform, leveraged crypto trading, margin trading software, cryptocurrency margin exchange',
    alternates: {
        canonical: '/solutions/margin-exchange',
    },
};

export default function MarginExchange() {
    const features = [
        {
            title: 'Cross & Isolated Margin Trading',
            desc: 'Support both cross-margin accounts where the entire balance backs positions, and isolated margin where risk is capped per individual trade. Traders can switch between modes freely based on their strategy.'
        },
        {
            title: 'Configurable Leverage Tiers',
            desc: 'Define maximum leverage per asset, per account tier, and per trading pair. Risk limits scale automatically with position size to prevent systemic exposure from any single account.'
        },
        {
            title: 'Real-Time Margin Monitoring',
            desc: 'Margin ratios, liquidation prices, and available balance are calculated and displayed in real time. Traders receive alerts before their positions approach liquidation thresholds.'
        },
        {
            title: 'Automated Liquidation Engine',
            desc: 'When margin levels fall below the maintenance threshold, the liquidation engine reduces or closes positions in a controlled manner, minimising losses for both the trader and the platform.'
        },
        {
            title: 'Integrated Lending & Borrowing',
            desc: 'Built-in peer-to-peer lending allows users to earn interest by providing funds to margin traders. Loan terms, interest rates, and auto-lending settings are fully configurable.'
        },
        {
            title: 'Advanced Order Types',
            desc: 'Margin traders can use limit, market, stop-loss, take-profit, trailing stop, and OCO orders. All order types are available across both isolated and cross-margin accounts.'
        },
        {
            title: 'Risk Management Dashboard',
            desc: 'Platform operators can monitor aggregate margin exposure, liquidation queue, insurance fund levels, and risk concentration across all open positions in real time from the admin panel.'
        },
        {
            title: 'Multi-Asset Collateral',
            desc: 'Allow users to post multiple cryptocurrencies as collateral for their margin positions. Our system calculates blended collateral values using real-time market prices and configurable haircut rates.'
        }
    ];

    const riskControls = [
        { title: 'Position Limits', desc: 'Maximum position sizes enforced per account tier to prevent excessive concentration.' },
        { title: 'Margin Call Alerts', desc: 'Automated email and in-app notifications when margin ratios approach critical levels.' },
        { title: 'Insurance Fund', desc: 'A platform-maintained fund that absorbs losses from liquidations that fall below bankruptcy price.' },
        { title: 'Anti-Manipulation Tools', desc: 'Price oracle aggregation from multiple sources reduces vulnerability to spot price manipulation.' },
        { title: 'Withdrawal Delays', desc: 'Configurable withdrawal hold periods on recently added funds prevent exploit-based fund extraction.' },
        { title: 'Account Suspension Controls', desc: 'Operators can instantly suspend withdrawals or trading for specific accounts from the admin panel.' },
    ];

    const processSteps = [
        { number: '01', title: 'Product Scoping', desc: 'We define the asset pairs, leverage parameters, margin modes, and fee structure that will govern your platform.' },
        { number: '02', title: 'Engine & Risk Configuration', desc: 'The margin engine, liquidation system, and lending module are configured to your exact risk tolerance.' },
        { number: '03', title: 'Liquidity Integration', desc: 'We integrate spot liquidity sources to ensure sufficient order book depth for margin trading from launch.' },
        { number: '04', title: 'Compliance Setup', desc: 'KYC workflows, geographic restrictions, and transaction monitoring are configured for your jurisdiction.' },
        { number: '05', title: 'Security & Load Testing', desc: 'End-to-end security audits and performance testing under simulated peak load are conducted before go-live.' },
        { number: '06', title: 'Deployment & Support', desc: 'We deploy the platform, monitor the initial days of operation, and provide ongoing engineering support.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Leveraged Trading</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '950px' }}>
                        <span className="accent-text">Margin Exchange</span> Solution
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        Launch a professional crypto margin trading platform with advanced leverage controls, real-time risk management, and integrated lending. ORCLOID builds margin exchange solutions engineered for safety and performance.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Request a Demo
                        </Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            {/* Intro */}
            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">The Margin Market</span>
                        <h2 className="section-title">Why Margin Trading Attracts <span className="accent-text">High-Value Traders</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Margin trading is one of the most requested features by active cryptocurrency traders. The ability to amplify positions using borrowed capital attracts experienced traders who generate significantly higher trading volumes — and therefore higher fee revenue — than spot-only users.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID's margin exchange solution gives you the technology to offer leveraged spot trading safely. Our platform includes a complete risk management framework that protects the exchange from systemic losses while giving traders the tools and flexibility they need to execute complex strategies.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Configurable leverage', 'Real-time risk engine', 'Integrated lending', 'Automated liquidation'].map((item, i) => (
                                <div key={i} style={{ padding: '15px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span style={{ fontWeight: 600, color: 'var(--teal)' }}>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Platform Capabilities</span>
                        <h2 className="section-title">Complete <span className="accent-text">Margin Trading Infrastructure</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {features.map((f, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.08 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
                                </div>
                                <h3 style={{ fontSize: '1.3rem', color: 'var(--white)', marginBottom: '15px' }}>{f.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.7' }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Risk Controls */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Safety First</span>
                        <h2 className="section-title">Built-In <span className="accent-text">Risk Controls</span> for Your Platform</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Every margin trading platform requires robust safety mechanisms. Our solution includes multiple layers of protection to keep user funds and platform solvency secure.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {riskControls.map((rc, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'var(--bg-surface)', borderBottom: '4px solid var(--teal)', borderRadius: '16px' }}>
                                <h3 style={{ fontSize: '1.2rem', color: 'var(--teal)', marginBottom: '12px' }}>{rc.title}</h3>
                                <p style={{ color: 'var(--silver)', marginBottom: 0 }}>{rc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)', padding: 'clamp(32px, 5vw, 60px) clamp(24px, 4vw, 60px)', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Launch Your <span className="accent-text">Margin Trading Platform</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Connect with our team for a technical walkthrough and customised proposal.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Talk to an Expert</Link>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Delivery Approach</span>
                        <h2 className="section-title">How We <span className="accent-text">Build Your Platform</span></h2>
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

            {/* Why Orcloid */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '1000px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">The Orcloid Edge</span>
                        <h2 className="section-title">Why Choose ORCLOID for Your <span className="accent-text">Margin Exchange?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Margin trading platforms carry significant technical and financial risk. ORCLOID brings the experience needed to build a platform that is both attractive to sophisticated traders and secure enough to protect your business and your users.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            Our approach combines battle-tested technology with a consultative delivery model. We ensure every configuration decision is made with full awareness of its risk implications before anything reaches production.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">Get a Free Consultation</Link>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section id="contact-us" style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'center' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Contact Us</span>
                            <h2 className="section-title">Ready to <span className="accent-text">Start Your Project?</span></h2>
                            <p className="section-desc">Tell us about your exchange project and we will provide a detailed proposal for your margin trading platform.</p>
                            <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--teal-dim)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                    </div>
                                    <span style={{ color: 'var(--white)' }}>Let's have a call</span>
                                </div>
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
