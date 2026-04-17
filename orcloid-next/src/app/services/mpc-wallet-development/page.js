import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'MPC Wallet Development Company | ORCLOID',
    description: 'ORCLOID specializes in MPC wallet development, using Multi-Party Computation to eliminate single points of failure in digital asset storage, providing unmatched security and institutional-grade protection.',
    keywords: 'mpc wallet development, multi-party computation wallet, secure crypto storage, threshold signature scheme, institutional wallet',
    alternates: {
        canonical: '/services/mpc-wallet-development',
    },
};

export default function MPCWalletDevelopment() {
    const services = [
        {
            title: 'MPC Architecture Design',
            desc: 'We design the core MPC wallet architecture using advanced cryptography that splits the private key into multiple shards, ensuring no single entity ever holds the full key.'
        },
        {
            title: 'Threshold Signature Scheme (TSS)',
            desc: 'Our developers implement TSS protocols that allow a transaction to be signed by a threshold of participants without the private key ever being reconstructed.'
        },
        {
            title: 'Distributed Key Generation (DKG)',
            desc: 'ORCLOID implements secure DKG processes where the key shards are generated separately by different parties, ensuring total decentralization from the start.'
        },
        {
            title: 'Zero-Seed Phrase Recovery',
            desc: 'We develop MPC wallets that eliminate the need for traditional seed phrases, offering secure and easy account recovery through social or biometric methods.'
        },
        {
            title: 'Institutional Management Tools',
            desc: 'Our MPC solutions include sophisticated policy management tools that allow organizations to set custom rules for transaction approvals and limits.'
        },
        {
            title: 'MPC SDK for Enterprises',
            desc: 'We build custom SDKs that allow institutional developers to integrate MPC security directly into their existing internal systems or client-facing applications.'
        },
        {
            title: 'Cross-Silo Custody Solutions',
            desc: 'We develop systems where key shards are distributed across geographically diverse and infrastructure-diverse environments to maximize resilience.'
        },
        {
            title: 'Audit & Compliance Monitoring',
            desc: 'Our MPC systems provide cryptographically verifiable audit logs for all signature activities, ensuring full accountability and regulatory readiness.'
        }
    ];

    const coreFeatures = [
        { title: '1. No Single Point of Failure', desc: 'By splitting the key using MPC, we eliminate the single seed or private key that could be stolen, lost, or compromised by a single actor.' },
        { title: '2. Better Operational Efficiency', desc: 'MPC allows for complex approval workflows and institutional governance without the slow and high-cost burden of traditional multi-sig.' },
        { title: '3. Reduced Human Error', desc: 'Removing the requirement for users to manage and protect a 24-word seed phrase significantly reduces the risk of accidental fund loss.' },
        { title: '4. Military-Grade Protection', desc: 'We use the most advanced cryptographic protocols to ensure that assets are protected by the same technology used in national security and finance.' },
        { title: '5. Flexible Policy Control', desc: 'Organizations can dynamically update and manage transaction rules and participant thresholds without needing to move assets to new addresses.' },
        { title: '6. Highly Recoverable Assets', desc: 'MPC enables secure account recovery using multiple factors, ensuring you never lose access even if a device or individual shard holder is unavailable.' },
        { title: '7. Low Gas Fees', desc: 'Unlike on-chain multi-sig wallets, MPC signatures are generated off-chain, resulting in standard single-signature gas costs on the blockchain.' },
        { title: '8. Global Asset Interoperability', desc: 'Our MPC solutions work seamlessly across any blockchain, as the cryptographic signatures are compatible with standard private key architectures.' }
    ];

    const techStack = [
        { title: 'MPC Libraries', items: ['Threshhold Signature Scheme (TSS)', 'GG18', 'GG20', 'Paillier Cryptosystem'] },
        { title: 'Core Languages', items: ['Rust', 'Go', 'C++', 'Java'] },
        { title: 'Security Tech', items: ['Zero Knowledge Proofs', 'Tee (Trusted Execution)', 'Enclave Computing'] },
        { title: 'Infrastructure', items: ['AWS Nitro Enclaves', 'Azure Confidential Computing', 'Docker'] },
        { title: 'Protocols Integration', items: ['Bitcoin SDK', 'EVM SDK', 'Solana SDK', 'Near SDK'] }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">The Future of Security</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        <span className="accent-text">MPC Wallet Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        The ultimate in digital asset protection. We build MPC wallets using Multi-Party Computation that eliminates the need for a single private key, providing unparalleled security, institutional control, and a zero-seed-phrase user experience.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult for MPC
                        </Link>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Cryptographic Innovation</span>
                        <h2 className="section-title">Security <span className="accent-text">Without Compromise</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            For two long, users have been forced to choose between the control of non-custodial wallets and the convenience of centralized systems. MPC technology changes this. At ORCLOID, we build wallets that use Multi-Party Computation to split a virtual private key into shards that never come together. No single seed to lose, no single key to steal. It's the highest level of security available in the digital asset space today, built for institutional clarity and individual peace of mind.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Offerings</span>
                        <h2 className="section-title">Our <span className="accent-text">MPC Wallet</span> Services</h2>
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
                        <h2 className="section-title">Why Build an <span className="accent-text">MPC Solution</span> with Us?</h2>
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
                        <h2 className="section-title">Technology for <span className="accent-text">Institutional Protection</span></h2>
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
                        <h2 className="section-title">Consult <span className="accent-text">Institutional Tech</span></h2>
                        <p className="section-desc">Talk to our MPC experts to build your cutting-edge wallet solution.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
