import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'Centralized Wallet Development Company | ORCLOID',
    description: 'ORCLOID specializes in centralized wallet development, providing secure custodial solutions, industrial-grade security, and robust management dashboards for financial institutions and exchanges.',
    keywords: 'centralized wallet development, custodial wallet services, exchange wallet development, enterprise crypto wallet',
    alternates: {
        canonical: '/services/centralized-wallet-development',
    },
};

export default function CentralizedWalletDevelopment() {
    const services = [
        {
            title: 'Custodial Wallet Architecture',
            desc: 'We design the core architecture for custodial wallets, ensuring high security and full control over private keys for an institutional-grade storage solution.'
        },
        {
            title: 'Hierarchical Hot & Cold Storage',
            desc: 'ORCLOID implements a tiered storage system that keeps the majority of funds in offline cold storage while maintaining a liquid hot wallet for immediate withdrawals.'
        },
        {
            title: 'Exchange Wallet Ecosystems',
            desc: 'We build complete wallet ecosystems for crypto exchanges, including deposit/withdrawal systems, automated ledger updates, and risk management tools.'
        },
        {
            title: 'Admin Management Dashboards',
            desc: 'Our developers create comprehensive dashboards that allow administrators to monitor balances, manage user accounts, and review transaction flows securely.'
        },
        {
            title: 'Fiat-to-Crypto Gateways',
            desc: 'We integrate secure payment gateways that allow users to buy digital assets with traditional currency directly within the centralized wallet environment.'
        },
        {
            title: 'KYC & AML Integration',
            desc: 'ORCLOID helps ensure regulatory compliance by integrating automated Know Your Customer (KYC) and Anti-Money Laundering (AML) verification tools.'
        },
        {
            title: 'Institutional Grade Custody',
            desc: 'We build robust custody solutions for investment funds and financial institutions, featuring multi-sig controls and strict operational security protocols.'
        },
        {
            title: 'Internal Clearing Systems',
            desc: 'Our systems allow for instant, off-chain internal transfers within your platform, significantly reducing costs and increasing efficiency for your users.'
        }
    ];

    const coreFeatures = [
        { title: '1. Industrial Strength Security', desc: 'Centralized wallets are protected by advanced server-side security, 2FA, IP whitelisting, and multi-signature authorization for large movements.' },
        { title: '2. Managed Recovery Services', desc: 'Because you manage the keys, you can provide users with secure and easy password recovery processes, reducing the risk of lost access.' },
        { title: '3. Compliance Ready', desc: 'Our centralized solutions are built with regulations in mind, making it easier for you to obtain and maintain necessary financial licenses.' },
        { title: '4. High-Performance APIs', desc: 'We provide robust APIs that allow your other business systems to interact securely and efficiently with the centralized wallet core.' },
        { title: '5. Detailed Transaction Auditing', desc: 'Every transaction is recorded with a complete audit trail, providing you with full visibility and accountability for all fund movements.' },
        { title: '6. Flexible Withdrawal Controls', desc: 'Set customizable limits and review thresholds for withdrawals to prevent unauthorized bulk transfers and improve security.' },
        { title: '7. Scalable User Management', desc: 'Our systems can handle millions of user accounts effortlessly, providing individual sub-wallets and balance tracking at scale.' },
        { title: '8. Automated Reconciliation', desc: 'Built-in tools automatically reconcile on-chain balances with internal ledger records to ensure absolute financial accuracy.' }
    ];

    const techStack = [
        { title: 'Backend Frameworks', items: ['Node.js', 'Go', 'Python', 'Java Spring Boot'] },
        { title: 'Database & Ledger', items: ['PostgreSQL', 'Redis', 'Cassandra', 'InfluxDB'] },
        { title: 'Security & Auth', items: ['HSM (Hardware Security Modules)', 'Auth0', 'Firebase Auth', 'OAuth 2.0'] },
        { title: 'On-Chain Integration', items: ['Bitcoin Core', 'Geth (Ethereum)', 'JSON-RPC', 'ZMQ'] },
        { title: 'DevOps & Monitoring', items: ['AWS KMS', 'Vault by HashiCorp', 'Prometheus', 'Grafana'] }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Enterprise-Grade Custody</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        <span className="accent-text">Centralized Wallet Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Launch your custodial financial platform with institutional-grade security. We build secure centralized wallets that offer complete administrative control, regulatory compliance, and a seamless experience for your global user base.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult for Enterprise
                        </Link>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Custodial Precision</span>
                        <h2 className="section-title">The Foundation of <span className="accent-text">Secure Fintech</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Centralized wallets provide the control and convenience that modern financial institutions and exchanges require. At ORCLOID, we specialize in building custodial solutions that combine the best of blockchain transparency with the operational control of centralized systems. From high-security cold storage to advanced admin dashboards and internal clearing systems, we provide the complete technology suite for your digital asset financial services.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Offerings</span>
                        <h2 className="section-title">Our <span className="accent-text">Centralized Wallet</span> Services</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '50px' }}>
                        {services.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '30px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px', color: 'var(--white)' }}>{svc.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6' }}>{svc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Features */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Key Features</span>
                        <h2 className="section-title">Why Partner with ORCLOID for <span className="accent-text">Custodial Wallets?</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '50px' }}>
                        {coreFeatures.map((feat, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '24px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.15rem', marginBottom: '12px', color: 'var(--teal)' }}>{feat.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6' }}>{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Tech Stack</span>
                        <h2 className="section-title">Technology for <span className="accent-text">Institutional Custody</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {techStack.map((category, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '24px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: 'var(--teal)' }}>{category.title}</h3>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {category.items.map((tech, j) => (
                                        <span key={j} style={{ padding: '6px 12px', background: 'var(--teal-dim)', border: '1px solid var(--glass-border)', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--silver)' }}>{tech}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section id="contact-us" style={{ padding: '80px 0' }}>
                <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 className="section-title">Get An <span className="accent-text">Enterprise Quote</span></h2>
                        <p className="section-desc">Consult with our custodial experts today.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
