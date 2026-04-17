import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'Multicurrency Wallet Development Company | ORCLOID',
    description: 'ORCLOID offers specialized multicurrency wallet development services, building secure, unified digital asset storage solutions that support hundreds of cryptocurrencies and tokens across multiple blockchains.',
    keywords: 'multicurrency wallet development, multi-asset wallet, cross-chain wallet, universal crypto wallet',
    alternates: {
        canonical: '/services/multicurrency-wallet-development',
    },
};

export default function MulticurrencyWalletDevelopment() {
    const services = [
        {
            title: 'Universe Asset Support',
            desc: 'We develop wallets that can support hundreds of assets across dozens of blockchains, including Bitcoin, Ethereum, and many other leading networks and custom tokens.'
        },
        {
            title: 'Unified Portfolio Management',
            desc: 'Our wallets provide a clean, unified view of a user\'s entire asset portfolio, regardless of which blockchain they reside on, with real-time value updates in local fiat currency.'
        },
        {
            title: 'Integrated DEX Aggregation',
            desc: 'ORCLOID enables users to swap assets directly within their multicurrency wallet using integrated decentralized exchange (DEX) aggregators to ensure the best rates.'
        },
        {
            title: 'Cross-Chain Asset Tracking',
            desc: 'We implement advanced tracking systems that monitor a user\'s holdings and transaction history across multiple blockchains from a single, intuitive interface.'
        },
        {
            title: 'Multi-Seed Wallet Systems',
            desc: 'Our wallets can manage multiple seed phrases and account sets, allowing professional users to keep different portfolios separated while using a single application.'
        },
        {
            title: 'Hardware Wallet Connectivity',
            desc: 'We develop multicurrency wallets that can act as a secure interface for hardware devices, allowing users to manage diverse assets with the highest level of security.'
        },
        {
            title: 'Custom Token Integration',
            desc: 'Easily add and manage any custom ERC-20, BEP-20, or other standard tokens to your wallet by simply entering their contract address.'
        },
        {
            title: 'Smart Transaction Routing',
            desc: 'Our multicurrency wallets can automatically detect the correct network and optimize transaction routing to ensure the best performance and lowest possible fees.'
        }
    ];

    const coreFeatures = [
        { title: '1. Single Entry Point', desc: 'No more switching between dozens of different wallet apps. Manage your entire digital wealth through one secure and unified entry point.' },
        { title: '2. Real-Time Price Analytics', desc: 'Get live price charts, market updates, and portfolio performance analytics directly inside your wallet application.' },
        { title: '3. QR Based Transfers', desc: 'Send and receive any asset quickly with universal QR code support that automatically detects the correct currency and network.' },
        { title: '4. Robust Backup & Recovery', desc: 'A unified backup system allows you to recover all your multi-chain accounts with a single secure seed phrase.' },
        { title: '5. Instant Notifications', desc: 'Stay informed with real-time push notifications for all incoming and outgoing transactions across every blockchain you support.' },
        { title: '6. Optimized Performance', desc: 'Our multicurrency engine is built for speed, quickly synchronizing with multiple blockchain networks without draining your device\'s resources.' },
        { title: '7. Multi-Lingual Support', desc: 'Reach a global audience with wallet interfaces that are available in multiple languages and support localized currency displays.' },
        { title: '8. Enhanced Privacy Controls', desc: 'Features like address rotation and privacy-focused network connections help protect your financial identity across different blockchains.' }
    ];

    const techStack = [
        { title: 'Mobile & Web', items: ['React Native', 'Flutter', 'Next.js', 'TypeScript'] },
        { title: 'Blockchain Clients', items: ['Web3.js', 'Ethers.js', 'BitcoinJS', 'Solana Web3.js'] },
        { title: 'API Integrations', items: ['CoinGecko', 'Coinmarketcap', 'Infura', 'Alchemy'] },
        { title: 'Data Management', items: ['Redux', 'MobX', 'SQLite', 'Realm'] },
        { title: 'Security Tech', items: ['HMAC', 'PBKDF2', 'BIP-39', 'BIP-44'] }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">All Assets, One Wallet</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        <span className="accent-text">Multicurrency Wallet Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        The ultimate solution for managing a diverse crypto portfolio. We develop secure multicurrency wallets that support a vast range of blockchains and tokens, providing your users with a unified, clean, and powerful interface for all their digital assets.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult Wallet Specialist
                        </Link>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Universal Convenience</span>
                        <h2 className="section-title">Simplify <span className="accent-text">Digital Wealth Management</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Managing dozens of different wallets for different blockchains is a major friction point for users and businesses alike. At ORCLOID, we solve this by building high-performance multicurrency wallets that unify every asset under a single, highly secure interface. Whether your users are holding Bitcoin, Ethereum, Solana, or any custom token, our multicurrency solution provides the perfect balance of ease of use and total control.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Offerings</span>
                        <h2 className="section-title">Our <span className="accent-text">Multicurrency</span> Services</h2>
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
                        <h2 className="section-title">Why Build a <span className="accent-text">Universal Wallet</span> with Us?</h2>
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
                        <h2 className="section-title">Technology for <span className="accent-text">Multi-Chain Wallets</span></h2>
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
                        <h2 className="section-title">Get An <span className="accent-text">Expert Consult</span></h2>
                        <p className="section-desc">Talk to our multicurrency experts to build your universal solution.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
