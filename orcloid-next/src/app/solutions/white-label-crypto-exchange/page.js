import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';

export const metadata = {
    title: 'White Label Crypto Exchange Software | Launch Your Own Exchange',
    description: 'ORCLOID offers white label crypto exchange software that helps you launch a fully branded cryptocurrency trading platform quickly with advanced trading features, security, and liquidity.',
    keywords: 'white label crypto exchange software, white label cryptocurrency exchange, crypto exchange solution, launch crypto exchange, branded crypto exchange platform',
    alternates: {
        canonical: '/solutions/white-label-crypto-exchange',
    },
};

export default function WhiteLabelCryptoExchange() {
    const features = [
        {
            title: 'Fully Branded Exchange Platform',
            desc: 'Launch a crypto exchange that looks and feels entirely like your own. We provide a fully customisable white label platform where you can apply your brand identity, domain, colours, and logo without any restrictions.'
        },
        {
            title: 'Spot Trading Engine',
            desc: 'Our high-performance matching engine handles thousands of orders per second with ultra-low latency. Traders get a seamless experience with real-time order books, live charts, and instant trade execution.'
        },
        {
            title: 'Multi-Currency & Multi-Pair Support',
            desc: 'Support all major cryptocurrencies and custom token pairs out of the box. Easily add new coins and trading pairs as your exchange grows without interrupting existing operations.'
        },
        {
            title: 'Advanced Security Architecture',
            desc: 'Our platform includes two-factor authentication, cold wallet storage, DDoS protection, anti-phishing tools, encrypted communications, and real-time threat monitoring to keep user funds safe.'
        },
        {
            title: 'KYC/AML Compliance Module',
            desc: 'Built-in KYC and AML workflows allow you to onboard users compliantly. Automated identity verification, document checks, and suspicious activity monitoring are included from day one.'
        },
        {
            title: 'Liquidity Management',
            desc: 'We integrate liquidity aggregation tools that pull depth from multiple sources, ensuring your users always find competitive prices and tight spreads, even in early-stage exchange launches.'
        },
        {
            title: 'Mobile Apps (iOS & Android)',
            desc: 'Users can trade on the go with native mobile apps included in the package. The apps mirror the full functionality of the web platform, offering a consistent and smooth trading experience.'
        },
        {
            title: 'Admin Dashboard & CMS',
            desc: 'Manage users, trading pairs, fees, withdrawals, and compliance from a powerful admin panel. You get full operational control without needing to touch the underlying codebase.'
        }
    ];

    const benefits = [
        { title: 'Faster Time to Market', desc: 'Skip months of development. Our ready-made white label foundation means you can launch a production-ready exchange in a fraction of the typical time.' },
        { title: 'Lower Development Cost', desc: 'Building a crypto exchange from scratch is expensive. Our white label model significantly reduces your upfront technology investment while delivering enterprise-grade quality.' },
        { title: 'Proven & Battle-Tested', desc: 'The underlying platform has been used in live exchange environments. You are not getting an untested product — you are getting a refined, stable foundation.' },
        { title: 'Scalable Infrastructure', desc: 'Whether you have 100 users or 100,000, the platform scales horizontally. We architect for growth so your exchange never hits a ceiling.' },
        { title: 'Dedicated Technical Support', desc: 'Our team remains available after launch. We provide ongoing support, security patches, and feature updates to keep your exchange running at peak performance.' },
        { title: 'Full Ownership', desc: 'You own your platform and your users. There are no hidden revenue shares, no vendor lock-in, and no limitations on how you operate your business.' },
    ];

    const processSteps = [
        { number: '01', title: 'Requirement Analysis', desc: 'We begin by understanding your target market, compliance jurisdiction, supported assets, and business model so we can configure the right solution for you.' },
        { number: '02', title: 'Platform Configuration', desc: 'We customise the white label software with your brand, configure trading pairs, fee structures, and integrate any third-party services you need.' },
        { number: '03', title: 'KYC & Legal Setup', desc: 'We help you integrate KYC/AML providers and configure compliance workflows that meet the regulatory requirements of your operating region.' },
        { number: '04', title: 'Testing & QA', desc: 'A thorough round of functional, security, and performance testing is conducted before any code reaches production.' },
        { number: '05', title: 'Deployment', desc: 'We deploy the platform to your chosen cloud infrastructure, configure DNS, SSL, and security layers, and verify all systems are operating correctly.' },
        { number: '06', title: 'Launch & Ongoing Support', desc: 'After a successful launch, we stay engaged with monitoring, updates, and dedicated support to ensure your exchange grows without technical friction.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Crypto Exchange Solutions</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '950px' }}>
                        White Label <span className="accent-text">Crypto Exchange</span> Software
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        Launch your own fully branded cryptocurrency exchange without building from scratch. ORCLOID delivers a complete, secure, and scalable white label crypto exchange platform ready for rapid deployment.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Get a Free Demo
                        </Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            {/* Intro */}
            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Why White Label?</span>
                        <h2 className="section-title">The <span className="accent-text">Fastest Way</span> to Enter the Crypto Exchange Market</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Developing a cryptocurrency exchange from the ground up requires significant time, capital, and specialised engineering talent. Our white label crypto exchange software removes these barriers by giving you a production-ready platform that you can brand, configure, and launch in weeks rather than years.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID's white label solution is built for entrepreneurs, financial institutions, and blockchain startups that want to enter the crypto trading market quickly and professionally. The platform covers everything from the trading engine and wallet infrastructure to compliance tools and mobile apps.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Launch in weeks', 'Full brand ownership', 'Enterprise security', 'Regulatory compliance'].map((item, i) => (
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
                        <h2 className="section-title">Everything You Need to Run a <span className="accent-text">Professional Exchange</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {features.map((f, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.08 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>
                                </div>
                                <h3 style={{ fontSize: '1.3rem', color: 'var(--white)', marginBottom: '15px' }}>{f.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.7' }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Business Advantages</span>
                        <h2 className="section-title">Why Choose a <span className="accent-text">White Label Solution</span>?</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {benefits.map((b, i) => (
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
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Ready to Launch Your <span className="accent-text">Crypto Exchange?</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Talk to our team and get a personalised demo of the platform today.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Schedule a Demo</Link>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our <span className="accent-text">Launch Process</span></h2>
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
                        <h2 className="section-title">Why Choose ORCLOID for Your <span className="accent-text">White Label Crypto Exchange?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID brings deep expertise in cryptocurrency exchange development, blockchain infrastructure, and financial technology. Our team has delivered exchange platforms for clients across multiple markets and jurisdictions.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            We combine a proven white label platform with a consultative approach, working closely with you to ensure the final product meets your business requirements, regulatory obligations, and user expectations.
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
                            <h2 className="section-title">Ready to <span className="accent-text">Launch Your Exchange?</span></h2>
                            <p className="section-desc">Tell us about your project and our experts will get back to you with a tailored proposal and platform demo.</p>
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
