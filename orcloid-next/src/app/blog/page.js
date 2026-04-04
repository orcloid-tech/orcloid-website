import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import Link from 'next/link';

export const metadata = {
    title: 'Blog | AI, Blockchain & DeFi Insights | ORCLOID',
    description: 'Read the latest insights from ORCLOID on AI development, blockchain technology, DeFi protocols, crypto exchanges, and fintech innovation.',
    keywords: 'orcloid blog, blockchain blog, AI development insights, defi articles, crypto exchange guide, web3 news, fintech articles',
    alternates: {
        canonical: '/blog',
    },
};

export default function Blog() {
    const blogPosts = [
        {
            id: 'rag-vs-fine-tuning',
            title: 'RAG vs Fine-Tuning: Choosing the Right AI Architecture for Your Business',
            date: 'April 2, 2026',
            category: 'Artificial Intelligence',
            excerpt: 'Retrieval-Augmented Generation and fine-tuning are both powerful techniques for customising large language models. Understanding which approach fits your use case can save significant time and cost...',
            readTime: '6 min read',
        },
        {
            id: 'generative-ai-product-development',
            title: 'How Generative AI is Accelerating Product Development',
            date: 'March 28, 2026',
            category: 'Artificial Intelligence',
            excerpt: 'From writing code to generating design assets and test cases, generative AI is compressing product development timelines across industries. Here is how forward-thinking teams are using it...',
            readTime: '5 min read',
        },
        {
            id: 'neo-bank-vs-traditional-bank',
            title: 'Neo Banks vs Traditional Banks: The Technology Gap Explained',
            date: 'March 22, 2026',
            category: 'Fintech',
            excerpt: 'Neo banks are not just traditional banks with a better app. They are built on fundamentally different technology stacks that enable faster innovation, lower costs, and superior user experiences...',
            readTime: '7 min read',
        },
        {
            id: 'blockchain-supply-chain',
            title: 'Blockchain in Supply Chain: Practical Use Cases and Implementation',
            date: 'March 15, 2026',
            category: 'Blockchain',
            excerpt: 'Supply chain transparency is one of the most compelling enterprise blockchain use cases. We break down how distributed ledger technology is solving provenance, fraud, and coordination problems...',
            readTime: '8 min read',
        },
        {
            id: 'llm-enterprise-applications',
            title: 'Large Language Models in the Enterprise: Real-World Applications',
            date: 'March 8, 2026',
            category: 'Artificial Intelligence',
            excerpt: 'Beyond chatbots, enterprise LLM deployments are transforming contract analysis, customer support, code generation, and internal knowledge management. Here are the use cases delivering real ROI...',
            readTime: '6 min read',
        },
        {
            id: 'web3-wallet-types-comparison',
            title: 'Custodial vs Non-Custodial Wallets: What Businesses Need to Know',
            date: 'March 1, 2026',
            category: 'Crypto',
            excerpt: 'Choosing the right wallet architecture is one of the most consequential decisions for any crypto product. This guide breaks down the trade-offs between custodial, non-custodial, and MPC wallets...',
            readTime: '5 min read',
        },
        {
            id: 'algo-trading-strategies-crypto',
            title: 'Algorithmic Trading Strategies for Cryptocurrency Markets',
            date: 'February 22, 2026',
            category: 'Trading',
            excerpt: 'Crypto markets operate 24/7 across hundreds of venues with extreme volatility — ideal conditions for systematic trading. We explore the strategies that work and the infrastructure needed to run them...',
            readTime: '7 min read',
        },
        {
            id: 'smart-contract-security-best-practices',
            title: 'Smart Contract Security: Best Practices for DeFi Protocols',
            date: 'February 18, 2026',
            category: 'Blockchain',
            excerpt: 'DeFi protocols have lost billions to smart contract vulnerabilities. This guide covers the security patterns, audit processes, and development practices that protect user funds from common attack vectors...',
            readTime: '9 min read',
        },
        {
            id: 'crypto-exchange-development-guide',
            title: 'How to Build a Crypto Exchange: A Complete Technical Guide',
            date: 'February 14, 2026',
            category: 'Crypto',
            excerpt: 'Building a cryptocurrency exchange involves far more than a trading UI. This guide covers the matching engine, wallet infrastructure, liquidity management, compliance, and security components you need...',
            readTime: '10 min read',
        },
        {
            id: 'defi-explained-for-businesses',
            title: 'DeFi Explained: How Decentralised Finance is Changing Business Finance',
            date: 'February 10, 2026',
            category: 'DeFi',
            excerpt: 'Decentralised finance protocols are recreating banking, lending, and trading without intermediaries. For businesses, DeFi represents both a technology opportunity and a competitive threat worth understanding...',
            readTime: '6 min read',
        },
        {
            id: 'the-future-of-ai-development',
            title: 'The Future of AI Development: Automating the Enterprise',
            date: 'February 24, 2026',
            category: 'Artificial Intelligence',
            excerpt: 'Artificial Intelligence is no longer just a buzzword; it is a fundamental driver of business efficiency. Discover how custom AI solutions are reshaping workflows...',
            readTime: '4 min read',
        },
        {
            id: 'why-businesses-need-custom-blockchain',
            title: 'Why Businesses Need Custom Blockchain Solutions',
            date: 'February 18, 2026',
            category: 'Blockchain',
            excerpt: 'Public blockchains offer decentralization, but for enterprises, custom consortium and private blockchains provide the perfect balance of security, efficiency, and compliance...',
            readTime: '6 min read',
        }
    ];

    const categories = ['All', 'Artificial Intelligence', 'Blockchain', 'DeFi', 'Crypto', 'Fintech', 'Trading'];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            <section className="hero" style={{ minHeight: '60vh', paddingBottom: '40px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up" style={{ margin: '0 auto 28px' }}>Insights & News</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '800px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        The ORCLOID <span className="accent-text">Blog</span>
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '600px' }}>
                        Explore the latest articles on Artificial Intelligence, Blockchain Development, DeFi, Crypto Exchange, and the future of fintech.
                    </p>
                </div>
            </section>

            <section style={{ padding: '40px 0 clamp(60px, 8vw, 100px)' }}>
                <div className="container">
                    {/* Category tags */}
                    <div className="reveal-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '50px', justifyContent: 'center' }}>
                        {categories.map((cat) => (
                            <span key={cat} style={{ padding: '6px 18px', borderRadius: '50px', border: '1px solid var(--glass-border)', color: 'var(--silver)', fontSize: '0.85rem', fontWeight: 600, background: 'var(--glass-bg)', cursor: 'default' }}>
                                {cat}
                            </span>
                        ))}
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
                        {blogPosts.map((post) => (
                            <div key={post.id} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--teal)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{post.category}</span>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--silver)' }}>{post.readTime}</span>
                                </div>
                                <h2 style={{ fontSize: '1.4rem', marginBottom: '16px', color: 'var(--white)', lineHeight: '1.4' }}>{post.title}</h2>
                                <p style={{ color: 'var(--silver)', fontSize: '1rem', lineHeight: '1.6', marginBottom: '30px', flexGrow: 1 }}>{post.excerpt}</p>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto' }}>
                                    <span style={{ fontSize: '0.9rem', color: 'var(--silver)' }}>{post.date}</span>
                                    <Link href={`/blog/${post.id}`} style={{ color: 'var(--white)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px' }}>
                                        Read Post <span style={{ color: 'var(--teal)' }}>→</span>
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
