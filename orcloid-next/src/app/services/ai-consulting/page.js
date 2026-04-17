import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'AI Consulting Services | AI Strategy & Roadmap | ORCLOID',
    description: 'ORCLOID\'s AI consulting services help businesses identify high-value AI opportunities, build a practical AI strategy, and execute with confidence — from pilot to production.',
    keywords: 'AI consulting, AI strategy consulting, AI consulting company, AI advisory, AI roadmap, artificial intelligence consulting',
    alternates: {
        canonical: '/services/ai-consulting',
    },
};

export default function AiConsulting() {
    const services = [
        {
            title: 'AI Opportunity Assessment',
            desc: 'We analyse your existing processes, data assets, and competitive landscape to identify where AI can deliver the highest measurable return — prioritised by impact and feasibility.'
        },
        {
            title: 'Technology Stack Evaluation',
            desc: 'We review your current technology stack and assess which AI tools, frameworks, and platforms align best with your architecture, team capabilities, and budget.'
        },
        {
            title: 'Data Readiness Audit',
            desc: 'We evaluate the quality, availability, and structure of your data to determine what is ready for AI today and what needs to be addressed before model development begins.'
        },
        {
            title: 'Build vs Buy Analysis',
            desc: 'We help you decide when to build custom AI solutions and when to adopt existing platforms — balancing cost, control, and time-to-value for each use case.'
        },
        {
            title: 'AI Roadmap Development',
            desc: 'We produce a structured, time-phased roadmap that sequences your AI initiatives logically — from quick wins through to transformative long-term projects.'
        },
        {
            title: 'Proof of Concept Design',
            desc: 'We scope and design low-risk proof-of-concept projects that validate AI assumptions before committing to full development budgets.'
        },
        {
            title: 'Vendor Selection Support',
            desc: 'We guide you through evaluating and selecting AI vendors, tools, and cloud providers — with no commercial bias, so recommendations serve your interests alone.'
        },
        {
            title: 'Change Management Advisory',
            desc: 'We advise on the organisational and cultural changes required for successful AI adoption, including team structure, governance, and stakeholder communication.'
        }
    ];

    const deliverables = [
        {
            title: 'AI Audit Report',
            desc: 'A comprehensive written assessment of your current AI readiness, data quality, and technology landscape with clear findings and recommendations.'
        },
        {
            title: 'Prioritised Use Case List',
            desc: 'A ranked backlog of AI use cases scored by business impact, data availability, and implementation complexity — ready to feed directly into your planning cycle.'
        },
        {
            title: 'Technology Recommendations',
            desc: 'Specific, justified recommendations for AI models, frameworks, cloud platforms, and tooling that fit your requirements and existing architecture.'
        },
        {
            title: 'Data Strategy Plan',
            desc: 'A practical plan for closing data gaps, improving data quality, and building the pipelines needed to support your target AI use cases.'
        },
        {
            title: 'Implementation Roadmap',
            desc: 'A phased, time-bound roadmap with milestones, resource requirements, and success metrics for each AI initiative across a 6–18 month horizon.'
        },
        {
            title: 'Team Upskilling Plan',
            desc: 'A targeted plan to build internal AI capability — covering training, hiring, and tooling recommendations to make your team self-sufficient over time.'
        }
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Initial Discovery Call',
            desc: 'We start with a structured discovery session to understand your business model, strategic goals, existing technology, and the challenges you are trying to solve with AI.'
        },
        {
            number: '02',
            title: 'Business & Data Audit',
            desc: 'Our consultants conduct a thorough audit of your operations, data assets, and current tooling to establish a clear baseline before making any recommendations.'
        },
        {
            number: '03',
            title: 'Use Case Prioritisation',
            desc: 'We identify and score AI use cases across your business, ranking them by value, feasibility, and strategic fit to give you a clear view of where to invest first.'
        },
        {
            number: '04',
            title: 'Strategy Workshop',
            desc: 'We run a focused workshop with your leadership and technical teams to align on priorities, validate findings, and shape the strategic direction for your AI programme.'
        },
        {
            number: '05',
            title: 'Roadmap Delivery',
            desc: 'We deliver the final AI strategy pack — including the written roadmap, use case backlog, technology recommendations, data strategy, and pilot project plan.'
        },
        {
            number: '06',
            title: 'Ongoing Advisory Support',
            desc: 'For clients who need continued guidance, we offer monthly advisory retainers to support execution, answer questions, and adjust the roadmap as your situation evolves.'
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
                    <div className="hero-badge reveal-up">Strategy & Advisory</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">AI Consulting</span> Services
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        We help businesses cut through AI hype, identify real opportunities, and build a practical roadmap for AI adoption — grounded in your data, your workflows, and your goals.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Book an AI Consultation
                        </Link>
                    </div>
                </div>
            </section>

            <StatsBar stats={[
                { value: '50+', label: 'AI Audits Completed' },
                { value: '3–6 Week', label: 'Engagement' },
                { value: 'ROI-Focused', label: 'Strategy' },
                { value: 'Vendor-Neutral', label: 'Advice' },
            ]} />

            {/* Intro Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Clarity Before Code</span>
                        <h2 className="section-title">AI Strategy that <span className="accent-text">Drives Real Results</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Most businesses know AI matters but struggle to determine where to start, what to build, and how to make the business case internally. Without a clear strategy, AI initiatives stall, budgets are wasted, and teams lose confidence in the technology.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID's AI consulting service gives you the clarity you need to move forward with confidence. We combine rigorous business analysis with deep technical expertise to produce an actionable AI roadmap — one that is grounded in your specific data, processes, and commercial objectives rather than generic frameworks or vendor agendas.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Vendor-neutral advice', 'ROI-focused analysis', 'Actionable roadmaps', 'Reduced AI risk'].map((item, i) => (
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
                        <span className="section-tag">Consulting Expertise</span>
                        <h2 className="section-title">AI Consulting <span className="accent-text">Services</span> We Provide</h2>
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

            {/* Deliverables Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">What You Receive</span>
                        <h2 className="section-title">Consulting <span className="accent-text">Deliverables & Outcomes</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Every engagement produces concrete, documented outputs your team can act on immediately — not slide decks full of generic advice.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '60px' }}>
                        {deliverables.map((item, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '25px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)', transition: 'transform 0.3s ease' }}>
                                <h4 style={{ color: 'var(--teal)', marginBottom: '10px' }}>{item.title}</h4>
                                <p style={{ color: 'var(--silver)', fontSize: '0.9rem', marginBottom: 0 }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section style={{ padding: '80px 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{
                        background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)',
                        padding: 'clamp(30px, 5vw, 60px)',
                        borderRadius: '32px',
                        textAlign: 'center',
                        border: '1px solid var(--glass-border)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                    }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Ready to Build Your <span className="accent-text">AI Strategy?</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Get a vendor-neutral AI roadmap built around your business — not a vendor's sales pitch.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Book an AI Consultation
                        </Link>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our AI Consulting <span className="accent-text">Engagement Process</span></h2>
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
                        <h2 className="section-title">Why Partner with Us for <span className="accent-text">AI Consulting?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID brings together business strategy and deep technical knowledge in a way that most consulting firms cannot. Our consultants have hands-on experience building and deploying AI systems — so the roadmaps we produce are grounded in engineering reality, not theoretical frameworks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            We are vendor-neutral by design, which means our recommendations are made in your interest alone. Whether the right answer is a commercial SaaS tool, an open-source model, or a fully custom build, we will tell you the truth — and then help you execute it.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Talk to Our Consultants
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
                            <h2 className="section-title">Start Your <span className="accent-text">AI Consulting Engagement</span></h2>
                            <p className="section-desc">Tell us about your business and your AI ambitions — we will get back to you within one business day to arrange an initial discovery call.</p>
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
                id="faq-schema-ai-consulting"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "What does an AI consulting engagement include?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "An AI consulting engagement with ORCLOID includes an audit of your current systems and data, identification and prioritisation of AI use cases, technology and vendor recommendations, and a written implementation roadmap with a pilot project plan."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How long does AI consulting take?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "A full audit and strategy engagement typically takes 3–6 weeks from kickoff to final delivery. For clients who need continued support after the roadmap is delivered, we offer ongoing advisory on a monthly retainer basis."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Do you recommend specific AI vendors?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Yes, but we are vendor-neutral. Our recommendations are based entirely on your requirements, existing architecture, and budget — not on commercial partnerships or reseller agreements with any platform or vendor."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "What is the output of an AI consulting project?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "You receive a written AI roadmap, a prioritised use case backlog, technology stack recommendations, a data strategy plan, and a scoped pilot project plan — all documented and ready for your team to act on."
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
