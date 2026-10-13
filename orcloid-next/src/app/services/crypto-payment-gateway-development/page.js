import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'Crypto Payment Gateway Development Company | Secure Crypto Payments | ORCLOID',
    description: 'ORCLOID specializes in crypto payment gateway development, providing secure, merchant-ready solutions for global businesses to accept digital assets with instant conversion and robust APIs.',
    keywords: 'crypto payment gateway development, crypto payment gateway development company, bitcoin payment gateway, merchant crypto solutions',
    alternates: {
        canonical: '/services/crypto-payment-gateway-development',
    },
};

export default function CryptoPaymentGatewayDevelopment() {
    const paymentServices = [
        {
            title: 'Merchant API & SDK Development',
            desc: 'We develop robust payment APIs and SDKs that allow merchants to easily integrate crypto payments into their existing websites, mobile apps, and POS systems with just a few lines of code.'
        },
        {
            title: 'Multi-Currency Settlement',
            desc: 'Our gateways support dozens of cryptocurrencies and tokens, allowing customers to pay in their preferred asset while providing merchants with unified settlement options in crypto or fiat.'
        },
        {
            title: 'Instant Fiat Conversion',
            desc: 'We implement real-time conversion engines that protect merchants from crypto volatility by instantly converting digital payments into stablecoins or traditional fiat currency at the moment of transaction.'
        },
        {
            title: 'Automated Billing & Invoicing',
            desc: 'ORCLOID builds automated invoicing systems that generate crypto-ready bills, track payment status in real-time, and send automated notifications to both merchants and customers upon successful settlement.'
        },
        {
            title: 'QR Code & NFC Payments',
            desc: 'We develop intuitive mobile-first payment solutions that allow users to scan QR codes or use NFC technology for fast, secure, and touchless crypto transactions at retail locations.'
        },
        {
            title: 'Recurring Payment Solutions',
            desc: 'Scale your subscription business with automated recurring crypto payments. We build secure smart contracts that manage periodic billing cycles and customer authorizations for digital asset subscriptions.'
        },
        {
            title: 'Custom Merchant Dashboards',
            desc: 'We create powerful web-based dashboards for merchants to track their sales, manage refunds, export financial reports, and monitor their global crypto transaction volume in real-time.'
        },
        {
            title: 'Wallet-to-Wallet Integrations',
            desc: 'Our gateways facilitate direct wallet-to-wallet transfers, eliminating unnecessary intermediaries and reducing transaction costs for both the business and the end consumer.'
        }
    ];

    const merchantAdminFeatures = [
        'Real-time transaction & sales dashboard', 'Multi-user staff account management', 'Refund & dispute resolution console', 'Financial report & tax export tools', 'Custom minimum settlement thresholds', 'API key & secret management hub', 'Merchant verification (KYC/KYB) status', 'Web-hook & notification configuration', 'Settlement bank/wallet management', 'Currency & fee calculation settings', 'POS device & terminal management', 'Fraud & risk monitoring console'
    ];

    const gatewayLogicFeatures = [
        'High-speed crypto-to-fiat conversion', 'Automated blockchain confirmation monitoring', 'Real-time exchange rate aggregator', 'Multi-chain wallet generation logic', 'Atomic on-chain transaction settlement', 'Database for ledger & accounting history', 'Rate-limiting & anti-spam protection', 'Smart gas & fee optimization modules', 'Encrypted secure key & wallet storage', 'Cross-browser & cross-device compatibility', 'Performance monitoring & uptime alerts'
    ];

    const securityFeatures = [
        'End-to-end payment encryption (SSL/TLS)', 'Advanced DDoS protection for gateways', 'Cold storage for large merchant funds', 'PCI-DSS style security standards', 'Two-factor authentication (2FA) for admins', 'Regular smart contract & API audits', 'IP whitelisting for merchant endpoints', 'Real-time anomaly & fraud detection', 'Hardware security module (HSM) integration', 'Encrypted data backup & recovery', 'Advanced session & cookie protection'
    ];

    const faqData = [
        { q: '1. What is crypto payment gateway development?', a: 'Crypto payment gateway development is the process of building a technical bridge that allows businesses to accept cryptocurrencies as payment for goods and services. A professional gateway handles the complexities of blockchain transactions, exchange rates, and merchant settlements, making it easy for any business to adopt digital assets.' },
        { q: '2. Is it safe for merchants to accept crypto given the volatility?', a: 'Yes. Our specialized gateways feature "Instant Conversion" logic that converts the crypto payment into a stable asset or fiat currency the moment the transaction is confirmed. This protects the merchant from market fluctuations while still allowing them to serve a global crypto-native audience.' },
        { q: '3. What currencies does your gateway support?', a: 'Our gateways are multi-chain and can support almost any digital asset, including Bitcoin (BTC), Ethereum (ETH), Tether (USDT), stablecoins (USDC/DAI), and custom tokens (ERC-20/BEP-20). We can also integrate with Lightning Network for near-instant Bitcoin payments.' },
        { q: '4. Do you provide white-label solutions?', a: 'Yes, we specialize in building white-label crypto payment gateways that you can brand as your own. This allows payment providers and financial institutions to launch their own branded merchant processing service without the high cost of foundational R&D.' },
        { q: '5. How much are the transaction fees for these gateways?', a: 'One of the biggest advantages of crypto gateways is the lower cost compared to traditional credit card networks. Our gateways typically enable transaction fees as low as 0.5% to 1%, significantly improving merchant profit margins.' }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Crypto Payment Gateway Development</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        Top <span className="accent-text">Crypto Payment Gateway</span> Development Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Accept the future of payments today. Our professional crypto payment gateway development services help you launch secure, millisecond-fast processing solutions designed for global scale, zero volatility risk, and a seamless merchant experience.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult Payment Experts
                        </Link>
                    </div>
                    
                    <div className="hero-stats reveal-up" style={{ justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap', display: 'flex', gap: '40px' }}>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>50+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Fintech Developers</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>200+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Payment Systems Built</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>0.01s</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Confirmation Speed</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>15+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Fiat Currencies Supported</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* High End Development */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Payment Solution Mastery</span>
                        <h2 className="section-title">High End <span className="accent-text">Crypto Payment Gateway Development</span> by ORCLOID Expert</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Is your business ready for the global crypto economy? Our crypto payment gateway development services help merchants and platforms scale their reach by accepting digital assets securely and instantly. Whether you need a simple QR code POS for a retail store or a high-volume API for an e-commerce empire, our team of fintech engineers helps you design, build, and launch your payment network within 8–12 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '20px auto 0' }}>
                            ORCLOID develops payment platforms with robust conversion engines, automated blockchain monitoring, and secure on-chain settlements. We ensure that your gateway is not just fast, but also truly compatible with existing accounting tools and banking infrastructure. Our approach focuses on protocol-level security, low-latency execution, and providing a seamless dashboard for merchants and businesses to manage their crypto assets with total peace of mind.
                        </p>
                    </div>
                    <div className="reveal-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginTop: '40px' }}>
                        {['Stablecoin Settlements', 'Instant Fiat Exchange', 'Global Merchant APIs', 'Multi-Signature Security'].map((item, i) => (
                            <div key={i} style={{ padding: '12px 24px', background: 'var(--teal-dim)', color: 'var(--teal)', borderRadius: '50px', border: '1px solid var(--glass-border)', fontSize: '0.95rem', fontWeight: '500' }}>
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Included Services */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Gateway Services</span>
                        <h2 className="section-title">Fully Packed <span className="accent-text">Crypto Payment</span> Development Solutions</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Every business has a unique payment need. We provide a full range of development services to ensure your business accepts crypto with the same ease as traditional credit cards.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {paymentServices.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px', color: 'var(--white)' }}>{svc.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6' }}>{svc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Technical Prowess</span>
                        <h2 className="section-title">Payment Gateway – <span className="accent-text">Key Features</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            A production-grade gateway needs powerful merchant administration, high-performance logic software, and unshakeable security connections. Our development solutions feature the core technical layers necessary to run a secure payment ecosystem.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--teal-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Merchant Admin</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {merchantAdminFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)', transitionDelay: '100ms' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--blue-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Logic & Processing</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {gatewayLogicFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12"/></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)', transitionDelay: '200ms' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(234, 179, 8, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Security & Safety</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {securityFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12"/></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Infrastructure Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Payment Foundation</span>
                        <h2 className="section-title">Robust <span className="accent-text">Payment Gateway</span> Infrastructure</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We build end-to-end payment infrastructure for organizations planning to accept crypto without limits. Our foundation is built for zero-downtime and unshakeable financial integrity.
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Instant Conversion Engines</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>protect your profit from market swings with millisecond-fast exchange logic that locks in the fiat value of every customer payment instantly.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Real-time price feed integration from top liquidity pools</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Automated stablecoin (USDT/USDC/DAI) conversion logic</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Slippage protection and spread management hub</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Scalable exchange API bridging for high volume</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Native liquidity pool management for deep settlements</span></li>
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Multi-Chain Transaction Hub</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>Our infrastructure handles the complexity of dozens of blockchains, providing a single, unified settlement layer for all your digital asset volume.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Automated wallet generation for BTC, ETH, and more</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Real-time on-chain confirmation monitoring nodes</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Smart gas fee estimation for low-cost merchant payouts</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Multi-sig vault integration for large fund movements</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Hierarchical Deterministic (HD) wallet architecture</span></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Value Proposition</span>
                        <h2 className="section-title">Benefits of Our <span className="accent-text">Crypto Payment</span> Engineering</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Bringing digital payments to your business with ORCLOID provides the best of both worlds: the global reach of crypto and the financial stability of traditional tools.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {[
                            { title: 'Global Instant Settlement', desc: 'Accept payments from anyone, anywhere in the world, in seconds. No more 3-5 day waiting periods for international bank transfers or credit card settlements.' },
                            { title: 'Zero Chargeback Risk', desc: 'Blockchain transactions are irreversible. This eliminates the risk of friendly fraud and chargebacks that cost traditional merchants billions every year.' },
                            { title: 'Drastically Lower Fees', desc: 'Cut payment processing costs by up to 80%. Our crypto gateways bypass the expensive networks of credit card companies and legacy banks.' },
                            { title: 'Automatic Volatility Hedge', desc: 'Protect your bottom line. Our instant conversion logic ensures you receive exactly the fiat value you invoiced, regardless of crypto price movements.' },
                            { title: 'Regulatory Compliance Ready', desc: 'Our gateways are built with global standards in mind, featuring native KYC/AML integration tools to ensure your business stays compliant.' },
                            { title: 'Permissionless Expansion', desc: 'Open your business to the unbanked and the crypto-native population without needing approval from traditional financial gatekeepers.' },
                            { title: 'Production-Ready Reliability', desc: 'Our payment engineers have built systems for global exchanges and fintech apps. We ensure your gateway is secure, stable, and ready for high-volume commerce.' }
                        ].map((item, i) => (
                            <div key={i} className="service-card reveal-up">
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px' }}>{item.title}</h3>
                                <p style={{ color: 'var(--silver)' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* White Label */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Rapid Market Entry</span>
                        <h2 className="section-title">White Label <span className="accent-text">Payment Gateway Solutions</span> for Quick Launch</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Building a global payment processing network from scratch involves extreme technical and security hurdles. Our white-label payment frameworks provide a field-tested technical shortcut for fintechs and institutions that want to go live in as little as 10-14 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            At ORCLOID, we use modular payment stacks that provide a robust, compliance-first foundation. These frameworks include the core conversion engines, blockchain monitoring, and merchant dash systems out of the box, allowing us to focus on customizing your branding and specific settlement workflows.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '30px' }}>
                            Our starter payment solutions are fully customizable—you can choose your own asset support list, fee models, and banking integration points. This approach allows you to launch your own branded payment processor faster while maintaining full technical control over your network’s mission. If you are looking for a reliable way to scale into digital payments without a multi-year R&D cycle, our white-label solutions deliver the technology needed for a professional launch.
                        </p>
                        <Link href="#contact-us" className="btn-primary">
                            Request Gateway Demo
                        </Link>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 className="section-title">Frequently Asked <span className="accent-text">Questions</span></h2>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {faqData.map((faq, i) => (
                            <div key={i} className="reveal-up" style={{ background: 'rgba(255, 255, 255,0.02)', padding: '24px', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.15rem', color: 'var(--white)', marginBottom: '12px' }}>{faq.q}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: 0 }}>{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section id="contact-us" style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 className="section-title">Let's <span className="accent-text">Scale Payments</span></h2>
                        <p className="section-desc">Reach out to our payment gateway experts today.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
