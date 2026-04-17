import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Script from 'next/script';

export const metadata = {
    title: 'About Us | ORCLOID',
    description: 'ORCLOID is a team of visionary experts and creators, shaping the future of fintech and digital solutions with practical and effective approaches.',
    keywords: 'about us, about ORCLOID',
    alternates: {
        canonical: '/about-us',
    },
};

export default function AboutUs() {
    const specializedServices = [
        {
            title: 'AI Development',
            desc: 'We build intelligent AI solutions that automate processes, enhance decision-making, and improve operational efficiency across industries.',
        },
        {
            title: 'Blockchain Development',
            desc: 'Our team develops secure blockchain networks, smart contracts, and decentralized applications that improve transparency and data integrity.',
        },
        {
            title: 'Crypto Exchange Development',
            desc: 'We create secure, user-friendly cryptocurrency exchange platforms that enable businesses and traders to participate confidently in the digital asset market.',
        },
        {
            title: 'Algorithmic Trading Software',
            desc: 'We design automated trading systems that execute strategies with speed and accuracy, helping users manage risk and improve trading performance.',
        },
        {
            title: 'Payment Solutions and Wallets',
            desc: 'We develop secure digital wallets and global payment systems that support fast, reliable, and protected transactions.',
        },
        {
            title: 'Trading Bots',
            desc: 'Our custom trading bots are built to monitor markets, execute trades automatically, and improve efficiency with reduced manual effort.',
        },
        {
            title: 'Web3 Development',
            desc: 'We build decentralized web applications that give users greater control, transparency, and ownership within digital ecosystems.',
        },
        {
            title: 'DeFi Development',
            desc: 'Our DeFi solutions include lending platforms, staking systems, and decentralized exchanges designed for secure and transparent financial services.',
        },
        {
            title: 'Game Development',
            desc: 'We create engaging gaming platforms integrated with blockchain features, digital assets, and token-based economies.',
        },
        {
            title: 'NFT Development',
            desc: 'We design and launch NFT marketplaces and token solutions that support digital ownership and asset monetization.',
        },
        {
            title: 'Custom Software Development',
            desc: 'We deliver tailored software solutions built around your business processes, ensuring performance, security, and long-term adaptability.',
        },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">About ORCLOID</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '800px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        More Than Services, We Create <span className="accent-text">Real Business Impact</span>
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '700px' }}>
                        ORCLOID works closely with startups and enterprises to accelerate digital growth. We deliver strategic technology solutions that improve performance, increase efficiency, and strengthen market presence. Our approach focuses on long-term collaboration that delivers measurable business results.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <a href="#contact-us" className="btn-primary btn-large">
                            Book A Consultation
                        </a>
                    </div>
                </div>
            </section>

            {/* Vision & Mission Section */}
            <section className="pro-services" style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Our Pursuit</span>
                            <h2 className="section-title">Our <span className="accent-text">Vision</span></h2>
                            <p className="section-desc" style={{ maxWidth: '100%', textAlign: 'left', margin: '20px 0' }}>
                                Our vision is to support businesses with reliable technology solutions that simplify operations and create real growth opportunities. We aim to build a strong reputation as a dependable IT partner across India.
                            </p>
                        </div>
                        <div className="reveal-up" style={{ transitionDelay: '100ms' }}>
                            <span className="section-tag">Our Goal</span>
                            <h2 className="section-title">Our <span className="accent-text">Mission</span></h2>
                            <p className="section-desc" style={{ maxWidth: '100%', textAlign: 'left', margin: '20px 0' }}>
                                Our mission is to design and develop impactful websites that help businesses establish a strong online presence. We focus on practical strategies, user-friendly design, and meaningful brand communication to help our clients reach and engage future customers effectively.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who We Are Section */}
            <section className="about-section" style={{ padding: '100px 0' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">The Team</span>
                        <h2 className="section-title">Who <span className="accent-text">We Are</span></h2>
                        <p className="section-desc" style={{ margin: '0 auto', maxWidth: '100%' }}>
                            ORCLOID is a team of skilled people, creative thinkers, and solution-focused professionals. We design and develop technology solutions that address current business needs while preparing organizations for future opportunities. Our mission is to help companies adapt, grow, and succeed through practical, forward-thinking strategies built for long-term value.
                        </p>
                    </div>
                </div>
            </section>

            {/* What We Do Section */}
            <section className="process-section" style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up">
                        <h2 className="section-title">What <span className="accent-text">We Do</span></h2>
                        <p className="section-desc">
                            At ORCLOID, we combine technology expertise with strategic planning to help businesses connect with the right audience and expand their market presence. Our solutions are built to increase engagement, strengthen brand visibility, and support measurable business growth.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        <div className="service-card reveal-up">
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '15px' }}>Audience-Focused Solutions</h3>
                            <p style={{ color: 'var(--silver)' }}>We design products and systems that help businesses reach their target customers effectively. By understanding user behavior and market trends, we create technology that improves customer interaction and builds long-term value.</p>
                        </div>
                        <div className="service-card reveal-up">
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '15px' }}>Integrity in Every Step</h3>
                            <p style={{ color: 'var(--silver)' }}>Transparency and ethical practices guide our work. We maintain clear communication, structured workflows, and responsible development standards to ensure trust and reliability.</p>
                        </div>
                        <div className="service-card reveal-up">
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '15px' }}>Performance and Scalability</h3>
                            <p style={{ color: 'var(--silver)' }}>Our solutions are built to handle growth and adapt to changing business needs. We focus on stability, security, and consistent performance across all platforms.</p>
                        </div>
                        <div className="service-card reveal-up">
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '15px' }}>End-to-End Expertise</h3>
                            <p style={{ color: 'var(--silver)' }}>From crypto exchanges and automated trading systems to decentralized applications and blockchain networks, ORCLOID provides complete development support – from planning and design to deployment and ongoing maintenance.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services We Specialize In Section */}
            <section className="pro-services" style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up">
                        <span className="section-tag">Capabilities</span>
                        <h2 className="section-title">Services We <span className="accent-text">Specialize In</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '40px' }}>
                        {specializedServices.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '30px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '10px', color: 'var(--white)' }}>{svc.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6' }}>{svc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Us Form */}
            <section id="contact-us" style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 className="section-title">Let's <span className="accent-text">Talk</span></h2>
                        <p className="section-desc">Reach out to us to start discussing your project.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Script
                id="about-page-schema"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "AboutPage",
                        name: "About Orcloid Technologies",
                        url: "https://orcloid.com/about-us",
                        description: "ORCLOID is a technology company specialising in AI development, blockchain development, crypto exchange solutions, DeFi protocols, and fintech products for businesses worldwide.",
                        mainEntity: {
                            "@type": "Organization",
                            name: "Orcloid Technologies",
                            url: "https://orcloid.com",
                            logo: "https://orcloid.com/orcloid-logo.png",
                            foundingDate: "2024",
                            description: "ORCLOID is a team of visionary engineers and creators building next-generation fintech, AI, and blockchain products for startups and enterprises.",
                            contactPoint: {
                                "@type": "ContactPoint",
                                email: "hello@orcloid.com",
                                contactType: "customer service",
                                availableLanguage: "English",
                            },
                            sameAs: [
                                "https://www.linkedin.com/company/orcloid",
                                "https://x.com/orcloid",
                                "https://www.instagram.com/orcloid",
                            ],
                            knowsAbout: [
                                "AI Agent Development",
                                "Generative AI Development",
                                "LLM Development",
                                "RAG Development",
                                "Blockchain Development",
                                "Cryptocurrency Exchange Development",
                                "DeFi Development",
                                "Neo Bank Development",
                                "Crypto Wallet Development",
                                "Algorithmic Trading Software",
                            ],
                        },
                    }),
                }}
            />
            <Footer />
        </>
    );
}
