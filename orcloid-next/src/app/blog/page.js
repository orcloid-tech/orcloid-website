import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import Link from 'next/link';

export const metadata = {
    title: 'Blog | ORCLOID',
    description: 'Read the latest insights and news from ORCLOID about Blockchain Development, AI Solutions, Web3, and more.',
    keywords: 'Orcloid blog, blockchain blog, AI development insights, web3 news, tech articles',
};

export default function Blog() {
    const blogPosts = [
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
                        Explore the latest articles on Artificial Intelligence, Blockchain Development, Web3, and the future of enterprise technology.
                    </p>
                </div>
            </section>

            <section style={{ padding: '40px 0 100px' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px' }}>
                        {blogPosts.map((post, i) => (
                            <div key={post.id} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--teal)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{post.category}</span>
                                    <span style={{ fontSize: '0.85rem', color: 'var(--silver)' }}>{post.readTime}</span>
                                </div>
                                <h2 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--white)', lineHeight: '1.4' }}>{post.title}</h2>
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
