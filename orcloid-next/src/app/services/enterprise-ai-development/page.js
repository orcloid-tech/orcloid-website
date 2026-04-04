import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'Enterprise AI Development Company | Scalable AI Solutions | ORCLOID',
    description: 'ORCLOID delivers enterprise-grade AI solutions built for scale — from intelligent document processing and predictive analytics to AI-powered workflow automation for large organisations.',
    keywords: 'enterprise AI development, enterprise AI solutions, AI for enterprises, large scale AI, AI automation, intelligent automation',
    alternates: { canonical: '/services/enterprise-ai-development' },
};

export default function EnterpriseAiDevelopment() {
    const services = [
        { title: 'Intelligent Document Processing', desc: 'We automate extraction, classification, and validation of data from invoices, contracts, forms, and reports — cutting manual processing costs by up to 80%.' },
        { title: 'Predictive Analytics & Forecasting', desc: 'We build ML models that forecast demand, revenue, churn, equipment failure, and operational risk — giving decision-makers the intelligence to act before problems arise.' },
        { title: 'AI-Powered Workflow Automation', desc: 'We replace multi-step manual processes with intelligent automation pipelines that route, approve, flag, and complete tasks based on context — not just rules.' },
        { title: 'Natural Language Processing', desc: 'We deploy NLP systems for contract analysis, sentiment monitoring, regulatory document scanning, and knowledge extraction from unstructured text at enterprise scale.' },
        { title: 'Decision Intelligence', desc: 'We build AI-assisted decision systems that combine your proprietary data with ML models to surface recommendations, flag anomalies, and support high-stakes choices with explainability.' },
        { title: 'Fraud Detection & Risk Scoring', desc: 'We develop real-time fraud detection and risk scoring engines that analyse transactions, user behaviour, and contextual signals to flag suspicious activity before losses occur.' },
        { title: 'Knowledge Management AI', desc: 'We build enterprise knowledge bases powered by RAG and semantic search — enabling employees to instantly surface accurate information from thousands of internal documents.' },
        { title: 'AI Governance & Compliance', desc: 'We design AI systems with audit trails, explainability layers, bias monitoring, and role-based access controls to meet enterprise governance and regulatory requirements.' },
    ];

    const industries = [
        { title: 'Financial Services', desc: 'Fraud detection, credit risk scoring, regulatory compliance automation, and intelligent customer service for banks and insurance companies.' },
        { title: 'Healthcare & Pharma', desc: 'Clinical documentation automation, drug discovery support, patient outcome prediction, and operational efficiency for health systems.' },
        { title: 'Legal & Compliance', desc: 'Contract analysis, regulatory change monitoring, due diligence automation, and compliance Q&A systems for law firms and corporate legal teams.' },
        { title: 'Manufacturing', desc: 'Predictive maintenance, quality control automation, supply chain optimisation, and production planning intelligence for manufacturers.' },
        { title: 'Logistics & Supply Chain', desc: 'Demand forecasting, route optimisation, warehouse automation, and real-time supply chain visibility for logistics operators.' },
        { title: 'Government & Public Sector', desc: 'Document processing automation, citizen service AI, policy analysis, and fraud detection for public sector organisations.' },
    ];

    const processSteps = [
        { number: '01', title: 'Enterprise Discovery & Audit', desc: 'We conduct a thorough assessment of your existing systems, data assets, workflows, and business objectives to identify the highest-value AI opportunities.' },
        { number: '02', title: 'Solution Architecture', desc: 'We design a scalable, secure AI architecture that integrates with your existing enterprise systems — defining data flows, model infrastructure, and governance controls.' },
        { number: '03', title: 'Compliance & Security Review', desc: 'We apply enterprise security standards — encryption, role-based access, audit logging, and data residency controls — before a single model is trained.' },
        { number: '04', title: 'Build & Integration', desc: 'We build the AI solution and integrate it with your ERP, CRM, data warehouse, and internal tools — with minimal disruption to existing operations.' },
        { number: '05', title: 'Pilot & Validation', desc: 'We deploy to a controlled pilot group, measure business impact against predefined KPIs, and iterate until results meet enterprise acceptance criteria.' },
        { number: '06', title: 'Full Rollout & Support', desc: 'We manage the full production rollout, provide ongoing model monitoring, and offer SLA-backed support to keep your enterprise AI performing reliably.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Enterprise Scale</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">Enterprise AI Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        We build AI systems engineered for enterprise demands — high data volumes, complex integrations, strict security requirements, and measurable business outcomes.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">Discuss Your Enterprise AI Project</Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            <section style={{ padding: '60px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
                        {[
                            { value: 'Fortune 500', label: 'Ready Architecture' },
                            { value: 'SOC 2', label: 'Compliant Builds' },
                            { value: '10M+', label: 'Records Processed' },
                            { value: '99.9%', label: 'Uptime SLA' },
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
                        <span className="section-tag">Built for Scale</span>
                        <h2 className="section-title">AI That Performs at <span className="accent-text">Enterprise Demand</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Enterprise AI is categorically different from startup AI. The data volumes are larger, the compliance requirements are stricter, the integration landscape is more complex, and the cost of failure is higher. Generic AI tools built for SMBs do not scale to enterprise environments without significant engineering work.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID designs enterprise AI with those constraints as a starting point — not an afterthought. We build systems that process millions of records, integrate with SAP, Oracle, and Salesforce, and carry the security and audit controls that enterprise IT and legal teams require.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Enterprise-grade security', 'Legacy system integration', 'Full audit trails', 'SLA-backed support'].map((item, i) => (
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
                        <span className="section-tag">Capabilities</span>
                        <h2 className="section-title">Enterprise AI <span className="accent-text">Solutions We Build</span></h2>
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
                        <span className="section-tag">Industries</span>
                        <h2 className="section-title">Enterprise AI Across <span className="accent-text">Every Sector</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>We bring sector-specific domain knowledge to every engagement — understanding the compliance landscape, data characteristics, and operational constraints unique to your industry.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '60px' }}>
                        {industries.map((ind, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '25px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h4 style={{ color: 'var(--teal)', marginBottom: '10px' }}>{ind.title}</h4>
                                <p style={{ color: 'var(--silver)', fontSize: '0.9rem', marginBottom: 0 }}>{ind.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)', padding: 'clamp(40px, 6vw, 60px)', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Ready to Scale AI Across <span className="accent-text">Your Organisation?</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Enterprise AI built to your security standards, integrated with your systems, and measured against your business outcomes.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Start the Conversation</Link>
                    </div>
                </div>
            </section>

            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our Enterprise AI <span className="accent-text">Delivery Process</span></h2>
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

            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '1000px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">The Orcloid Advantage</span>
                        <h2 className="section-title">Why Choose ORCLOID for <span className="accent-text">Enterprise AI?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>Enterprise AI projects fail when vendors underestimate the integration complexity, security requirements, or change management challenge. ORCLOID treats all three as first-class concerns — delivering AI that your IT team can govern, your legal team can sign off on, and your business users will actually adopt.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Talk to Our Enterprise AI Team</Link>
                    </div>
                </div>
            </section>

            <section id="contact-us" style={{ padding: '100px 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px,100%), 1fr))', gap: '80px', alignItems: 'center' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Contact Us</span>
                            <h2 className="section-title">Discuss Your <span className="accent-text">Enterprise AI Project</span></h2>
                            <p className="section-desc">Tell us about your organisation and objectives — we will outline the right approach and what success looks like.</p>
                        </div>
                        <div className="reveal-up">
                            <div style={{ background: 'var(--bg-surface)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Script id="faq-schema-enterprise-ai" type="application/ld+json" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "What makes AI development 'enterprise grade'?", acceptedAnswer: { "@type": "Answer", text: "Enterprise-grade AI means security controls (encryption, role-based access, audit logs), compliance with industry regulations, scalability to handle millions of records, integration with existing enterprise systems like SAP and Salesforce, SLA guarantees, and explainability features that satisfy governance and legal requirements." } }, { "@type": "Question", name: "How do you handle data security in enterprise AI projects?", acceptedAnswer: { "@type": "Answer", text: "We offer on-premise and private cloud deployment options, use encrypted data pipelines, enforce role-based access control, never share client data with third-party training services, and can work within your existing data governance policies and security perimeter." } }, { "@type": "Question", name: "Can enterprise AI integrate with SAP, Salesforce, or Oracle?", acceptedAnswer: { "@type": "Answer", text: "Yes. We build custom integrations with SAP, Salesforce, Oracle, Microsoft Dynamics, and other enterprise platforms via REST APIs, webhooks, and custom middleware — ensuring your AI solution works within your existing technology stack without requiring replacement of core systems." } }, { "@type": "Question", name: "What is the typical ROI of enterprise AI?", acceptedAnswer: { "@type": "Answer", text: "ROI varies by use case, but intelligent document processing typically reduces manual processing costs by 60-80%, predictive maintenance reduces unplanned downtime by 20-40%, and AI-powered customer service can reduce support costs by 30-50%. We establish measurable KPIs at the start of every project and track them through delivery." } }] }) }} />
            <Footer />
        </>
    );
}
