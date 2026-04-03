import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata = {
    title: '404 - Page Not Found | ORCLOID',
    description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            <section className="hero" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '150px 0 80px' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <div className="hero-badge reveal-up" style={{ margin: '0 auto 20px', display: 'inline-flex' }}>Error 404</div>
                    <h1 className="hero-title reveal-up" style={{ fontSize: 'clamp(4rem, 8vw, 7rem)', margin: '0 0 10px 0', lineHeight: 1 }}>
                        <span className="accent-text">404</span>
                    </h1>
                    <h2 className="reveal-up" style={{ fontSize: '2rem', color: 'var(--white)', marginBottom: '20px', fontFamily: 'var(--font-display)', fontWeight: 700 }}>Page Not Found</h2>
                    <p className="hero-subtitle reveal-up" style={{ margin: '0 auto 40px', maxWidth: '500px' }}>
                        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="/" className="btn-primary" style={{ padding: '16px 36px' }}>
                            Back to Homepage
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
