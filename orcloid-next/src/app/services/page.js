import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import Link from 'next/link';

export const metadata = {
    title: 'All Services | AI, Blockchain & Fintech Development | ORCLOID',
    description: 'Explore the full range of ORCLOID\'s technology services — AI agent development, LLM, RAG, blockchain, crypto exchange, DeFi, crypto wallets, trading bots, and fintech solutions.',
    keywords: 'AI development services, blockchain development services, crypto exchange development, DeFi development, LLM development, fintech development company',
    alternates: {
        canonical: '/services',
    },
};

const serviceCategories = [
    {
        category: 'Artificial Intelligence',
        icon: '🤖',
        services: [
            { name: 'AI Agent Development', slug: 'ai-agent-development-company', desc: 'Autonomous AI agents that perceive, reason, and act to automate complex business workflows.' },
            { name: 'Generative AI Development', slug: 'generative-ai-development', desc: 'Build LLM-powered products — chatbots, content tools, AI copilots, and multimodal systems.' },
            { name: 'LLM Development', slug: 'llm-development', desc: 'Fine-tune, deploy, and integrate large language models into your existing infrastructure.' },
            { name: 'RAG Development', slug: 'rag-development', desc: 'Retrieval-Augmented Generation systems that ground AI responses in your real-time knowledge base.' },
        ],
    },
    {
        category: 'Blockchain Development',
        icon: '⛓️',
        services: [
            { name: 'Blockchain Development', slug: 'blockchain-development-company', desc: 'End-to-end enterprise blockchain solutions — from architecture design to mainnet launch.' },
            { name: 'Private Blockchain Development', slug: 'private-blockchain-development', desc: 'Permissioned networks with fine-grained access control for enterprise data security.' },
            { name: 'Public Blockchain Development', slug: 'public-blockchain-development', desc: 'Deploy smart contracts and dApps on Ethereum, Polygon, Solana, and other public chains.' },
            { name: 'Layer 1 Blockchain Development', slug: 'layer-1-blockchain-development', desc: 'Build your own sovereign blockchain with custom consensus, tokenomics, and virtual machine.' },
            { name: 'Layer 2 Blockchain Development', slug: 'layer-2-blockchain-development', desc: 'Scale Ethereum and other L1 chains with optimistic rollups, ZK rollups, and state channels.' },
        ],
    },
    {
        category: 'Crypto Exchange Development',
        icon: '💱',
        services: [
            { name: 'Cryptocurrency Exchange Development', slug: 'cryptocurrency-exchange-development-company', desc: 'Full-stack crypto exchange platforms with matching engine, order book, and trading UI.' },
            { name: 'Centralized Exchange Development', slug: 'centralized-exchange-development', desc: 'High-performance CEX platforms with custodial wallets, KYC/AML, and liquidity integration.' },
            { name: 'Decentralized Exchange Development', slug: 'decentralized-exchange-development', desc: 'Non-custodial DEX platforms with AMM pools, liquidity incentives, and on-chain settlement.' },
            { name: 'P2P Exchange Development', slug: 'p2p-exchange-development', desc: 'Peer-to-peer trading platforms with escrow, dispute resolution, and multiple payment methods.' },
            { name: 'OTC Exchange Development', slug: 'otc-exchange-development', desc: 'Over-the-counter trading desks for large block trades with RFQ and settlement workflows.' },
        ],
    },
    {
        category: 'DeFi Development',
        icon: '🏦',
        services: [
            { name: 'DeFi Development', slug: 'defi-development', desc: 'End-to-end DeFi protocol development — smart contracts, tokenomics, and frontend integration.' },
            { name: 'DEX Aggregator Development', slug: 'dex-aggregator-development', desc: 'Route orders across multiple DEXs to find the best price and minimise slippage.' },
            { name: 'DeFi Lending Platform Development', slug: 'defi-lending-platform-development', desc: 'Collateralised lending and borrowing protocols with liquidation engines and interest rate models.' },
            { name: 'DeFi Staking Development', slug: 'defi-staking-development', desc: 'Staking protocols with reward distribution, lock-up mechanisms, and validator management.' },
            { name: 'DeFi Yield Farming Development', slug: 'defi-yield-farming-development', desc: 'Yield optimisation vaults and liquidity mining programmes to maximise returns for LPs.' },
        ],
    },
    {
        category: 'Crypto Wallet Development',
        icon: '👛',
        services: [
            { name: 'Crypto Wallet Development', slug: 'crypto-wallet-development', desc: 'Secure, multi-chain cryptocurrency wallets — custodial, non-custodial, and hybrid architectures.' },
            { name: 'Centralized Wallet Development', slug: 'centralized-wallet-development', desc: 'Exchange-grade custodial wallets with HSM integration, hot/cold segregation, and compliance.' },
            { name: 'Multicurrency Wallet Development', slug: 'multicurrency-wallet-development', desc: 'Single wallet that manages assets across 50+ blockchains with unified balance and history.' },
            { name: 'DeFi Wallet Development', slug: 'defi-wallet-development', desc: 'Web3-native wallets with dApp browser, WalletConnect, and in-app swaps and staking.' },
            { name: 'MPC Wallet Development', slug: 'mpc-wallet-development', desc: 'Keyless wallets using multi-party computation to eliminate single points of key compromise.' },
        ],
    },
    {
        category: 'Crypto Trading Bots',
        icon: '🤖',
        services: [
            { name: 'Crypto Trading Bot Development', slug: 'crypto-trading-bot-development', desc: 'Automated trading systems with strategy backtesting, live execution, and risk management.' },
            { name: 'Crypto Arbitrage Bot Development', slug: 'crypto-arbitrage-bot-development', desc: 'Cross-exchange arbitrage bots that detect and exploit price discrepancies in real-time.' },
            { name: 'DCA Bot Development', slug: 'dca-bot-development', desc: 'Dollar-cost averaging bots with configurable schedules, portfolio tracking, and rebalancing.' },
            { name: 'Arbitrage Bot Development', slug: 'arbitrage-bot-development', desc: 'High-frequency arbitrage systems spanning CEXs, DEXs, and cross-chain opportunities.' },
        ],
    },
    {
        category: 'Fintech & Payments',
        icon: '💳',
        services: [
            { name: 'Crypto Payment Gateway Development', slug: 'crypto-payment-gateway-development', desc: 'Accept cryptocurrency payments — multi-chain, instant settlement, fiat off-ramp, merchant API.' },
        ],
    },
];

