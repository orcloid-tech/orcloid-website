import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'LLM Development Company | Large Language Model Solutions',
    description: 'ORCLOID is a leadng LLM development company specializing in custom model training, fine-tuning (Llama, Falcon, GPT), and enterprise language solutions.',
    keywords: 'llm development, llm development company, large language model solutions, fine-tuning llm, custom llm training',
    alternates: {
        canonical: '/services/llm-development',
    },
};

export default function LlmDevelopment() {
    const services = [
        {
            title: 'Custom LLM Training & Development',
            desc: 'We build and train large language models from scratch tailored to your specific industry domain. Our team handles the entire data pipeline and training process to ensure the model understands your business context.'
        },
        {
            title: 'LLM Fine-Tuning (Llama, Falcon, GPT)',
            desc: 'We take existing foundation models and fine-tune them using your private business data. This improves the model\'s accuracy and makes it more relevant to your specific tasks and terminology.'
        },
        {
            title: 'Parameter-Efficient Fine-Tuning (PEFT)',
            desc: 'We use advanced techniques like LoRA and QLoRA to fine-tune large models with minimal computational resources, ensuring high performance at a lower cost.'
        },
        {
            title: 'Domain-Specific Language Models',
            desc: 'We develop specialized LLMs for sectors like Finance, Legal, and Healthcare. These models are trained on domain-specific datasets to provide reliable and professional-grade responses.'
        },
        {
            title: 'LLM Deployment & Inference Optimization',
            desc: 'We handle the deployment of your models onto cloud or on-premise infrastructure, optimizing they run fast and efficiently to support real-time user requests.'
        },
        {
            title: 'Enterprise Search & Knowledge Bases',
            desc: 'We build advanced search systems powered by LLMs that allow your team to find information across thousands of documents using natural language queries.'
        },
        {
            title: 'LLM Integration & API Development',
            desc: 'We integrate LLM capabilities into your existing software and develop custom APIs, making it simple for your internal tools to leverage the power of language models.'
        },
        {
            title: 'Model Evaluation & Security Audits',
            desc: 'We rigorously test your models for accuracy, bias, and security. Our team ensures your LLM solutions are safe for enterprise use and provide high-quality outputs.'
        }
    ];

    const modelArchitectures = [
        {
            title: 'Autoregressive Models',
            desc: 'We implement core transformer architectures optimized for text generation and reasoning, used in state-of-the-art models like GPT and Llama.'
        },
        {
            title: 'Encoder-Only Models',
            desc: 'We build BERT-style models specifically for high-precision sequence classification, named entity recognition, and sentiment analysis tasks.'
        },
        {
            title: 'Encoder-Decoder Models',
            desc: 'We leverage T5 or BART-style architectures for advanced translation, summarization, and text-to-text transformation tasks.'
        },
        {
            title: 'Sparse Attention Models',
            desc: 'We implement efficient attention mechanisms to handle very long documents and contexts without exploding memory requirements.'
        },
        {
            title: 'Instruction-Tuned Models',
            desc: 'We specialize in prompt engineering and instruction-tuning to ensure models follow complex multi-step commands reliably.'
        },
        {
            title: 'Multi-Modal LLMs',
            desc: 'We develop models that can process combined text and image inputs, enabling complex visual reasoning and description tasks.'
        }
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Data Curation & Cleaning',
            desc: 'The quality of an LLM depends on its training data. We gather, clean, and structure your business data to create a high-quality foundation for the model.'
        },
        {
            number: '02',
            title: 'Base Model Selection',
            desc: 'We help you choose the best foundational model (like Llama 3, Falcon, or custom GPT) based on your performance needs and budget constraints.'
        },
        {
            number: '03',
            title: 'Supervised Fine-Tuning (SFT)',
            desc: 'We train the model on your specific tasks and data patterns, teaching it how to respond professionally and accurately within your business domain.'
        },
        {
            number: '04',
            title: 'Alignment & RLHF',
            desc: 'We use feedback-driven training to align the model with human preferences, ensuring its responses are helpful, safe, and brand-consistent.'
        },
        {
            number: '05',
            title: 'Performance Optimization',
            desc: 'We quantize and optimize the model for fast inference, ensuring it provides near-instant responses while minimizing hosting costs.'
        },
        {
            number: '06',
            title: 'Seamless Integration',
            desc: 'We deploy the optimized model into your workflow and provide API access, allowing your applications to start using the new AI capabilities immediately.'
        }
    ];

    const capabilities = [
        { title: 'Complex Reasoning', desc: 'Perform multi-step logical analysis on business data to solve problems and provide strategic recommendations.' },
        { title: 'Automated Summarization', desc: 'Convert thousands of documents, emails, or meeting transcripts into concise, actionable executive summaries.' },
        { title: 'Smart Content Generation', desc: 'Create high-quality reports, articles, and documentation that match your professional brand voice perfectly.' },
        { title: 'Context-Aware Analysis', desc: 'Analyze data within the specific context of your industry, identifying trends that general models would miss.' },
        { title: 'Multi-Language Support', desc: 'Communicate and process data across dozens of languages with high translation accuracy and cultural nuance.' },
        { title: 'Information Extraction', desc: 'Automatically pull key data points like dates, figures, and names from unstructured emails and contracts.' },
        { title: 'Sentiment & Intent Detection', desc: 'Understand the underlying emotions and goals in customer communication to provide more empathetic support.' },
        { title: 'Knowledge Retrieval', desc: 'Act as a smart interface for your internal company wiki, answering questions based on your actual policies and data.' },
        { title: 'Interactive Tutoring', desc: 'Build training tools that can explain complex internal procedures to new employees in a conversational way.' }
    ];

    const engagementModels = [
        {
            title: 'Fixed Price Model',
            desc: 'Best for specific fine-tuning or deployment projects. We agree on the metrics and scope upfront, ensuring a predictable outcome for your budget.'
        },
        {
            title: 'Dedicated Model',
            desc: 'Ideal for companies building long-term AI intellectual property. A dedicated team works on your training pipeline and continuous model improvement.'
        },
        {
            title: 'Time and Material Model',
            desc: 'Best for experimental AI projects. Pay as you go while we iterate on data sets and model performance to find the perfect fit for your business.'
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
                    <div className="hero-badge reveal-up">Enterprise Language Intelligence</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">LLM Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        Transform your business operations with custom large language models. At ORCLOID, we specialize in training and fine-tuning LLMs that understand your data, speak your language, and solve your most complex reasoning challenges.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Scale Your AI Potential
                        </Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            {/* Intro Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Beyond Generic AI</span>
                        <h2 className="section-title">Large Language Models <span className="accent-text">Tailored to Your Domain</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            While general AI models are impressive, enterprise success often requires models that understand specific industry jargon, private data, and unique business logic. Custom LLM development allows you to build a system that is specialized for your professional needs, ensuring higher accuracy and better data security.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID is a premier LLM Development Company focused on delivering high-performance language solutions. We handle everything from data curation and fine-tuning to deployment and optimization. Whether you are looking to build a specialized model for legal research or an intelligent automation system for customer service, our team uses state-of-the-art architectures to give your business a competitive edge.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Domain expertise', 'Private data security', 'High reasoning accuracy', 'Optimized performance'].map((item, i) => (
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
                        <span className="section-tag">Core Services</span>
                        <h2 className="section-title">Expert LLM <span className="accent-text">Solutions</span> for Enterprise Use</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {services.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.1 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>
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
                        <h2 className="section-title">What Can Our <span className="accent-text">Custom LLMs</span> Do?</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We build language solutions that handle complex business tasks, enabling your team to process information faster and make better decisions.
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
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Build Your Company's <span className="accent-text">Language IP</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Specialized LLMs fine-tuned on your private data for maximum impact.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Get Started Today
                        </Link>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our LLM <span className="accent-text">Development Process</span></h2>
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
                        <span className="section-tag">The Orcloid Edge</span>
                        <h2 className="section-title">Why Choose us for <span className="accent-text">LLM Development?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID is a trusted expert in LLM training and optimization. We focus on building secure, domain-specific models that outperform general-purpose AI in professional environments. Our team ensures that your data remains private and your AI remains accurate.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            With a deep understanding of transformer architectures and parameter-efficient training, we deliver language solutions that are both powerful and cost-effective. If you are looking to build specialized language intelligence for your organization, ORCLOID is your ideal partner.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult with Experts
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
                            <h2 className="section-title">Ready to build <span className="accent-text">Smart Language Tools?</span></h2>
                            <p className="section-desc">Reach out today and discover how our custom LLM development and fine-tuning services can transform your business workflows and data insights.</p>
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
                id="faq-schema-llm"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "What is LLM development?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "LLM development involves fine-tuning, deploying, and integrating large language models into business applications. This includes selecting the right base model, preparing training data, fine-tuning for domain-specific tasks, building inference pipelines, and connecting LLMs to existing systems."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Should I fine-tune an LLM or use RAG for my use case?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "RAG is better for dynamic, frequently-updated knowledge bases and when source attribution matters. Fine-tuning is better for stable domain knowledge, specific output formats, or when you need a lighter, faster model. Many production systems use both together."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Can ORCLOID help deploy LLMs on our own infrastructure?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Yes. We offer self-hosted LLM deployment using open-source models (LLaMA, Mistral, Mixtral) on AWS, GCP, Azure, or on-premise GPU clusters — giving you full data ownership and no per-token API costs."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "What is the cost of LLM development?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "LLM development costs depend on the scope: API-based integrations start from $5,000–$15,000, RAG system builds range from $10,000–$50,000, and full fine-tuning projects with infrastructure setup can range from $30,000–$200,000+ depending on data size and model complexity."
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
