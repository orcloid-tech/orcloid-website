import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';

export const metadata = {
    title: 'Neo Bank App Development | Digital Banking Platform Solution',
    description: 'ORCLOID builds custom neo bank apps and digital banking platforms with crypto integration, multi-currency wallets, payment rails, and regulatory compliance. Launch your fintech banking product today.',
    keywords: 'neo bank app development, digital banking platform, neobank software, fintech banking app, crypto banking app, challenger bank development',
    alternates: {
        canonical: '/solutions/neo-bank-app',
    },
};

export default function NeoBankApp() {
    const features = [
        {
            title: 'Multi-Currency Accounts',
            desc: 'Users can hold, send, and receive funds in multiple fiat currencies and cryptocurrencies within a single account. Real-time exchange rates and one-tap currency conversion are included as standard.'
        },
        {
            title: 'Crypto & Fiat Wallet Integration',
            desc: 'Seamlessly combine traditional banking capabilities with cryptocurrency wallets. Users manage both fiat balances and crypto holdings in a unified interface with a single login.'
        },
        {
            title: 'Card Issuance (Virtual & Physical)',
            desc: 'Issue branded virtual and physical debit cards to users. Cards can be used for online and in-person payments and are linked directly to user account balances with instant spend notifications.'
        },
        {
            title: 'Payment Rails Integration',
            desc: 'We integrate SEPA, SWIFT, ACH, and local payment networks alongside cryptocurrency settlement rails, enabling users to send and receive payments across both traditional and blockchain networks.'
        },
        {
            title: 'KYC & AML Compliance',
            desc: 'Automated identity verification, document validation, and AML screening are built into the onboarding flow. Ongoing transaction monitoring and suspicious activity reporting tools are included for regulatory compliance.'
        },
        {
            title: 'Savings & Interest Products',
            desc: 'Offer users interest-bearing savings accounts, fixed-term deposits, or crypto staking products directly within the app, increasing user engagement and platform revenue beyond basic transaction fees.'
        },
        {
            title: 'Business Banking Features',
            desc: 'Support business accounts with multi-user access, spending controls, bulk payment tools, and invoicing features, enabling you to serve both retail and SME customer segments from the same platform.'
        },
        {
            title: 'Open Banking & API Access',
            desc: 'An open banking API layer allows third-party integrations with accounting software, financial management tools, and other fintech applications, increasing the utility and stickiness of the platform.'
        }
    ];

    const userBenefits = [
        { title: 'Instant Account Opening', desc: 'Users complete onboarding and KYC verification entirely within the app, receiving a functional account in minutes rather than days.' },
        { title: 'Zero or Low Fees', desc: 'Neo bank models typically eliminate or dramatically reduce traditional banking fees, creating a compelling value proposition for cost-conscious users.' },
        { title: 'Real-Time Notifications', desc: 'Push notifications for all transactions, card usage, and account events keep users engaged and informed without requiring them to log in.' },
        { title: 'In-App Customer Support', desc: 'Integrated chat support powered by human agents or AI allows users to resolve issues without leaving the app, improving satisfaction and retention.' },
        { title: 'Spending Analytics', desc: 'Automatic categorisation of transactions and visual spending breakdowns give users actionable insights into their financial behaviour.' },
        { title: 'Referral & Loyalty Rewards', desc: 'Built-in referral programmes and loyalty mechanics incentivise users to invite others and remain engaged with the platform over the long term.' },
    ];

    const processSteps = [
        { number: '01', title: 'Product Vision & Regulatory Scoping', desc: 'We define your target market, product features, and the regulatory framework you will operate under to ensure the platform is designed for compliance from the start.' },
        { number: '02', title: 'Banking Partner & Infrastructure Setup', desc: 'We assist with identifying and integrating banking partners, card programme providers, and payment rails suited to your operating jurisdiction.' },
        { number: '03', title: 'App Development', desc: 'iOS, Android, and web applications are built with your brand, designed for simplicity and performance across all device types.' },
        { number: '04', title: 'KYC & Compliance Integration', desc: 'Identity verification providers, AML screening tools, and transaction monitoring systems are integrated and configured to meet regulatory requirements.' },
        { number: '05', title: 'Testing & Security Audit', desc: 'Comprehensive security testing, penetration testing, and QA across all supported devices and user flows are completed before any public release.' },
        { number: '06', title: 'Launch & Growth Support', desc: 'We support your initial launch and remain engaged to deliver feature updates, performance improvements, and compliance changes as your user base grows.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Digital Banking</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '950px' }}>
                        <span className="accent-text">Neo Bank App</span> Development
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        Build a modern digital banking platform with crypto integration, multi-currency accounts, payment cards, and regulatory compliance built in from day one. ORCLOID delivers full neo bank app development for ambitious fintech businesses.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Discuss Your Project
                        </Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            {/* Intro */}
            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">The Neobank Revolution</span>
                        <h2 className="section-title">Digital-First Banking That <span className="accent-text">Users Actually Prefer</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Neo banks have grown rapidly by offering what traditional banks struggle to deliver — instant account opening, low fees, intuitive mobile apps, and modern financial products that users actually want to use. The global neobank market continues to expand as users increasingly prefer app-first financial experiences over visiting branches or using legacy internet banking portals.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID builds custom neo bank applications that combine the compliance and security requirements of a regulated financial product with the user experience and feature velocity of a modern technology company. Whether you are building a crypto-native bank, a challenger bank for underserved communities, or a business banking platform, we deliver the complete technology foundation.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Crypto + fiat wallet', 'Card issuance', 'KYC/AML built-in', 'Payment rails'].map((item, i) => (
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
                        <h2 className="section-title">Complete <span className="accent-text">Neo Banking Infrastructure</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {features.map((f, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.08 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
                                </div>
                                <h3 style={{ fontSize: '1.3rem', color: 'var(--white)', marginBottom: '15px' }}>{f.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.7' }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* User Benefits */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">User Experience</span>
                        <h2 className="section-title">What Makes Users <span className="accent-text">Choose Your Neo Bank</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {userBenefits.map((b, i) => (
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
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Launch Your <span className="accent-text">Neo Bank</span> with ORCLOID</h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Schedule a consultation with our fintech specialists and bring your digital banking vision to life.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Get a Free Consultation</Link>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">How We Work</span>
                        <h2 className="section-title">From Concept to <span className="accent-text">Live Banking App</span></h2>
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
                        <h2 className="section-title">Why Choose ORCLOID for Your <span className="accent-text">Neo Bank App?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Building a neo bank requires a technology partner with experience across fintech regulation, banking infrastructure, mobile application development, and security. ORCLOID combines all of these disciplines in a single, focused team.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            We have built financial technology products for clients operating across multiple jurisdictions and understand the unique challenges of launching a compliant, scalable digital banking product. Our approach is collaborative — we work alongside your team from initial concept through to a live, growing user base.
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
                            <h2 className="section-title">Ready to <span className="accent-text">Build Your Neo Bank?</span></h2>
                            <p className="section-desc">Share your vision with our team and we will provide a detailed roadmap and proposal for your digital banking platform.</p>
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
