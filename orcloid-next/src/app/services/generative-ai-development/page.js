import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'Generative AI Development Company | Custom AI Solutions',
    description: 'ORCLOID is a premier generative AI development company specializing in custom AI models, creative automation, and synthetic data solutions for enterprise growth.',
    keywords: 'generative ai development, generative ai development company, generative ai solutions, custom ai models',
    alternates: {
        canonical: '/services/generative-ai-development',
    },
};

export default function GenerativeAiDevelopment() {
    const services = [
        {
            title: 'Custom Generative AI Model Development',
            desc: 'We design and build generative AI models tailored to your specific business requirements. From text generation to image synthesis, we deliver high-performance models ready for enterprise use.'
        },
        {
            title: 'AI Image & Video Generation',
            desc: 'We develop solutions that generate high-quality visuals and videos using advanced diffusion models. Ideal for marketing, property visualization, and creative content automation.'
        },
        {
            title: 'Synthetic Data Generation',
            desc: 'We build AI systems that create high-fidelity synthetic data for training and testing. This helps businesses overcome data privacy concerns and scarcity while maintaining accuracy.'
        },
        {
            title: 'Multimodal AI Solutions',
            desc: 'Our team develops systems that can process and generate content across different formats, including text, audio, and visual data, for a more comprehensive AI experience.'
        },
        {
            title: 'Generative AI for Content Marketing',
            desc: 'We implement AI tools that automate the creation of articles, social media posts, and sales copy, ensuring your brand message is consistent and engaging across all channels.'
        },
        {
            title: 'Personalized AI Experiences',
            desc: 'We build generative systems that create personalized product descriptions, emails, and recommendations based on individual user behavior and preferences.'
        },
        {
            title: 'Enterprise AI Integration',
            desc: 'We integrate generative AI capabilities into your existing business tools and workflows, making it easier for your team to use AI in their daily operations.'
        },
        {
            title: 'AI Model Optimization & Support',
            desc: 'We provide continuous testing, optimization, and support to ensure your generative AI models remain accurate, efficient, and aligned with your business goals.'
        }
    ];

    const modelArchitectures = [
        {
            title: 'GANs (Generative Adversarial Networks)',
            desc: 'We implement GANs for high-quality image synthesis, style transfer, and data augmentation, utilizing competing neural networks for realistic outputs.'
        },
        {
            title: 'Diffusion Models',
            desc: 'We build state-of-the-art diffusion-based systems for stable and high-resolution visual generation, perfect for creative and industrial design applications.'
        },
        {
            title: 'Transformer Models',
            desc: 'We leverage transformer architectures for advanced text generation, summarization, and translation, ensuring context-aware and human-like interactions.'
        },
        {
            title: 'Variational Autoencoders (VAEs)',
            desc: 'We design VAEs for structured data generation and latent space exploration, ideal for anomaly detection and feature learning.'
        },
        {
            title: 'Neural Architecture Search',
            desc: 'We use automated techniques to find the most efficient model architectures for your specific generative tasks, balancing performance and cost.'
        },
        {
            title: 'Zero-Shot & Few-Shot Learning',
            desc: 'We develop models that can perform generative tasks with minimal training data, reducing the time and cost required for deployment.'
        }
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Use Case Identification',
            desc: 'We work with you to find the most impactful areas where generative AI can improve your operations, from content creation to data synthesis.'
        },
        {
            number: '02',
            title: 'Data Collection & Preparation',
            desc: 'Our team gathers and cleans the data needed to train your generative models, ensuring high quality and relevance for the best possible results.'
        },
        {
            number: '03',
            title: 'Model Selection & Training',
            desc: 'We select the right architecture and train the model using advanced techniques, focusing on accuracy, stability, and alignment with your goals.'
        },
        {
            number: '04',
            title: 'Customization & Tuning',
            desc: 'We fine-tune the model specifically for your business context, adjusting parameters to ensure the generated output meets your brand standards.'
        },
        {
            number: '05',
            title: 'Testing & Quality Assurance',
            desc: 'We rigorously test the generated output for accuracy, consistency, and safety, ensuring the system is robust before it goes live in your environment.'
        },
        {
            number: '06',
            title: 'Deployment & Scaling',
            desc: 'We deploy the solution and provide tools for monitoring and scaling, ensuring your generative AI system grows alongside your business.'
        }
    ];

    const capabilities = [
        { title: 'Brand-Consistent Content', desc: 'Generate marketing copy and visuals that strictly adhere to your brand voice and design guidelines automatically.' },
        { title: 'Product Prototyping', desc: 'Use AI to generate multiple design variations and prototypes in seconds, speeding up the product development cycle.' },
        { title: 'Enhanced Personalization', desc: 'Create unique experiences for every customer by generating personalized responses and content in real-time.' },
        { title: 'Data Privacy Compliance', desc: 'Generate synthetic datasets that mirror real data distribution without exposing sensitive personal information.' },
        { title: 'Knowledge Management', desc: 'Automatically summarize long documents and generate internal wikis to keep your team informed and productive.' },
        { title: 'Translation & Localization', desc: 'Quickly generate localized versions of your content for different markets with context-aware AI translation.' },
        { title: 'Visual Asset Creation', desc: 'Generate high-quality icons, illustrations, and images for web and mobile apps without needing a full design team.' },
        { title: 'Automated Reporting', desc: 'Turn complex spreadsheets into human-readable summaries and visual reports instantly.' },
        { title: 'Creative Brainstorming', desc: 'Use AI as a partner to generate ideas, taglines, and creative concepts during the planning stage.' }
    ];

    const engagementModels = [
        {
            title: 'Fixed Price Model',
            desc: 'Ideal for well-defined generative AI projects. We deliver a set scope within a fixed budget and timeline, providing clear predictability for your business.'
        },
        {
            title: 'Dedicated Model',
            desc: 'Perfect for ongoing AI development and scaling. A dedicated team of AI specialists works exclusively on your project for continuous improvement and innovation.'
        },
        {
            title: 'Time and Material Model',
            desc: 'Best for evolving requirements. Pay for the actual development hours used, allowing you to pivot and adjust features as your AI strategy grows.'
        }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Creative AI Excellence</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">Generative AI Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        Empower your business with custom generative AI solutions designed to automate creativity and enhance productivity. At ORCLOID, we build sophisticated systems that generate text, images, and data to drive your business forward.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult Our AI Experts
                        </Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            {/* Intro Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Unlock New Potential</span>
                        <h2 className="section-title">Generative AI for <span className="accent-text">Enterprise Innovation</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Generative AI is transforming industries by enabling machines to create original content that was once only possible for humans. From generating realistic marketing assets to synthesizing complex financial reports, this technology allows businesses to scale their operations and creative output with unprecedented speed and efficiency.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID is a premier Generative AI Development Company dedicated to building practical, secure, and high-impact solutions. We specialize in developing custom models that integrate seamlessly into your business ecosystem. Whether you need to automate content creation or generate synthetic data for testing, our team leverages the latest in GANs, Transformers, and Diffusion models to deliver measurable results.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Creative automation', 'Cost reduction', 'Infinite scalability', 'Enhanced innovation'].map((item, i) => (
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
                        <span className="section-tag">GenAI Expertise</span>
                        <h2 className="section-title">Generative AI <span className="accent-text">Solutions</span> for Your Business</h2>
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

            {/* Capabilities Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Possibilities</span>
                        <h2 className="section-title">What Can Our <span className="accent-text">Generative AI</span> Do?</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We build generative solutions that handle real-world business challenges, allowing your team to focus on high-value strategic work.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '60px' }}>
                        {capabilities.map((cap, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '25px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)', transition: 'transform 0.3s ease' }}>
                                <h4 style={{ color: 'var(--teal)', marginBottom: '10px' }}>{cap.title}</h4>
                                <p style={{ color: 'var(--silver)', fontSize: '0.9rem', marginBottom: 0 }}>{cap.desc}</p>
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
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Ready to Scale Your <span className="accent-text">Creative Output?</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Custom-built generative AI models designed for enterprise impact.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Start Your AI Journey
                        </Link>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our Generative AI <span className="accent-text">Development Process</span></h2>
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
                        <h2 className="section-title">Why Partner with us for <span className="accent-text">Generative AI?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID is a trusted leader in generative AI development, focusing on building practical and secure solutions that drive actual business value. We combine deep technical expertise with a thorough understanding of enterprise goals to deliver models that perform.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            From initial planning to long-term support, our team ensures your generative AI systems are stable, scalable, and ethically aligned. If you are looking to harness the power of GenAI for your business, ORCLOID is your dedicated development partner.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Talk to Our Experts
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
                            <h2 className="section-title">Ready to <span className="accent-text">Innovate?</span></h2>
                            <p className="section-desc">Reach out today to discuss how our custom generative AI solutions can revolutionize your content creation and data strategies.</p>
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
                id="faq-schema-generative-ai"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "What is generative AI development?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Generative AI development involves building applications powered by AI models that can create text, images, code, audio, or video. This includes LLM-based chatbots, content generation tools, AI copilots, image synthesis pipelines, and multimodal AI systems."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Which generative AI models does ORCLOID work with?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "We work with leading models including OpenAI GPT series, Anthropic Claude, Google Gemini, Meta LLaMA, Mistral, and open-source models. We help you select the right model for your use case based on cost, latency, capability, and data privacy requirements."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Can you build a custom AI chatbot for my business?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Yes. We build production-ready AI chatbots grounded in your business knowledge using RAG (Retrieval-Augmented Generation), fine-tuning, or a combination of both — integrated with your website, CRM, or internal tools."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How do you handle data privacy in generative AI projects?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "We offer on-premise or private cloud deployment options for sensitive use cases, work with enterprise API agreements that exclude training data usage, and can implement self-hosted open-source models to keep all data within your infrastructure."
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
