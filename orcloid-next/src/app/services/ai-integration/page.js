import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'AI Integration Services | Connect AI to Your Systems | ORCLOID',
    description: 'ORCLOID integrates AI capabilities — LLMs, computer vision, predictive models — directly into your existing software, CRM, ERP, and business workflows with minimal disruption.',
    keywords: 'AI integration, AI system integration, LLM integration, AI API integration, integrate AI into business, AI workflow automation',
    alternates: { canonical: '/services/ai-integration' },
};

export default function AiIntegration() {
    const services = [
        { title: 'LLM API Integration', desc: 'We integrate GPT-4, Claude, Gemini, and open-source LLMs into your existing products via clean API layers — adding conversational intelligence, summarisation, or generation capabilities without rebuilding your stack.' },
        { title: 'CRM & ERP Connectors', desc: 'We connect AI models directly to Salesforce, HubSpot, SAP, Oracle, and Microsoft Dynamics — enabling AI to read records, trigger workflows, and update data in real time.' },
        { title: 'Custom Middleware Development', desc: 'Where direct API connections do not exist, we build custom middleware that translates between your AI system and your business applications — handling authentication, rate limiting, and data transformation.' },
        { title: 'Webhook & Event Pipelines', desc: 'We design event-driven integration architectures that trigger AI actions in response to business events — a new support ticket, a completed transaction, or a document upload.' },
        { title: 'Data Pipeline Setup', desc: 'We build the data pipelines that feed your AI systems — ingesting, cleaning, transforming, and routing data from your databases, APIs, and third-party sources in real time or batch.' },
        { title: 'Authentication & Security', desc: 'Every integration we build uses OAuth2, API key rotation, encrypted transit, and audit logging — ensuring your AI connections are secure and compliant from day one.' },
        { title: 'Real-Time Sync', desc: 'We engineer real-time synchronisation between AI systems and your operational data stores — so your AI is always working from current information, not stale snapshots.' },
        { title: 'Legacy System Bridging', desc: 'We connect modern AI capabilities to legacy systems that lack APIs — using screen scraping, RPA bridges, database connectors, and file-based integration patterns where needed.' },
    ];

    const platforms = [
        { title: 'Salesforce & HubSpot', desc: 'AI-enhanced CRM workflows: lead scoring, email generation, deal analysis, and customer insight surfaced directly inside your sales tools.' },
        { title: 'SAP & Oracle ERP', desc: 'AI integrated into procurement, finance, HR, and supply chain modules — without replacing your core ERP investment.' },
        { title: 'Slack & Microsoft Teams', desc: 'AI assistants deployed inside your team communication platforms — answering questions, summarising threads, and triggering actions from chat.' },
        { title: 'Shopify & WooCommerce', desc: 'AI product recommendations, dynamic pricing, customer segmentation, and support automation for e-commerce platforms.' },
        { title: 'AWS, GCP & Azure', desc: 'Native integrations with cloud AI services, managed model endpoints, and serverless inference pipelines across all major cloud providers.' },
        { title: 'Custom Internal Tools', desc: 'We integrate AI into bespoke internal applications — regardless of tech stack — via REST APIs, GraphQL, or direct database connections.' },
    ];

    const processSteps = [
        { number: '01', title: 'Integration Discovery', desc: 'We map your current system landscape, identify integration points, assess data availability, and define the scope and success criteria for the AI integration.' },
        { number: '02', title: 'API & System Mapping', desc: 'We document every API endpoint, authentication method, data schema, and rate limit involved — building a complete picture before writing integration code.' },
        { number: '03', title: 'Middleware Architecture', desc: 'We design the integration architecture — whether direct API connection, event-driven pipeline, or custom middleware — optimised for reliability, latency, and maintainability.' },
        { number: '04', title: 'Development & Testing', desc: 'We build and test the integration exhaustively — unit tests, integration tests, load tests, and failure scenario simulation — before touching production systems.' },
        { number: '05', title: 'Staging Deployment', desc: 'We deploy to a staging environment that mirrors production, validate end-to-end data flows, and conduct user acceptance testing with your team.' },
        { number: '06', title: 'Production Go-Live & Monitoring', desc: 'We manage the production rollout with rollback capability, then hand over with full documentation, monitoring dashboards, and ongoing support.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">System Integration</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">AI Integration</span> Services
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        We connect AI models and capabilities directly into your existing software stack — CRM, ERP, internal tools, or customer-facing platforms — with minimal disruption and maximum impact.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">Integrate AI Into Your Systems</Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            <section style={{ padding: '60px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
                        {[
                            { value: '40+', label: 'Systems Integrated' },
                            { value: 'REST & GraphQL', label: 'API Support' },
                            { value: 'Zero', label: 'Downtime Migrations' },
                            { value: 'Full', label: 'Documentation Included' },
                        ].map((stat, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px 20px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
                                <div style={{ fontSize: 'clamp(1.6rem, 4vw, 2.2rem)', fontWeight: 900, color: 'var(--teal)', marginBottom: '8px' }}>{stat.value}</div>
                                <div style={{ color: 'var(--silver)', fontSize: '0.95rem' }}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: '80px 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Plug AI In</span>
                        <h2 className="section-title">AI That Works With <span className="accent-text">What You Already Have</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            The biggest barrier to AI adoption in established businesses is not the AI itself — it is the integration. Your existing systems hold the data, workflows, and user interfaces that your team depends on every day. Replacing them is not practical.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID specialises in connecting AI capabilities to the systems you already run — adding intelligence without disruption. Whether you need an LLM integrated into your helpdesk, a predictive model feeding your ERP, or a computer vision system connected to your manufacturing line, we handle the full integration layer.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['No system replacement needed', 'Rollback-safe deployments', 'Encrypted data transit', 'Full API documentation'].map((item, i) => (
                                <div key={i} style={{ padding: '15px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span style={{ fontWeight: 600, color: 'var(--teal)' }}>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section id="services" style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Integration Capabilities</span>
                        <h2 className="section-title">What We Connect <span className="accent-text">and How</span></h2>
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

            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Platforms We Integrate With</span>
                        <h2 className="section-title">AI Into Your <span className="accent-text">Existing Stack</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>We have built integrations across the most common enterprise and SMB platforms — and can connect to any system that exposes an API or database.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '60px' }}>
                        {platforms.map((p, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '25px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h4 style={{ color: 'var(--teal)', marginBottom: '10px' }}>{p.title}</h4>
                                <p style={{ color: 'var(--silver)', fontSize: '0.9rem', marginBottom: 0 }}>{p.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)', padding: 'clamp(40px, 6vw, 60px)', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Ready to <span className="accent-text">Connect AI</span> to Your Business?</h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>We handle the full integration layer — from API mapping to production deployment — so your team can focus on using the AI, not building the plumbing.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Discuss Your Integration</Link>
                    </div>
                </div>
            </section>

            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our AI Integration <span className="accent-text">Process</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', marginTop: '60px' }}>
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
            </section>

            <section id="contact-us" style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px,100%), 1fr))', gap: '80px', alignItems: 'center' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Contact Us</span>
                            <h2 className="section-title">Discuss Your <span className="accent-text">Integration Requirements</span></h2>
                            <p className="section-desc">Tell us which systems you need AI connected to and what the integration should achieve — we will map out the approach.</p>
                        </div>
                        <div className="reveal-up">
                            <div style={{ background: 'var(--bg-surface)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Script id="faq-schema-ai-integration" type="application/ld+json" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "What systems can you integrate AI with?", acceptedAnswer: { "@type": "Answer", text: "We can integrate AI with any system that exposes an API, database, or file interface — including CRMs like Salesforce and HubSpot, ERPs like SAP and Oracle, communication tools like Slack and Teams, e-commerce platforms, cloud services, and fully bespoke internal applications." } }, { "@type": "Question", name: "Will AI integration disrupt our existing workflows?", acceptedAnswer: { "@type": "Answer", text: "No. We build AI integrations alongside your existing systems rather than replacing them. We use staging environments, phased rollouts, and rollback capability to ensure zero disruption to your production operations during integration." } }, { "@type": "Question", name: "Do you handle data transformation between systems?", acceptedAnswer: { "@type": "Answer", text: "Yes. We handle all data transformation required — including format conversion, schema mapping, real-time normalisation, and enrichment — so your AI system receives clean, structured data regardless of the source system's output format." } }, { "@type": "Question", name: "How do you secure AI integrations?", acceptedAnswer: { "@type": "Answer", text: "We implement OAuth2 for authentication, rotate API keys on a scheduled basis, encrypt all data in transit using TLS 1.3, implement audit logging for all AI interactions, and apply role-based access controls to ensure only authorised systems and users can trigger AI operations." } }] }) }} />
            <Footer />
        </>
    );
}
