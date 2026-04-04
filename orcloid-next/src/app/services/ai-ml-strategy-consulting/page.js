import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'AI/ML Strategy Consulting | Build Your AI Roadmap | ORCLOID',
    description: 'ORCLOID helps organisations define a structured AI and machine learning strategy — identifying the highest-value use cases, assessing data readiness, and creating a phased implementation roadmap.',
    keywords: 'AI ML strategy consulting, machine learning strategy, AI strategy roadmap, AI transformation, ML consulting, artificial intelligence strategy',
    alternates: { canonical: '/services/ai-ml-strategy-consulting' },
};

export default function AiMlStrategyConsulting() {
    const services = [
        { title: 'AI Maturity Assessment', desc: 'We evaluate your organisation across five dimensions — data, infrastructure, talent, governance, and use case clarity — to establish an honest baseline for your AI journey.' },
        { title: 'Use Case Identification & Scoring', desc: 'We run structured workshops to surface AI opportunities across your business and score them against feasibility, data availability, business impact, and implementation risk.' },
        { title: 'Data & Infrastructure Audit', desc: 'We assess the quality, volume, and accessibility of your data assets, and evaluate whether your current infrastructure can support the AI systems you want to build.' },
        { title: 'ML Model Feasibility Studies', desc: 'For high-priority use cases, we conduct rapid feasibility studies — assessing whether sufficient labelled data exists, what model architecture is appropriate, and what performance is achievable.' },
        { title: 'Build vs Buy vs Partner Analysis', desc: 'We help you make the right sourcing decision for each use case — analysing the trade-offs between building custom AI, buying off-the-shelf tools, or partnering with AI vendors.' },
        { title: 'AI Team Structure Advisory', desc: 'We advise on how to structure your internal AI capability — what roles to hire, what to outsource, and how to build a team that can sustain AI programmes long-term.' },
        { title: 'Risk & Ethics Assessment', desc: 'We identify regulatory, reputational, and ethical risks associated with your planned AI use cases and recommend governance controls to mitigate them before development begins.' },
        { title: 'Phased Implementation Roadmap', desc: 'We produce a written, prioritised AI roadmap with timelines, resource estimates, technology recommendations, and defined success metrics for each phase.' },
    ];

    const deliverables = [
        { title: 'AI Maturity Report', desc: 'A scored assessment of your organisation across all five AI maturity dimensions, benchmarked against industry peers.' },
        { title: 'Prioritised Use Case Backlog', desc: 'A ranked list of AI opportunities with feasibility scores, business case estimates, and recommended sequencing.' },
        { title: 'Data Architecture Recommendations', desc: 'A gap analysis of your current data infrastructure with specific recommendations for closing critical gaps.' },
        { title: 'Technology Stack Blueprint', desc: 'A recommended technology stack for your AI programme — including modelling frameworks, MLOps tools, and cloud services.' },
        { title: 'Implementation Roadmap', desc: 'A phased 12–18 month roadmap with milestones, dependencies, team requirements, and estimated budgets per initiative.' },
        { title: 'Executive Presentation Deck', desc: 'A board-ready summary of findings and recommendations — structured for executive sign-off and investment approval.' },
    ];

    const processSteps = [
        { number: '01', title: 'Stakeholder Interviews', desc: 'We conduct structured interviews with leadership, operations, IT, and data teams to understand business objectives, pain points, and existing technology constraints.' },
        { number: '02', title: 'Systems & Data Audit', desc: 'We map your current data landscape — sources, quality, volumes, and accessibility — and evaluate your infrastructure\'s readiness to support AI at scale.' },
        { number: '03', title: 'Use Case Workshop', desc: 'We facilitate a structured ideation and scoring session with your team to surface AI opportunities, align on priorities, and build organisational buy-in for the roadmap.' },
        { number: '04', title: 'Feasibility Scoring', desc: 'We score each prioritised use case against a consistent framework — data readiness, technical complexity, business impact, and time to value — to create an objective ranking.' },
        { number: '05', title: 'Roadmap Design', desc: 'We synthesise all findings into a phased implementation roadmap — sequencing initiatives by value and feasibility, with resource plans and milestone definitions for each phase.' },
        { number: '06', title: 'Presentation & Handover', desc: 'We present findings to your leadership team, answer questions, and provide all written deliverables — along with an optional transition to implementation if you choose to proceed with ORCLOID.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Strategic Planning</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">AI/ML Strategy</span> Consulting
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        We help organisations cut through the AI noise and build a practical, prioritised strategy — grounded in real data, real constraints, and measurable business outcomes.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">Book a Strategy Session</Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            <section style={{ padding: '60px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
                        {[
                            { value: '4-Week', label: 'Structured Engagement' },
                            { value: 'Scored', label: 'Use Case Framework' },
                            { value: 'Data', label: 'Readiness Scoring' },
                            { value: 'Board-Ready', label: 'Deliverables' },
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
                        <span className="section-tag">Strategy Before Code</span>
                        <h2 className="section-title">Know Where AI Will <span className="accent-text">Deliver Before You Build</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Most failed AI projects share a common root cause: they started building before they knew what to build. Organisations invest in data science teams and infrastructure, only to discover their data is not ready, their use cases are not feasible, or the AI they built doesn't connect to a real business problem.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID's AI/ML strategy consulting gives you the clarity to invest confidently — knowing exactly which use cases to pursue first, what data you need to get there, and how to sequence your AI programme for maximum return at minimum risk.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Vendor-neutral advice', 'Executive-ready outputs', 'Feasibility-first approach', 'Transition to build'].map((item, i) => (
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
                        <span className="section-tag">Strategy Workstreams</span>
                        <h2 className="section-title">What We Cover in Your <span className="accent-text">AI Strategy</span></h2>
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
                        <span className="section-tag">What You Get</span>
                        <h2 className="section-title">Strategy <span className="accent-text">Deliverables</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>Every engagement produces tangible, written outputs your team can act on immediately — not slides full of generic AI advice.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '60px' }}>
                        {deliverables.map((d, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '25px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h4 style={{ color: 'var(--teal)', marginBottom: '10px' }}>{d.title}</h4>
                                <p style={{ color: 'var(--silver)', fontSize: '0.9rem', marginBottom: 0 }}>{d.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)', padding: 'clamp(40px, 6vw, 60px)', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Ready to Build Your <span className="accent-text">AI Roadmap?</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>In four weeks, you will have a clear, prioritised, and executable AI strategy — not a generic framework.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Book a Strategy Session</Link>
                    </div>
                </div>
            </section>

            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our Strategy <span className="accent-text">Engagement Process</span></h2>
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
                            <h2 className="section-title">Start Your <span className="accent-text">AI Strategy Engagement</span></h2>
                            <p className="section-desc">Tell us about your organisation and where you want AI to take you — we will scope the right engagement.</p>
                        </div>
                        <div className="reveal-up">
                            <div style={{ background: 'var(--bg-surface)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Script id="faq-schema-ai-strategy" type="application/ld+json" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "Who is AI/ML strategy consulting for?", acceptedAnswer: { "@type": "Answer", text: "AI strategy consulting is designed for CTOs, heads of product, and operations leaders in organisations that want to adopt AI but are unsure which use cases to prioritise, whether their data is ready, or how to sequence their AI investments for maximum return." } }, { "@type": "Question", name: "What is the output of a strategy engagement?", acceptedAnswer: { "@type": "Answer", text: "You receive a written AI strategy document that includes an AI maturity assessment, a prioritised use case backlog with feasibility scores, a data and infrastructure gap analysis, a technology stack recommendation, a phased 12-18 month implementation roadmap with budgets and timelines, and an executive presentation deck." } }, { "@type": "Question", name: "Do you implement the strategy after consulting?", acceptedAnswer: { "@type": "Answer", text: "Yes. ORCLOID offers a seamless transition from strategy to execution — the same team that defined your roadmap can build the first use cases, ensuring no knowledge transfer loss and full continuity between planning and delivery." } }, { "@type": "Question", name: "How is AI/ML strategy consulting different from AI consulting?", acceptedAnswer: { "@type": "Answer", text: "AI/ML strategy consulting is specifically focused on planning, prioritisation, and roadmap creation — it is the upstream step before any development begins. AI consulting can include hands-on technical advisory, vendor evaluation, and architecture guidance during an active build. Strategy consulting comes first; AI consulting supports the build phase." } }] }) }} />
            <Footer />
        </>
    );
}
