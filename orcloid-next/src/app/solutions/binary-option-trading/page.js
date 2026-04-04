import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';

export const metadata = {
    title: 'Binary Option Trading Software | Crypto Binary Options Platform',
    description: 'ORCLOID develops binary option trading software for cryptocurrency markets. Build a feature-rich binary options trading platform with real-time pricing, multiple asset classes, and robust compliance tools.',
    keywords: 'binary option trading software, crypto binary options platform, binary options exchange development, digital options trading platform, binary trading software',
    alternates: {
        canonical: '/solutions/binary-option-trading',
    },
};

export default function BinaryOptionTrading() {
    const features = [
        {
            title: 'High/Low Binary Options',
            desc: 'The most widely used binary option type — traders predict whether the price of an asset will be above or below a strike price at expiry. Configurable expiry times range from 60 seconds to end-of-day.'
        },
        {
            title: 'One-Touch & No-Touch Options',
            desc: 'Traders win if the asset price touches (or does not touch) a predetermined price level before expiry. These options offer higher payouts for more demanding prediction accuracy.'
        },
        {
            title: 'Range / Boundary Options',
            desc: 'Traders predict whether an asset will remain within or break outside a defined price range before the option expires, allowing strategies based on volatility rather than direction.'
        },
        {
            title: 'Real-Time Pricing Engine',
            desc: 'Option premiums and payout percentages are calculated in real time based on underlying asset price, time to expiry, and market volatility parameters — giving traders transparent, fair pricing.'
        },
        {
            title: 'Multi-Asset Support',
            desc: 'Support binary options on cryptocurrencies, forex pairs, commodity indices, and stock indices within a single platform, diversifying your user base and revenue streams.'
        },
        {
            title: 'Configurable Payout Structure',
            desc: 'Platform operators can set fixed payout percentages per asset and option type from the admin panel. Dynamic payout adjustment based on open interest and risk exposure is also supported.'
        },
        {
            title: 'Trading Terminal & Charting',
            desc: 'Traders access an intuitive terminal with TradingView-style charts, live price feeds, open position tracking, and one-click option placement across desktop and mobile interfaces.'
        },
        {
            title: 'Risk & Exposure Management',
            desc: 'The platform tracks aggregate exposure per strike, per asset, and per time period. Configurable automated hedging triggers help operators maintain a balanced book and manage risk proactively.'
        }
    ];

    const platformBenefits = [
        { title: 'Simple User Experience', desc: 'Binary options require only a directional prediction and a time horizon — ideal for drawing in retail traders who find traditional derivatives complex.' },
        { title: 'Predictable Revenue Model', desc: 'The platform generates revenue from the spread between trader payouts and the true probability of outcomes, creating a consistent and transparent revenue stream.' },
        { title: 'High Engagement', desc: 'Short expiry options create frequent trading activity, keeping users engaged and generating higher trading volume per active user compared to longer-dated instruments.' },
        { title: 'Rapid Onboarding', desc: 'The simplicity of binary option mechanics means new traders can learn and place their first trade quickly, reducing friction in the acquisition funnel.' },
        { title: 'Demo Trading Mode', desc: 'New users can practice with virtual funds before committing real capital, improving conversion rates and building trader confidence in the platform.' },
        { title: 'Affiliate & Referral Integration', desc: 'Built-in affiliate management tools allow you to run performance-based referral programmes, accelerating user acquisition with measurable ROI.' },
    ];

    const processSteps = [
        { number: '01', title: 'Product & Market Design', desc: 'We define the option types, asset classes, expiry structures, payout percentages, and fee model for your platform.' },
        { number: '02', title: 'Platform Development', desc: 'The pricing engine, trading terminal, risk management module, and admin panel are built and integrated.' },
        { number: '03', title: 'Data Feed Integration', desc: 'We connect reliable price feeds for all supported assets to ensure accurate, real-time option pricing.' },
        { number: '04', title: 'Compliance & KYC Setup', desc: 'KYC workflows, jurisdictional access controls, and responsible gambling or trading features are configured.' },
        { number: '05', title: 'Testing & QA', desc: 'The platform undergoes thorough functional, security, and load testing before any user-facing deployment.' },
        { number: '06', title: 'Launch & Support', desc: 'We deploy to production, monitor initial performance, and provide ongoing development support as your platform scales.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Binary Options</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '950px' }}>
                        Binary Option <span className="accent-text">Trading Software</span>
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        Launch a professional binary options trading platform with multiple option types, real-time pricing, and advanced risk management. ORCLOID delivers complete binary option trading software built for engagement and growth.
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
                        <span className="section-tag">Simple Yet Powerful</span>
                        <h2 className="section-title">Binary Options — <span className="accent-text">Accessible Trading</span> for All Experience Levels</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Binary options reduce trading decisions to their simplest form: will the price be higher or lower at a specified time? This simplicity makes binary options platforms attractive to a broad demographic of users, from first-time traders exploring financial markets to experienced participants using short-term option strategies.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID builds binary option trading software that delivers this simplicity through an intuitive user interface while providing operators with sophisticated risk management, compliance tools, and a configurable pricing engine to run a sustainable and compliant trading business.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Multiple option types', 'Real-time pricing', 'Risk management', 'Mobile trading'].map((item, i) => (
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
                        <span className="section-tag">Platform Features</span>
                        <h2 className="section-title">Complete <span className="accent-text">Binary Options Infrastructure</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {features.map((f, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.08 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                                </div>
                                <h3 style={{ fontSize: '1.3rem', color: 'var(--white)', marginBottom: '15px' }}>{f.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.7' }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Platform Benefits */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Business Advantages</span>
                        <h2 className="section-title">Why Launch a <span className="accent-text">Binary Options Platform?</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {platformBenefits.map((b, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'var(--bg-surface)', borderBottom: '4px solid var(--teal)', borderRadius: '16px' }}>
                                <h3 style={{ fontSize: '1.2rem', color: 'var(--teal)', marginBottom: '12px' }}>{b.title}</h3>
                                <p style={{ color: 'var(--silver)', marginBottom: 0 }}>{b.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)', padding: 'clamp(32px, 5vw, 60px) clamp(24px, 4vw, 60px)', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Launch Your <span className="accent-text">Binary Options Platform</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Connect with our team for a detailed demo and technical consultation.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Get Started Today</Link>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Delivery Process</span>
                        <h2 className="section-title">How We Build Your <span className="accent-text">Trading Platform</span></h2>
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
                        <h2 className="section-title">Why Choose ORCLOID for Your <span className="accent-text">Binary Options Software?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID brings together financial technology expertise and software engineering capability to deliver binary options platforms that are robust, compliant, and built for long-term operation. We understand the specific regulatory and business challenges that come with running a binary options business and design our solutions accordingly.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            Our team handles everything from product design and technical architecture through to deployment and ongoing support, ensuring you have a reliable technology partner at every stage of your platform's growth.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">Start a Conversation</Link>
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
                            <p className="section-desc">Tell us about your binary options platform idea and our team will provide a detailed proposal and demo.</p>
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
