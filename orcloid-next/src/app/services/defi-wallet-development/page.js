import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'DeFi Wallet Development Company | ORCLOID',
    description: 'ORCLOID specializes in non-custodial DeFi wallet development, building secure gateways for decentralized finance with features like dApp browsing, multi-asset staking, and trustless token swapping.',
    keywords: 'defi wallet development, non-custodial wallet, web3 wallet development, decentralized finance wallet',
    alternates: {
        canonical: '/services/defi-wallet-development',
    },
};

export default function DeFiWalletDevelopment() {
    const services = [
        {
            title: 'Non-Custodial Wallet Architecture',
            desc: 'We design the core architecture for DeFi wallets that give users total control over their private keys and assets, ensuring you are the only one holding the keys to your wealth.'
        },
        {
            title: 'Integrated dApp Browser',
            desc: 'Our wallets include built-in Web3 browsers that allow users to seamlessly interact with decentralized applications, NFT marketplaces, and DeFi protocols directly within the wallet.'
        },
        {
            title: 'Staking & Yield Farming Interface',
            desc: 'ORCLOID develops user-friendly interfaces for on-chain staking and yield farming, enabling users to earn rewards on their holdings without needing an intermediary.'
        },
        {
            title: 'Cross-Chain DeFi Swaps',
            desc: 'We integrate decentralized exchange (DEX) protocols that allow users to swap tokens across different blockchains securely and trustlessly within the wallet application.'
        },
        {
            title: 'NFT Asset Management & Gallery',
            desc: 'Our DeFi wallets provide an elegant gallery for managing and viewing NFTs across multiple networks, with easy options for sending and listing assets on marketplaces.'
        },
        {
            title: 'WalletConnect Integration',
            desc: 'We implement WalletConnect and other core protocols that allow users to securely connect their DeFi wallet to external dApps and websites using a QR code.'
        },
        {
            title: 'Peer-to-Peer Social Payments',
            desc: 'We build features that allow users to send assets directly to each other using ENS names or custom social handles, making DeFi transactions more human-friendly.'
        },
        {
            title: 'Advanced Gas Management',
            desc: 'Our DeFi wallets provide smart gas estimation and management tools, helping users save money on on-chain transactions and avoid failed operations.'
        }
    ];

    const coreFeatures = [
        { title: '1. Total Private Key Control', desc: 'In a DeFi wallet, the user is the only one who holds the keys. No third-party, including us, can EVER access or freeze your assets.' },
        { title: '2. Complete User Privacy', desc: 'DeFi wallets are permissionless and private. No personal information is required to open or use a wallet, keeping your financial life entirely anonymous.' },
        { title: '3. Trustless Transactions', desc: 'All interactions are governed by smart contracts on the blockchain, eliminating the need for trust between parties or an central intermediary.' },
        { title: '4. Borderless Financial Freedom', desc: 'DeFi wallets give anyone, anywhere in the world, access to the same high-performing financial services and opportunities.' },
        { title: '5. Integrated Token Discovery', desc: 'Find and track the hottest new DeFi tokens and yield opportunities directly within your wallet application with real-time analytics.' },
        { title: '6. Highly Secure Recovery', desc: 'We implement standardized BIP-39 seed phrase backups that ensure you can always recover your assets in any compatible wallet software.' },
        { title: '7. Multi-Network Flexibility', desc: 'Our DeFi wallets support dozens of EVM and non-EVM networks, allowing you to move seamlessly between the best opportunities in crypto.' },
        { title: '8. Real-Time dApp Security Alerts', desc: 'Built-in security tools flag suspicious dApps or malicious smart contracts before you interact with them, protecting your assets from scams.' }
    ];

    const techStack = [
        { title: 'Web3 Technologies', items: ['Ethers.js', 'Web3.js', 'WalletConnect', 'The Graph'] },
        { title: 'Mobile & Web Frameworks', items: ['React Native', 'Flutter', 'Next.js', 'Tailwind CSS'] },
        { title: 'DeFi Protocols Integration', items: ['Uniswap', 'Aave', 'Compound', 'Lido', 'Curve'] },
        { title: 'Security Tech', items: ['BIP-39', 'HMAC', 'Native Cryptography SDKs'] },
        { title: 'Data & Analytics', items: ['Alchemy', 'Infura', 'Dune Analytics APIs'] }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Non-Custodial Power</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        <span className="accent-text">DeFi Wallet Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Be your own bank. We build high-performance, non-custodial DeFi wallets that act as your secure gateway to the world of decentralized finance, giving you total control, total privacy, and total financial freedom.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Start DeFi Project
                        </Link>
                    </div>
                </div>
            </section>

            {/* Content Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Web3 Gateway</span>
                        <h2 className="section-title">The Future of <span className="accent-text">Permissionless Finance</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            DeFi wallets are more than just storage; they are the interaction layer for the entire Web3 ecosystem. At ORCLOID, we specialize in building non-custodial gateways that allow users to lend, borrow, swap, and earn yield directly from their own pocket. With a focus on total user control and absolute security, our DeFi wallet solutions provide the bridge to a truly open and decentralized financial future.
                        </p>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Offerings</span>
                        <h2 className="section-title">Our <span className="accent-text">DeFi Wallet</span> Services</h2>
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
                        <span className="section-tag">Advantages</span>
                        <h2 className="section-title">Why Build a <span className="accent-text">DeFi Wallet</span> with Us?</h2>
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
                        <h2 className="section-title">Technology for <span className="accent-text">Web3 Wallets</span></h2>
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
                        <h2 className="section-title">Consult for <span className="accent-text">Web3 Launch</span></h2>
                        <p className="section-desc">Consult with our DeFi experts to build your permissionless gateway.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
