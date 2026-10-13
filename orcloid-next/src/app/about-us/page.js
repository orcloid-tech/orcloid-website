import Image from 'next/image';
import { Target, ShieldCheck, TrendingUp, Workflow } from 'lucide-react';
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

const pad = (n) => String(n + 1).padStart(2, '0');

const WHAT_WE_DO = [
    {
        title: 'Audience-Focused Solutions',
        desc: 'We design products and systems that help businesses reach their target customers effectively. By understanding user behavior and market trends, we create technology that improves customer interaction and builds long-term value.',
        Icon: Target,
    },
    {
        title: 'Integrity in Every Step',
        desc: 'Transparency and ethical practices guide our work. We maintain clear communication, structured workflows, and responsible development standards to ensure trust and reliability.',
        Icon: ShieldCheck,
    },
    {
        title: 'Performance and Scalability',
        desc: 'Our solutions are built to handle growth and adapt to changing business needs. We focus on stability, security, and consistent performance across all platforms.',
        Icon: TrendingUp,
    },
    {
        title: 'End-to-End Expertise',
        desc: 'From crypto exchanges and automated trading systems to decentralized applications and blockchain networks, ORCLOID provides complete development support – from planning and design to deployment and ongoing maintenance.',
        Icon: Workflow,
    },
];

const SPECIALIZED_SERVICES = [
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

export default function AboutUs() {
    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero */}
            <section className="ab-hero">
                <div className="container ab-hero-grid">
                    <div className="reveal-up">
                        <span className="about-eyebrow">About ORCLOID</span>
                        <h1 className="ab-title">
                            More Than Services, We Create <span className="about-accent">Real Business Impact</span>
                        </h1>
                    </div>
                    <div className="reveal-up" style={{ transitionDelay: '100ms' }}>
                        <p className="about-lead">
                            ORCLOID works closely with startups and enterprises to accelerate digital growth. We deliver strategic technology solutions that improve performance, increase efficiency, and strengthen market presence. Our approach focuses on long-term collaboration that delivers measurable business results.
                        </p>
                        <a href="#contact-us" className="ab-btn">
                            <span>Book A Consultation</span>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                <path d="M12 5v14M5 12l7 7 7-7" />
                            </svg>
                        </a>
                    </div>
                </div>
            </section>

            {/* Vision and Mission (burgundy band) */}
            <section className="ab-band ab-band-burgundy">
                <div className="container ab-vm reveal-up">
                    <div className="ab-vm-item">
                        <span className="ab-vm-num">01</span>
                        <span className="ab-vm-tag">Our Pursuit</span>
                        <h2 className="ab-h2">Our Vision</h2>
                        <p className="ab-vm-text">
                            Our vision is to support businesses with reliable technology solutions that simplify operations and create real growth opportunities. We aim to build a strong reputation as a dependable IT partner across India.
                        </p>
                    </div>
                    <div className="ab-vm-item">
                        <span className="ab-vm-num">02</span>
                        <span className="ab-vm-tag">Our Goal</span>
                        <h2 className="ab-h2">Our Mission</h2>
                        <p className="ab-vm-text">
                            Our mission is to design and develop impactful websites that help businesses establish a strong online presence. We focus on practical strategies, user-friendly design, and meaningful brand communication to help our clients reach and engage future customers effectively.
                        </p>
                    </div>
                </div>
            </section>

            {/* Who We Are */}
            <section className="ab-who">
                <div className="container reveal-up">
                    <span className="about-eyebrow">The Team</span>
                    <h2 className="ab-who-title">Who <span className="about-accent">We Are</span></h2>
                    <p className="ab-statement">
                        ORCLOID is a team of skilled people, creative thinkers, and solution-focused professionals. We design and develop technology solutions that address current business needs while preparing organizations for future opportunities. Our mission is to help companies adapt, grow, and succeed through practical, forward-thinking strategies built for long-term value.
                    </p>
                </div>
            </section>

            {/* What We Do */}
            <section className="ab-do">
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <h2 className="section-title">What <span className="accent-text">We Do</span></h2>
                        <p className="section-desc">
                            At ORCLOID, we combine technology expertise with strategic planning to help businesses connect with the right audience and expand their market presence. Our solutions are built to increase engagement, strengthen brand visibility, and support measurable business growth.
                        </p>
                    </div>

                    <div className="sol-grid reveal-up">
                        {WHAT_WE_DO.map(({ title, desc, Icon }, i) => (
                            <article className="sol-card" key={title}>
                                <div className="sol-head">
                                    <span className="sol-icon-box">
                                        <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
                                    </span>
                                    <span className="sol-num" aria-hidden="true">{pad(i)}</span>
                                </div>
                                <h3 className="sol-title">{title}</h3>
                                <p className="sol-desc">{desc}</p>
                                <span className="sol-bar" aria-hidden="true"></span>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services we specialize in (black band) */}
            <section className="ab-band ab-band-black">
                <div className="container">
                    <div className="ab-band-head reveal-up">
                        <span className="ab-vm-tag">Capabilities</span>
                        <h2 className="ab-h2 ab-h2-lg">Services We <span className="ab-h2-accent">Specialize In</span></h2>
                    </div>

                    <div className="ab-svc-grid reveal-up">
                        {SPECIALIZED_SERVICES.map((svc, i) => (
                            <article className="ab-svc" key={svc.title}>
                                <span className="ab-svc-num">{pad(i)}</span>
                                <h3 className="ab-svc-title">{svc.title}</h3>
                                <p className="ab-svc-desc">{svc.desc}</p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section id="contact-us" className="cf-section ab-contact">
                <div className="container">
                    <div className="cf-layout reveal-up">
                        <div className="cf-visual">
                            <Image
                                src="/img/contact-support.png"
                                alt="Smiling ORCLOID support professional wearing a headset"
                                className="cf-visual-img"
                                width={1190}
                                height={1322}
                                sizes="(max-width: 900px) 100vw, 520px"
                            />
                        </div>
                        <div className="cf-card">
                            <h2 className="cf-heading">
                                Let’s <span className="cf-heading-accent">Talk</span>
                            </h2>
                            <p className="ab-contact-note">Reach out to us to start discussing your project.</p>
                            <ContactForm />
                        </div>
                    </div>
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
