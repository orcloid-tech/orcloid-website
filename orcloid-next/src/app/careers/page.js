import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import CVForm from '@/components/CVForm';

export const metadata = {
    title: 'Careers | ORCLOID',
    description: 'Explore career opportunities at ORCLOID. Join our team of blockchain and AI experts.',
    keywords: 'careers, jobs, hiring, ORCLOID careers',
    alternates: {
        canonical: '/careers',
    },
};

export default function Careers() {
    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero */}
            <section className="hero" style={{ minHeight: '70vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up" style={{ margin: '0 auto 28px' }}>Join the Team</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '800px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        Careers at <span className="accent-text">ORCLOID</span>
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto 0', maxWidth: '640px' }}>
                        We are building the future of fintech and AI. If you are passionate about blockchain, artificial intelligence, and creating real-world impact, we want to hear from you.
                    </p>
                </div>
            </section>

            {/* Values */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', backgroundColor: 'var(--bg-surface)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2 className="section-title">Why Work at <span className="accent-text">ORCLOID</span></h2>
                        <p className="section-desc">A team of builders, thinkers, and problem-solvers working on meaningful technology.</p>
                    </div>
                    <div className="reveal-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(280px, 100%), 1fr))', gap: '24px' }}>
                        {[
                            { icon: '🚀', title: 'High-Impact Work', desc: 'Every project ships to real clients. No busy work, no unnecessary meetings — just meaningful engineering and product development.' },
                            { icon: '🧠', title: 'Cutting-Edge Stack', desc: 'We work with the latest in AI (LLMs, RAG, agents), blockchain (EVM, Solana, custom L1), and modern web infrastructure.' },
                            { icon: '🌍', title: 'Remote-First', desc: 'Work from anywhere. We believe in async-first communication and trust our team to deliver results on their own schedule.' },
                            { icon: '📈', title: 'Grow Fast', desc: 'Small team means large ownership. You will shape products, lead decisions, and grow your skills faster than at a large company.' },
                            { icon: '🤝', title: 'Collaborative Culture', desc: 'We share knowledge, review each other\'s work constructively, and celebrate wins together — no silos, no politics.' },
                            { icon: '💡', title: 'Ownership & Equity', desc: 'Long-term contributors have the opportunity to earn equity in the products they help build.' },
                        ].map((v) => (
                            <div key={v.title} className="glass-card" style={{ padding: '32px', borderRadius: '16px', border: '1px solid var(--glass-border)', background: 'var(--bg-card)' }}>
                                <div style={{ fontSize: '2rem', marginBottom: '16px' }}>{v.icon}</div>
                                <h3 style={{ fontSize: '1.1rem', color: 'var(--white)', marginBottom: '10px', fontWeight: '600' }}>{v.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.7', fontSize: '0.95rem' }}>{v.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Open Roles Notice */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', backgroundColor: 'var(--bg-deep)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 className="section-title">Open <span className="accent-text">Positions</span></h2>
                    </div>
                    <div className="reveal-up" style={{ maxWidth: '700px', margin: '0 auto', padding: '40px', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--glass-border)', textAlign: 'center' }}>
                        <div style={{ fontSize: '2.5rem', marginBottom: '20px' }}>📋</div>
                        <h3 style={{ fontSize: '1.4rem', marginBottom: '12px', color: 'var(--white)' }}>No Actively Listed Roles</h3>
                        <p style={{ color: 'var(--silver)', lineHeight: '1.7', maxWidth: '500px', margin: '0 auto' }}>
                            We are not actively advertising specific roles right now, but we are always looking for exceptional talent. If you are skilled in AI, blockchain, or full-stack development, send us your CV — the right fit will always find a home.
                        </p>
                    </div>
                </div>
            </section>

            {/* CV Form */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', backgroundColor: 'var(--bg-surface)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ textAlign: 'center', marginBottom: '60px' }}>
                        <h2 className="section-title">Send Us Your <span className="accent-text">CV</span></h2>
                        <p className="section-desc" style={{ maxWidth: '600px', margin: '0 auto' }}>
                            Even without an open role, we review every application. Fill in your details below and we will keep your profile on file.
                        </p>
                    </div>
                    <div className="reveal-up" style={{ maxWidth: '760px', margin: '0 auto', padding: 'clamp(32px, 5vw, 60px) clamp(24px, 4vw, 60px)', background: 'var(--bg-card)', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
                        <CVForm />
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
