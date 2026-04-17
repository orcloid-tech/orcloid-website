import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';

export const metadata = {
    title: 'Derivative Exchange Solution | Crypto Derivatives Trading Platform',
    description: 'ORCLOID builds powerful derivative exchange solutions for futures, options, and swaps trading. Launch a professional crypto derivatives platform with advanced risk management and deep liquidity.',
    keywords: 'derivative exchange solution, crypto derivatives platform, futures trading exchange, options trading platform, crypto derivatives software',
    alternates: {
        canonical: '/solutions/derivative-exchange',
    },
};

export default function DerivativeExchange() {
    const features = [
        {
            title: 'Futures Trading Engine',
            desc: 'Our high-throughput matching engine supports both quarterly and perpetual futures contracts. Traders benefit from real-time position tracking, funding rate calculations, and instant order execution.'
        },
        {
            title: 'Options Trading Module',
            desc: 'We build options trading infrastructure that handles calls and puts, supports multiple expiry dates, and provides real-time Greeks calculations so traders can manage exposure effectively.'
        },
        {
            title: 'Advanced Risk Management',
            desc: 'Built-in risk engines monitor open positions, margin levels, and portfolio exposure in real time. Automatic liquidation and insurance fund mechanisms protect the platform against cascading losses.'
        },
        {
            title: 'Cross-Margin & Isolated Margin',
            desc: 'Give traders the flexibility to choose between cross-margin accounts and isolated margin per position. Both modes are supported natively within the platform with accurate real-time calculations.'
        },
        {
            title: 'Leverage Management',
            desc: 'Configurable leverage tiers allow you to set different maximum leverage levels per asset and account tier. Position limits and maintenance margin ratios are fully customisable from the admin panel.'
        },
        {
            title: 'Real-Time Mark Price & Index Price',
            desc: 'Our platform aggregates prices from multiple reference exchanges to calculate fair mark prices and index prices, reducing the risk of price manipulation and unnecessary liquidations.'
        },
        {
            title: 'Insurance Fund & Socialised Loss Mechanism',
            desc: 'A configurable insurance fund absorbs losses from bankrupt positions before they affect other traders. Socialised loss mechanisms can be enabled as a secondary layer of protection.'
        },
        {
            title: 'Deep Order Book & Liquidity Tools',
            desc: 'We integrate market-making tools and liquidity aggregation pipelines to ensure your derivatives exchange maintains healthy depth from day one, even before large organic volume develops.'
        }
    ];

    const contractTypes = [
        { title: 'Perpetual Futures', desc: 'Contracts with no expiry date, continuously settled via a funding rate mechanism. Ideal for speculative trading with flexible position duration.' },
        { title: 'Quarterly Futures', desc: 'Fixed-expiry futures contracts with settlement at the end of each quarter. Common in institutional and professional trading environments.' },
        { title: 'Vanilla Options', desc: 'European-style call and put options allowing traders to hedge or speculate on price movements with defined risk profiles.' },
        { title: 'Exotic Options', desc: 'Advanced option structures including barrier options and digital options for sophisticated trading strategies.' },
        { title: 'Interest Rate Swaps', desc: 'Crypto-native interest rate swap products allowing traders to exchange fixed and variable rate obligations on lending positions.' },
        { title: 'Volatility Products', desc: 'Volatility index futures and options products that allow traders to take direct positions on implied volatility rather than underlying price.' },
    ];

    const processSteps = [
        { number: '01', title: 'Business & Product Design', desc: 'We work with you to define the contract types, leverage parameters, fee models, and risk management rules that will govern your exchange.' },
        { number: '02', title: 'Engine Configuration', desc: 'We configure and test the matching engine, risk engine, and margin calculation modules to your exact specifications.' },
        { number: '03', title: 'Liquidity Setup', desc: 'We integrate liquidity providers and market-making tools to ensure adequate order book depth at launch.' },
        { number: '04', title: 'Compliance & KYC', desc: 'We set up KYC workflows, geographic restrictions, and compliance monitoring tools suited to your regulatory environment.' },
        { number: '05', title: 'Security Audit & Testing', desc: 'Thorough penetration testing, load testing, and smart contract audits are conducted before going live.' },
        { number: '06', title: 'Launch & Support', desc: 'We manage the deployment and remain engaged post-launch with monitoring, incident response, and product improvements.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Derivatives Trading</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '950px' }}>
                        <span className="accent-text">Derivative Exchange</span> Solution
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        Build a professional cryptocurrency derivatives exchange with futures, options, and advanced margin trading. ORCLOID delivers a complete derivative exchange solution engineered for performance, security, and regulatory compliance.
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
                        <span className="section-tag">Market Opportunity</span>
                        <h2 className="section-title">Crypto Derivatives — The <span className="accent-text">Fastest Growing</span> Segment in Digital Finance</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Derivatives trading now accounts for the majority of total crypto market volume. Traders and institutions actively seek platforms offering futures, options, and structured products for hedging and speculation. Building a derivatives exchange positions you at the centre of this demand.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID's derivative exchange solution provides the complete technology stack needed to run a competitive derivatives platform — from the low-latency matching engine and risk management systems to liquidity tools, compliance workflows, and mobile trading apps.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Low-latency engine', 'Advanced risk controls', 'Multiple contract types', 'Deep liquidity'].map((item, i) => (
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
                        <span className="section-tag">Core Capabilities</span>
                        <h2 className="section-title">Built for <span className="accent-text">Professional Derivatives Trading</span></h2>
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

            {/* Contract Types */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Product Range</span>
                        <h2 className="section-title">Derivative <span className="accent-text">Contract Types</span> We Support</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {contractTypes.map((ct, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'var(--bg-surface)', borderBottom: '4px solid var(--teal)', borderRadius: '16px' }}>
                                <h3 style={{ fontSize: '1.2rem', color: 'var(--teal)', marginBottom: '12px' }}>{ct.title}</h3>
                                <p style={{ color: 'var(--silver)', marginBottom: 0 }}>{ct.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)', padding: 'clamp(32px, 5vw, 60px) clamp(24px, 4vw, 60px)', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Build Your <span className="accent-text">Derivatives Exchange</span> Today</h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Speak with our exchange specialists and get a technical walkthrough of the platform.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Talk to an Expert</Link>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Delivery Process</span>
                        <h2 className="section-title">How We <span className="accent-text">Build & Launch</span> Your Exchange</h2>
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
                        <h2 className="section-title">Why Choose ORCLOID for Your <span className="accent-text">Derivative Exchange?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID specialises in building financial trading platforms that combine engineering precision with deep market knowledge. Our team understands the unique demands of derivatives markets — from risk management to regulatory complexity.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            We deliver a complete solution, not just software. From product design through to post-launch support, we act as a committed technical partner throughout the lifecycle of your exchange.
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
                            <p className="section-desc">Reach out to our exchange specialists and we'll help you design the right derivatives platform for your market.</p>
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
