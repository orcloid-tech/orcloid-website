import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'Crypto Wallet Development Company | ORCLOID',
    description: 'ORCLOID is a top-tier crypto wallet development company, building secure, scalable, and user-friendly digital wallets for startups and enterprises.',
    keywords: 'crypto wallet development, crypto wallet development company, secure digital wallet, blockchain wallet',
    alternates: {
        canonical: '/services/crypto-wallet-development',
    },
};

export default function CryptoWalletDevelopment() {
    const services = [
        {
            title: 'Mobile Wallet Development',
            desc: 'We create high-performance mobile wallets for iOS and Android, focusing on intuitive UX and robust security to manage digital assets on the go.'
        },
        {
            title: 'Web Wallet Development',
            desc: 'Our developers build secure browser-based wallets that offer a seamless experience across all devices, integrated with Web3 for easy dApp interactions.'
        },
        {
            title: 'Desktop Wallet Solutions',
            desc: 'We develop feature-rich desktop wallets that provide enhanced control, offline storage capabilities, and advanced security settings for professional users.'
        },
        {
            title: 'Hardware Wallet Integration',
            desc: 'ORCLOID helps integrate digital assets and software with hardware wallet protocols, offering the highest level of security through cold storage.'
        },
        {
            title: 'Multi-Signature Wallets',
            desc: 'We design multi-sig wallets that require multiple approvals for transactions, providing an extra layer of security for institutional and corporate funds.'
        },
        {
            title: 'White Label Wallet Software',
            desc: 'Our white-label solutions allow you to launch your own branded crypto wallet quickly, with pre-built security and feature sets that are ready to deploy.'
        },
        {
            title: 'Wallet API & SDK Development',
            desc: 'We develop custom wallet APIs and SDKs to help businesses easily integrate wallet functionality into their existing apps and services.'
        },
        {
            title: 'Biometric & 2FA Integration',
            desc: 'We implement advanced authentication methods like fingerprint, facial recognition, and two-factor authentication to protect user funds from unauthorized access.'
        }
    ];

    const coreFeatures = [
        { title: '1. Unmatched Security', desc: 'Every wallet we build is focused on protecting user assets through advanced encryption, secure key storage, and regular security audits.' },
        { title: '2. Multi-Asset Support', desc: 'Our wallets are designed to support a wide range of digital currencies and tokens, providing a unified storage solution for diverse portfolios.' },
        { title: '3. Real-Time Tracking', desc: 'Users can monitor their asset values and transaction history in real time with integrated price feeds and live network updates.' },
        { title: '4. High-Speed Transactions', desc: 'We optimize the wallet architecture for fast transaction processing and low latency across multiple blockchain networks.' },
        { title: '5. Easy Recovery Options', desc: 'Our wallets include secure and simple backup and recovery tools to ensure users never lose access to their digital wealth.' },
        { title: '6. User-Centric Design', desc: 'We prioritize a clean and simple interface that makes digital asset management easy for both beginners and experienced traders.' },
        { title: '7. QR Code Integration', desc: 'Simplify transfers with built-in QR code scanning and generation for sending and receiving assets with just a tap.' },
        { title: '8. Push Notifications', desc: 'Keep users informed about every transaction and account activity with instant, customizable push notifications.' }
    ];

    const techStack = [
        { title: 'Mobile Frameworks', items: ['Flutter', 'React Native', 'Swift', 'Kotlin'] },
        { title: 'Web Technologies', items: ['React.js', 'Next.js', 'TypeScript', 'Web3.js', 'Ethers.js'] },
        { title: 'Backend & APIs', items: ['Node.js', 'Python', 'Go', 'Firebase', 'Redis'] },
        { title: 'Blockchain Tech', items: ['Solidity', 'Bitcoin Core', 'EVM', 'Rust'] },
        { title: 'Security & Auth', items: ['Biometrics', 'HMAC', 'AES-256', 'JWT'] }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Secure Asset Storage</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        <span className="accent-text">Crypto Wallet Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Build a safe and secure home for your digital assets. We specialize in developing high-performance crypto wallets that combine military-grade security with a simple, intuitive user experience to help you manage your digital wealth with confidence.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Get Custom Wallet
                        </Link>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">High Fidelity</span>
                        <h2 className="section-title">The Foundation of <span className="accent-text">Digital Finance</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            In the world of cryptocurrency, security is everything. At ORCLOID, we build wallets that act as the backbone of your digital financial journey. Whether you're a startup looking to launch a consumer wallet or an enterprise needing a secure institutional custody solution, our team delivers products that are built to withstand threats while remaining incredibly easy to use for everyone.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Offerings</span>
                        <h2 className="section-title">Our <span className="accent-text">Crypto Wallet</span> Services</h2>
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
                        <h2 className="section-title">Why Trust ORCLOID for <span className="accent-text">Wallet Development?</span></h2>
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
                        <h2 className="section-title">Technology for <span className="accent-text">Secure Wallets</span></h2>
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
                        <h2 className="section-title">Let's <span className="accent-text">Connect</span></h2>
                        <p className="section-desc">Consult with our wallet experts today.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