export default function ServicesIndex() {
    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero */}
            <section className="hero" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '150px 0 80px' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <div className="hero-badge reveal-up" style={{ margin: '0 auto 28px' }}>29 Services</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        Full-Stack Technology<br /><span className="accent-text">Development Services</span>
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto 0', maxWidth: '700px' }}>
                        From AI agent development and LLM deployment to crypto exchange platforms, DeFi protocols, and fintech products — we build the technology that powers the next generation of finance.
                    </p>
                </div>
            </section>

            {/* Service Categories */}
            {serviceCategories.map((cat) => (
                <section key={cat.category} style={{ padding: 'clamp(60px, 8vw, 100px) 0', backgroundColor: 'var(--bg-surface)' }}>
                    <div className="container">
                        <div className="reveal-up" style={{ marginBottom: '48px' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '12px' }}>
                                <span style={{ fontSize: '2rem' }}>{cat.icon}</span>
                                <h2 style={{ fontSize: 'clamp(1.6rem, 3vw, 2.2rem)', color: 'var(--white)', fontWeight: '700' }}>{cat.category}</h2>
                            </div>
                            <div style={{ width: '60px', height: '3px', background: 'var(--teal)', borderRadius: '2px' }} />
                        </div>
                        <div className="reveal-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))', gap: '20px' }}>
                            {cat.services.map((svc) => (
                                <Link
                                    key={svc.slug}
                                    href={`/services/${svc.slug}`}
                                    style={{ textDecoration: 'none', display: 'block' }}
                                >
                                    <div style={{
                                        padding: '28px', background: 'var(--bg-card)', borderRadius: '16px',
                                        border: '1px solid var(--glass-border)', height: '100%',
                                        transition: 'border-color 0.2s, transform 0.2s',
                                        cursor: 'pointer',
                                    }}
                                        onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--teal)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                                        onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.transform = 'translateY(0)'; }}
                                    >
                                        <h3 style={{ fontSize: '1.1rem', color: 'var(--white)', marginBottom: '10px', fontWeight: '600', lineHeight: '1.4' }}>{svc.name}</h3>
                                        <p style={{ color: 'var(--silver)', fontSize: '0.9rem', lineHeight: '1.7', margin: '0 0 16px' }}>{svc.desc}</p>
                                        <span style={{ color: 'var(--teal)', fontSize: '0.85rem', fontWeight: '600' }}>Learn more →</span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    </div>
                </section>
            ))}

            {/* CTA */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', backgroundColor: 'var(--bg-deep)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '700px', margin: '0 auto', textAlign: 'center', padding: 'clamp(40px, 5vw, 60px) clamp(24px, 4vw, 60px)', background: 'var(--bg-card)', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
                        <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)', color: 'var(--white)', marginBottom: '16px' }}>Not sure which service fits?</h2>
                        <p style={{ color: 'var(--silver)', lineHeight: '1.8', marginBottom: '32px', fontSize: '1.05rem' }}>
                            Tell us about your project and our team will recommend the right approach — no obligation, no sales pressure.
                        </p>
                        <Link href="/contact-us" className="btn-primary">Talk to Our Team</Link>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
