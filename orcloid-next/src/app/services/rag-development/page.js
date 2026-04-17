import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';

export const metadata = {
    title: 'RAG Development Company | Retrieval-Augmented Generation Solutions',
    description: 'ORCLOID is a leadng RAG development company specializing in connecting AI models to your business data for accurate, context-aware responses.',
    keywords: 'rag development, rag development company, retrieval augmented generation, vector database development, custom rag solutions',
    alternates: {
        canonical: '/services/rag-development',
    },
};

export default function RagDevelopment() {
    const services = [
        {
            title: 'Custom RAG System Development',
            desc: 'We build end-to-end RAG systems that allow AI models to retrieve relevant information from your private datasets before generating a response. This ensures accuracy and reduces language model hallucinations.'
        },
        {
            title: 'Vector Database Architecture & Setup',
            desc: 'We design and implement high-performance vector databases (like Pinecone, Milvus, or Weaviate) to store and retrieve your enterprise knowledge as mathematical embeddings for fast AI search.'
        },
        {
            title: 'Knowledge Base Integration & Sync',
            desc: 'We connect your AI systems to existing internal knowledge bases, wikis, and document stores. Our team ensures that your AI always has access to the most up-to-date company information.'
        },
        {
            title: 'Context-Aware AI Agents',
            desc: 'We develop intelligent agents that use RAG to provide personalized and context-specific answers. These agents are perfect for customer support and internal helpdesk automation.'
        },
        {
            title: 'Data Embedding & Transformation',
            desc: 'We handle the process of converting your unstructured documents, PDFs, and emails into vector embeddings, making your entire enterprise library searchable and understandable by AI.'
        },
        {
            title: 'RAG Pipeline Optimization',
            desc: 'We optimize the retrieval and generation stages of your RAG pipeline to ensure responses are not only accurate but also delivered with minimal latency to your users.'
        },
        {
            title: 'Real-Time Data Injection',
            desc: 'We implement RAG solutions that can fetch real-time data from external APIs or live database feeds, ensuring your AI responses are grounded in current facts and figures.'
        },
        {
            title: 'Hybrid Search Implementation',
            desc: 'We combine vector search with traditional keyword search (Hybrid Search) to ensure that your AI finds the most relevant information regardless of how a user phrases their query.'
        }
    ];

    const techStack = [
        {
            title: 'Vector Databases',
            desc: 'We leverage industry-leading vector stores like Pinecone, Milvus, Weaviate, and ChromaDB for high-speed, scalable data retrieval.'
        },
        {
            title: 'Embedding Models',
            desc: 'We use advanced embedding models from OpenAI, HuggingFace, and Cohere to accurately represent your data in high-dimensional vector space.'
        },
        {
            title: 'Retrieval Frameworks',
            desc: 'We build pipelines using LangChain and LlamaIndex to orchestrate complex data ingestion and retrieval workflows seamlessly.'
        },
        {
            title: 'Semantic Search Engines',
            desc: 'We implement semantic search that understands the meaning and intent behind user queries, rather than just matching exact keywords.'
        },
        {
            title: 'Real-Time Data Pipelines',
            desc: 'We use streaming architectures to ensure that new data is embedded and available for AI retrieval within seconds of being created.'
        },
        {
            title: 'Prompt Engineering & Flow',
            desc: 'We optimize the instruction prompts sent to the LLM to ensure it uses the retrieved data effectively and remains grounded in your provided context.'
        }
    ];

    const processSteps = [
        {
            number: '01',
            title: 'System Analysis & Data Audit',
            desc: 'We start by auditing your existing data sources and identifying the information that your RAG-based AI needs to access to be effective.'
        },
        {
            number: '02',
            title: 'Vector Store Architecture',
            desc: 'Our team designs the vector database structure and chooses the right embedding models that will work best with your specific type of data.'
        },
        {
            number: '03',
            title: 'ETL & Data Ingestion',
            desc: 'We build pipelines to extract, transform, and load (ETL) your documents into the vector store. This includes handling various file formats and data types.'
        },
        {
            number: '04',
            title: 'RAG Pipeline Development',
            desc: 'We develop the core retrieval logic, ensuring that the system can find the most relevant "chunks" of information and present them clearly to the model.'
        },
        {
            number: '05',
            title: 'Grounding & Testing',
            desc: 'We rigorously test the output to ensure the model is "grounded" in your data and provides accurate, verifiable responses based only on your knowledge base.'
        },
        {
            number: '06',
            title: 'Deployment & Live Sync',
            desc: 'We deploy the RAG system and ensure that new data added to your enterprise is automatically sycned and available for AI reasoning in real-time.'
        }
    ];

    const capabilities = [
        { title: 'Zero Hallucinations', desc: 'Ensure your AI only answers based on the trusted facts provided in your own private knowledge base.' },
        { title: 'Internal Wiki Guru', desc: 'Allow employees to ask complex questions about company policy and get instant, accurate answers with citations.' },
        { title: 'Dynamic Customer Support', desc: 'Provide customer support agents with instant access to product manuals and past ticket data for faster resolution.' },
        { title: 'Real-Time Fact Checking', desc: 'Use AI to cross-reference statements against live database records or external news feeds instantly.' },
        { title: 'Semantic Document Search', desc: 'Find relevant information across millions of documents based on conceptual meaning, not just simple keywords.' },
        { title: 'Contextual Recommendations', desc: 'Generate personalized product or service recommendations based on a user\'s unique historical cross-referenced data.' },
        { title: 'Legal & Compliance Review', desc: 'Automatically check contracts and documents against your internal compliance guidelines and past legal precedents.' },
        { title: 'Market Intelligence', desc: 'Synthesize insights from thousands of research reports and news articles to support executive-level strategy.' },
        { title: 'Technical Helpdesk', desc: 'Build an AI that can troubleshoot technical errors by referencing your specific software logs and documentation.' }
    ];

    const engagementModels = [
        {
            title: 'Fixed Price Model',
            desc: 'Perfect for building a specialized knowledge base or search tool. We deliver the complete RAG pipeline within a set schedule and cost.'
        },
        {
            title: 'Dedicated Model',
            desc: 'Best for companies with constantly evolving datasets. A dedicated team manages your data ingestion, vector DB, and RAG optimization continuously.'
        },
        {
            title: 'Time and Material Model',
            desc: 'Best for exploring new AI use cases. Pay for the resources and hours needed to experiment with different RAG architectures and models.'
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
                    <div className="hero-badge reveal-up">Context-Aware AI Intelligence</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">RAG Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        Connect your AI models to the real world. At ORCLOID, we specialize in Retrieval-Augmented Generation (RAG) solutions that ground AI in your private enterprise data for accurate, verifiable, and secure responses.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Ground Your AI Now
                        </Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            {/* Intro Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Trusted Knowledge</span>
                        <h2 className="section-title">RAG Solutions: <span className="accent-text">AI Powered by Your Data</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            The most powerful AI is the one that knows your business. Retrieval-Augmented Generation (RAG) bridges the gap between general AI reasoning and your private company data. By allowing models to "look up" information from your own documents, we ensure that AI responses are grounded in fact, contextually relevant, and completely verifiable.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID is a trusted RAG Development Company dedicated to building secure and high-performance retrieval systems. We specialize in architecting vector databases and ingestion pipelines that turn your unstructured messy documents into a structured, searchable brain for your AI. Whether you are automating internal support or building a customer-facing expert, our RAG solutions eliminate guesswork and drive real value.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Zero-hallucination tech', 'Verifiable AI responses', 'Real-time data sync', 'Enterprise-grade security'].map((item, i) => (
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
                        <span className="section-tag">RAG Expertise</span>
                        <h2 className="section-title">Specialized RAG <span className="accent-text">Solutions</span> for Modern Enterprise</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {services.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.1 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path><line x1="12" y1="11" x2="12" y2="17"></line><line x1="9" y1="14" x2="15" y2="14"></line></svg>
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
                        <h2 className="section-title">What Can Our <span className="accent-text">RAG Systems</span> Do?</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We build retrieval-augmented solutions that solve the biggest problem in AI: trust. Our systems ensure your AI always tells the truth by looking it up first.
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
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Eliminate AI <span className="accent-text">Guesswork & Hallucinations</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Enterprise RAG systems that root your AI in verifiable company facts.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult with RAG Experts
                        </Link>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our RAG <span className="accent-text">Development Process</span></h2>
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
                        <h2 className="section-title">Why Choose us for <span className="accent-text">RAG Development?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                             ORCLOID is a trusted leader in connecting AI with enterprise datasets. We understand that for AI to be useful, it must be accurate and secure. Our RAG pipelines are designed with security-first principles, ensuring your sensitive data remains protected while your AI remains intelligent.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            From vector database selection to retrieval optimization, we provide end-to-end expertise to build trustworthy AI systems. If you are looking to ground your AI in reality, ORCLOID is your dedicated development partner.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Start Building Today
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
                            <h2 className="section-title">Ready to build <span className="accent-text">Fact-Driven AI?</span></h2>
                            <p className="section-desc">Reach out today to discuss how our Retrieval-Augmented Generation solutions can turn your enterprise data into a strategic AI asset.</p>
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

            <Footer />
        </>
    );
}
