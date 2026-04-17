import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';

export const metadata = {
    title: 'Contact Us | ORCLOID',
    description: 'Get in touch with ORCLOID to start discussing your project. We work closely with startups and enterprises to accelerate digital growth.',
    alternates: {
        canonical: '/contact-us',
    },
};

export default function ContactUs() {
    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '40vh', padding: '150px 0 60px' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <div className="section-header reveal-up" style={{ marginBottom: '0' }}>
                        <span className="section-tag">Let's Talk</span>
                        <h1 className="section-title">Contact <span className="accent-text">Us</span></h1>
                        <p className="section-desc" style={{ maxWidth: '600px', margin: '20px auto 30px' }}>
                            Have a project in mind? Reach out to us and let’s start discussing how we can help your business grow with powerful AI and blockchain solutions.
                        </p>
                    </div>
                </div>
            </section>

            {/* Form Section */}
            <section style={{ padding: '0 0 100px 0' }}>
                <div className="container" style={{ maxWidth: '750px', margin: '0 auto' }}>
                    <div className="reveal-up" style={{ background: 'var(--glass-bg)', padding: '50px 40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                        <ContactForm />
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
