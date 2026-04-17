import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'AI App Development Company | Intelligent Mobile & Web Apps | ORCLOID',
    description: 'ORCLOID builds AI-powered web and mobile applications — from intelligent dashboards and recommendation engines to personalised user experiences backed by machine learning.',
    keywords: 'AI app development, AI mobile app development, AI web app, intelligent app development, ML-powered app, AI application development company',
    alternates: {
        canonical: '/services/ai-app-development',
    },
};

export default function AiAppDevelopment() {
    const services = [
        {
            title: 'AI-Powered Recommendations',
            desc: 'We build intelligent recommendation engines that analyse user behaviour, preferences, and context to surface the most relevant content, products, or actions in real time.'
        },
        {
            title: 'Personalised User Experiences',
            desc: 'We develop adaptive interfaces that learn from individual users — dynamically adjusting layouts, content, and flows to maximise engagement and satisfaction.'
        },
        {
            title: 'Intelligent Search & Discovery',
            desc: 'We implement semantic and vector-based search that understands intent, not just keywords — helping users find exactly what they need faster across your app.'
        },
        {
            title: 'Predictive Features',
            desc: 'We integrate machine learning models that anticipate user needs, flag anomalies, and surface actionable predictions directly within your application workflow.'
        },
        {
            title: 'Real-Time AI Processing',
            desc: 'We architect low-latency AI pipelines that run inference in milliseconds — enabling live scoring, instant moderation, and real-time personalisation at scale.'
        },
        {
            title: 'Natural Language Interfaces',
            desc: 'We embed conversational AI and NLP capabilities into your app — from smart search bars and voice commands to in-app assistants and AI-driven form filling.'
        },
        {
            title: 'Computer Vision in Apps',
            desc: 'We integrate image recognition, object detection, and visual search into mobile and web apps — enabling use cases from document scanning to augmented reality.'
        },
        {
            title: 'On-Device ML (Edge AI)',
            desc: 'We deploy optimised models directly on-device using Core ML, TensorFlow Lite, and ONNX Runtime — delivering AI features that work offline without sending data to the cloud.'
        }
    ];

    const appTypes = [
        {
            title: 'Consumer Mobile Apps',
            desc: 'Native and cross-platform iOS and Android apps with embedded AI features — personalisation, recommendations, visual search, and smart notifications.'
        },
        {
            title: 'Enterprise Internal Tools',
            desc: 'AI-enhanced dashboards, workflow automation, and decision-support tools that help your teams work faster and smarter with less manual effort.'
        },
        {
            title: 'SaaS AI Products',
            desc: 'End-to-end development of AI-first SaaS platforms — from model architecture and API design to frontend, billing, and multi-tenant infrastructure.'
        },
        {
            title: 'E-Commerce AI Apps',
            desc: 'Product recommendation engines, dynamic pricing, visual search, and AI-powered merchandising tools that lift conversion and average order value.'
        },
        {
            title: 'HealthTech Applications',
            desc: 'HIPAA-aware applications with AI-assisted diagnostics, symptom checkers, personalised health insights, and clinical decision support features.'
        },
        {
            title: 'EdTech & Learning Apps',
            desc: 'Adaptive learning platforms, AI tutors, automated assessment tools, and personalised curriculum engines that respond to each learner\'s pace and style.'
        }
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Product Discovery',
            desc: 'We work with you to define your app vision, target users, and the AI capabilities that will deliver the most value — turning ideas into a clear product specification.'
        },
        {
            number: '02',
            title: 'UX & AI Architecture Design',
            desc: 'Our designers and AI architects collaborate to create intuitive user flows and a robust technical blueprint — ensuring AI features are woven naturally into the experience.'
        },
        {
            number: '03',
            title: 'Backend & Model Setup',
            desc: 'We build scalable APIs, data pipelines, and ML model serving infrastructure — the backend engine that powers every intelligent feature in your app.'
        },
        {
            number: '04',
            title: 'Frontend Development',
            desc: 'We develop polished, performant interfaces for iOS, Android, and web — implementing real-time AI interactions with smooth, accessible UI components.'
        },
        {
            number: '05',
            title: 'QA & Performance Testing',
            desc: 'We rigorously test every AI feature for accuracy, latency, edge cases, and load — ensuring your app performs reliably under real-world conditions before launch.'
        },
        {
            number: '06',
            title: 'App Store Launch & Support',
            desc: 'We manage deployment to the App Store, Google Play, or your cloud environment — and provide ongoing monitoring, model updates, and feature iterations post-launch.'
        }
    ];

    const capabilities = [
        { title: 'iOS, Android & Web', desc: 'Full-stack development across all major platforms using React Native, Next.js, Flutter, and native Swift or Kotlin where needed.' },
        { title: 'Real-Time AI Inference', desc: 'Sub-100ms model serving architectures that keep AI features responsive and seamless even under high user load.' },
        { title: 'Offline-Capable AI', desc: 'On-device model deployment so your AI features continue working without an internet connection.' },
        { title: 'App Store Ready', desc: 'We handle all App Store and Play Store submission requirements, review guidelines, and compliance checks.' },
        { title: 'A/B Testing AI Features', desc: 'Built-in experimentation frameworks to test model variants and measure the real business impact of every AI feature.' },
        { title: 'Push & Predictive Notifications', desc: 'ML-driven notification timing and content personalisation that improves open rates without fatiguing users.' },
        { title: 'Analytics & Model Monitoring', desc: 'Real-time dashboards tracking model performance, user behaviour, and business KPIs in a single view.' },
        { title: 'Privacy-First Architecture', desc: 'On-device inference, encrypted data pipelines, and GDPR-compliant data handling built in from the start.' },
        { title: 'Third-Party AI Integrations', desc: 'Seamless integration with OpenAI, Google Vertex AI, AWS SageMaker, and other AI platform APIs.' }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Mobile & Web AI</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">AI App Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        We build intelligent web and mobile applications powered by AI — delivering personalised experiences, smart recommendations, predictive features, and real-time insights to your users.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Build Your AI App
                        </Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            {/* Intro Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Intelligent Applications</span>
                        <h2 className="section-title">AI Apps That <span className="accent-text">Learn and Adapt</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            The gap between a standard app and an intelligent one is now the most important competitive differentiator in software. AI-powered apps go beyond static features — they understand user intent, adapt to behaviour patterns, and continuously improve through feedback loops that make every interaction smarter than the last.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID specialises in building AI-native web and mobile applications — not bolting AI on as an afterthought, but designing it into the product from the ground up. Whether you need a consumer app with personalised recommendations, an enterprise tool with predictive analytics, or a SaaS platform with embedded ML features, our team delivers applications that create measurable value for your users and your business.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Personalised experiences', 'Real-time intelligence', 'Cross-platform delivery', 'Privacy-first design'].map((item, i) => (
                                <div key={i} style={{ padding: '15px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span style={{ fontWeight: 600, color: 'var(--teal)' }}>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Core Capabilities</span>
                        <h2 className="section-title">AI App <span className="accent-text">Features</span> We Build</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {services.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.1 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
                                </div>
                                <h3 style={{ fontSize: '1.4rem', color: 'var(--white)', marginBottom: '15px' }}>{svc.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.7' }}>{svc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* App Types Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">What We Build</span>
                        <h2 className="section-title">AI Apps Across <span className="accent-text">Every Category</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            From consumer-facing mobile apps to enterprise platforms, we deliver AI-powered applications across a wide range of industries and product types.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '60px' }}>
                        {appTypes.map((type, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '25px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)', transition: 'transform 0.3s ease' }}>
                                <h4 style={{ color: 'var(--teal)', marginBottom: '10px' }}>{type.title}</h4>
                                <p style={{ color: 'var(--silver)', fontSize: '0.9rem', marginBottom: 0 }}>{type.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner 1 */}
            <section style={{ padding: '80px 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{
                        background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)',
                        padding: '60px',
                        borderRadius: '32px',
                        textAlign: 'center',
                        border: '1px solid var(--glass-border)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                    }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Ready to Build Your <span className="accent-text">Intelligent App?</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>AI-native mobile and web applications built for real-world performance.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Start Your AI App Project
                        </Link>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our AI App <span className="accent-text">Development Process</span></h2>
                    </div>
                    <div style={{ position: 'relative', marginTop: '60px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                            {processSteps.map((step, i) => (
                                <div key={i} className="reveal-up" style={{ position: 'relative', padding: '30px', background: 'var(--glass-bg)', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
                                    <span style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--teal)', opacity: 0.2, position: 'absolute', top: '10px', left: '20px' }}>{step.number}</span>
                                    <div style={{ position: 'relative', zIndex: 1, marginTop: '20px' }}>
                                        <h3 style={{ fontSize: '1.25rem', color: 'var(--white)', marginBottom: '15px' }}>{step.title}</h3>
                                        <p style={{ color: 'var(--silver)', fontSize: '0.95rem' }}>{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '1000px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">The Orcloid Advantage</span>
                        <h2 className="section-title">Why Partner with Us for <span className="accent-text">AI App Development?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID brings together mobile engineers, AI researchers, and product designers who have shipped AI-powered applications used by real users at scale. We don't treat AI as a feature checkbox — we treat it as the core product experience, and we obsess over making it feel natural, fast, and genuinely useful.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            From rapid MVP development to enterprise-grade production systems, our team has the depth to handle the full stack — model selection, backend infrastructure, frontend implementation, and post-launch optimisation. If you're ready to build a product that's smarter than the competition, ORCLOID is your development partner.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Talk to Our App Team
                        </Link>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section id="contact-us" style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '80px', alignItems: 'center' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Contact Us</span>
                            <h2 className="section-title">Tell Us About Your <span className="accent-text">App Idea</span></h2>
                            <p className="section-desc">Share your vision and we'll help you scope the AI features, choose the right stack, and define a delivery plan that works for your timeline and budget.</p>
                            <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--teal-dim)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                    </div>
                                    <span style={{ color: 'var(--white)' }}>Let's have a call</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--teal-dim)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                    </div>
                                    <span style={{ color: 'var(--white)' }}>hello@orcloid.com</span>
                                </div>
                            </div>
                        </div>
                        <div className="reveal-up">
                            <div style={{ background: 'var(--bg-surface)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Script
                id="faq-schema-ai-app-development"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "What platforms do you build AI apps for?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "We build AI-powered apps for iOS, Android, and web. We use React Native and Flutter for cross-platform mobile development, and Next.js for high-performance web applications — choosing the right stack based on your product requirements and target audience."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Can AI features work offline on mobile?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Yes. We deploy optimised on-device models using Core ML (iOS), TensorFlow Lite (Android), and ONNX Runtime — enabling AI features such as image recognition, text classification, and recommendations to run fully offline without sending data to the cloud."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How do you handle user data privacy in AI apps?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "We prioritise privacy by default — using on-device inference where possible to avoid data leaving the device, applying encrypted cloud processing for server-side AI, and following GDPR-compliant data handling practices throughout the application architecture."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How long does it take to build an AI app?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "A focused MVP with core AI features typically takes 8–12 weeks. A full-featured production app with multiple AI capabilities, integrations, and polished UX typically takes 4–6 months. Timeline depends on complexity, platform scope, and the AI models involved."
                                }
                            }
                        ]
                    })
                }}
            />
            <Footer />
        </>
    );
}
