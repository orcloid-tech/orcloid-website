import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';

export const metadata = {
    title: 'Perpetual Exchange Solution | Perpetual Futures Trading Platform',
    description: 'ORCLOID builds perpetual exchange solutions with high-performance matching engines, funding rate mechanisms, and advanced risk management. Launch your perpetual futures trading platform today.',
    keywords: 'perpetual exchange solution, perpetual futures platform, perpetual swap exchange, crypto perpetual trading software, perp exchange development',
    alternates: {
        canonical: '/solutions/perpetual-exchange',
    },
};

export default function PerpetualExchange() {
    const features = [
        {
            title: 'Perpetual Futures Engine',
            desc: 'Our purpose-built perpetual contract engine handles continuous settlement, funding rate calculations, and position management with microsecond-level precision and high throughput.'
        },
        {
            title: 'Funding Rate Mechanism',
            desc: 'Automated funding rate calculations based on the premium between the perpetual contract price and the spot index price keep the market anchored to underlying asset values without the need for expiry dates.'
        },
        {
            title: 'Mark Price & Index Oracle',
            desc: 'Multi-source price oracle aggregation produces a robust mark price that resists manipulation, ensuring fair liquidation triggers and accurate unrealised P&L calculations for all traders.'
        },
        {
            title: 'Up to 100x Leverage',
            desc: 'Support configurable leverage levels per asset and account tier. Tiered margin requirements scale automatically with position size to manage platform risk at high leverage ratios.'
        },
        {
            title: 'Insurance Fund',
            desc: 'A self-replenishing insurance fund absorbs losses from underfunded liquidations, protecting profitable traders from socialised losses and maintaining platform solvency in volatile conditions.'
        },
        {
            title: 'Auto-Deleveraging (ADL) System',
            desc: 'When the insurance fund is insufficient, our prioritised ADL system reduces positions of the most profitable traders first, minimising market impact while maintaining system solvency.'
        },
        {
            title: 'Advanced Order Types',
            desc: 'Traders can access limit, market, stop-market, stop-limit, take-profit, trailing stop, and reduce-only orders. Post-only and time-in-force options are supported across all order types.'
        },
        {
            title: 'Portfolio Margin (Optional)',
            desc: 'Enable portfolio margining for institutional and advanced retail users, allowing them to offset correlated positions across multiple perpetual markets for improved capital efficiency.'
        }
    ];

    const highlights = [
        { title: 'No Expiry Date', desc: 'Perpetual contracts never expire, allowing traders to hold positions indefinitely — the most popular structure in crypto derivatives markets.' },
        { title: 'Highest Liquidity Potential', desc: 'Concentrating trading volume in perpetual markets rather than multiple expiry dates leads to deeper order books and tighter spreads.' },
        { title: 'Funding Revenue', desc: 'The funding rate mechanism creates a sustainable revenue stream for the exchange beyond trading fees alone.' },
        { title: 'Institutional Appeal', desc: 'Perpetual futures are the instrument of choice for professional crypto traders and funds, attracting high-volume, high-value participants.' },
        { title: 'Flexible Collateral', desc: 'Support multiple cryptocurrencies as collateral, improving capital efficiency and broadening the range of traders who can participate.' },
        { title: 'Cross-Platform Access', desc: 'Web, mobile, and API access ensure traders can connect via their preferred interface, including algorithmic trading through a professional-grade REST and WebSocket API.' },
    ];

    const processSteps = [
        { number: '01', title: 'Market Design', desc: 'We define the trading pairs, leverage tiers, funding rate methodology, and fee structure that will power your perpetual exchange.' },
        { number: '02', title: 'Engine Setup', desc: 'The perpetual matching engine, funding rate calculator, and mark price oracle are configured and tested against your specifications.' },
        { number: '03', title: 'Risk Framework', desc: 'Insurance fund sizing, ADL parameters, and liquidation engine settings are calibrated to your risk appetite and expected market conditions.' },
        { number: '04', title: 'Liquidity & Compliance', desc: 'Market-making tools are integrated alongside KYC/AML workflows and geographic access controls.' },
        { number: '05', title: 'Security Testing', desc: 'Full penetration testing, load simulation, and smart contract audits are completed before launch.' },
        { number: '06', title: 'Go-Live & Support', desc: 'We manage the production deployment and provide dedicated post-launch support as your exchange grows.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Perpetual Futures</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '950px' }}>
                        <span className="accent-text">Perpetual Exchange</span> Solution
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        Launch a high-performance perpetual futures exchange with no-expiry contracts, funding rate mechanisms, and institutional-grade risk management. ORCLOID delivers the complete technology stack for a world-class perp trading platform.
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
                        <span className="section-tag">The Dominant Instrument</span>
                        <h2 className="section-title">Perpetual Futures — <span className="accent-text">The Most Traded</span> Crypto Product</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Perpetual futures contracts dominate cryptocurrency derivatives markets, generating more volume than all other crypto financial instruments combined. Unlike traditional futures, perpetual contracts have no expiry date, making them ideal for both short-term speculation and longer-term leveraged positions.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID builds perpetual exchange platforms that combine a high-throughput matching engine with sophisticated risk management infrastructure. Our solution is engineered for the demands of professional traders while remaining accessible to retail users entering the market.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['No-expiry contracts', 'Funding rate engine', 'Up to 100x leverage', 'ADL & insurance fund'].map((item, i) => (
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
                        <span className="section-tag">Core Technology</span>
                        <h2 className="section-title">Everything Needed for a <span className="accent-text">Competitive Perp Exchange</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {features.map((f, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.08 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                                </div>
                                <h3 style={{ fontSize: '1.3rem', color: 'var(--white)', marginBottom: '15px' }}>{f.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.7' }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Highlights */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Why Perpetuals?</span>
                        <h2 className="section-title">Key <span className="accent-text">Advantages</span> of Running a Perp Exchange</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {highlights.map((h, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'var(--bg-surface)', borderBottom: '4px solid var(--teal)', borderRadius: '16px' }}>
                                <h3 style={{ fontSize: '1.2rem', color: 'var(--teal)', marginBottom: '12px' }}>{h.title}</h3>
                                <p style={{ color: 'var(--silver)', marginBottom: 0 }}>{h.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)', padding: 'clamp(32px, 5vw, 60px) clamp(24px, 4vw, 60px)', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Launch Your <span className="accent-text">Perpetual Exchange</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Get a personalised demo and see the platform in action before committing.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Schedule a Demo</Link>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Delivery Process</span>
                        <h2 className="section-title">From Concept to <span className="accent-text">Live Exchange</span></h2>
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
                        <h2 className="section-title">Why Choose ORCLOID for Your <span className="accent-text">Perpetual Exchange?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Building a perpetual exchange requires expertise across financial engineering, distributed systems, and security. ORCLOID brings all three together in a single delivery team with real-world exchange deployment experience.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            We don't just deliver software — we help you make the right product decisions, configure appropriate risk parameters, and set up the operational infrastructure needed to run a professional exchange business.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">Start the Conversation</Link>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section id="contact-us" style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'center' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Contact Us</span>
                            <h2 className="section-title">Ready to <span className="accent-text">Build Your Perp Exchange?</span></h2>
                            <p className="section-desc">Fill in the form and our team will reach out with a detailed plan and platform walkthrough tailored to your project.</p>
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
