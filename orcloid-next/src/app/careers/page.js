import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';

import ScrollReveal from '@/components/ScrollReveal';

export const metadata = {
    title: 'Careers | ORCLOID',
    description: 'Explore career opportunities at ORCLOID. Join our team of blockchain and AI experts.',
    keywords: 'careers, jobs, hiring, ORCLOID careers',
};

export default function Careers() {
    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            <section className="hero" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up" style={{ margin: '0 auto 28px' }}>Join the Team</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '800px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        Careers at <span className="accent-text">ORCLOID</span>
                    </h1>
                    <div className="reveal-up" style={{ marginTop: '60px', padding: '60px 20px', background: 'var(--bg-card)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '16px', color: 'var(--white)' }}>No Open Positions Right Now</h3>
                        <p className="hero-subtitle" style={{ margin: '0 auto', maxWidth: '600px' }}>
                            We are currently not actively hiring, but we are always looking to connect with talented people. Please check back later for new opportunities in Blockchain and AI Development.
                        </p>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
