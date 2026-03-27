import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata = {
    title: 'Coming Soon | Solutions | ORCLOID',
    description: 'We are working hard to bring you these new solutions soon.',
};

export default function ComingSoonSolution() {
    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            <section className="hero" style={{ minHeight: '85vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '150px 0 80px' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <div className="hero-badge reveal-up" style={{ margin: '0 auto 20px', display: 'inline-flex' }}>Under Construction</div>
                    <h1 className="hero-title reveal-up" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', margin: '0 0 20px 0' }}>
                        Solution <span className="accent-text">Coming Soon</span>
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '0 auto 40px', maxWidth: '600px' }}>
                        We are currently working hard building this section. Our team is finalizing the tools and solutions, so please check back shortly!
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
