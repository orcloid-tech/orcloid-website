import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'Adaptive AI Development | Self-Learning AI Systems | ORCLOID',
    description: 'ORCLOID builds adaptive AI systems that continuously learn from new data, adjust to changing conditions, and improve performance over time — without constant manual retraining.',
    keywords: 'adaptive AI development, self-learning AI, online learning AI, continuous learning AI, adaptive machine learning, dynamic AI systems',
    alternates: { canonical: '/services/adaptive-ai-development' },
};

export default function AdaptiveAiDevelopment() {
    const services = [
        { title: 'Online Learning Systems', desc: 'We build AI models that update their parameters incrementally as new data arrives — eliminating expensive full retraining cycles while keeping the model current.' },
        { title: 'Concept Drift Detection', desc: 'We implement statistical drift monitors that detect when the relationship between inputs and outputs has shifted — triggering alerts or automatic retraining before accuracy degrades.' },
        { title: 'Automated Retraining Pipelines', desc: 'We engineer end-to-end retraining pipelines that activate on drift signals, train on fresh data, validate against holdout sets, and promote new models — automatically.' },
        { title: 'A/B Model Testing', desc: 'We run shadow deployments and champion-challenger experiments that compare new model versions against production baselines before full rollout — reducing deployment risk.' },
        { title: 'Feedback Loop Integration', desc: 'We connect real-world outcomes back into your training pipeline — so user corrections, ground truth labels, and business outcomes continuously improve model quality.' },
        { title: 'Reinforcement Learning', desc: 'We develop RL-based systems that learn optimal policies through interaction — for dynamic pricing, resource allocation, recommendation ranking, and sequential decision problems.' },
        { title: 'Multi-Armed Bandit Optimisation', desc: 'We implement bandit algorithms for real-time A/B testing and content personalisation — continuously allocating traffic to the best-performing variant as evidence accumulates.' },
        { title: 'Performance Monitoring', desc: 'We instrument every adaptive AI system with real-time dashboards tracking accuracy, drift metrics, prediction distributions, and business KPIs — giving full visibility into model health.' },
    ];

    const useCases = [
        { title: 'Personalisation Engines', desc: 'Recommendation systems that adapt to individual user behaviour in real time — growing more accurate with every interaction.' },
        { title: 'Dynamic Pricing Systems', desc: 'Pricing models that adjust to real-time demand signals, competitor prices, and inventory levels — maximising revenue automatically.' },
        { title: 'Fraud Detection', desc: 'Fraud models that adapt to new attack patterns as they emerge — staying ahead of evolving fraud tactics without manual rule updates.' },
        { title: 'Demand Forecasting', desc: 'Forecasting systems that incorporate recent sales data, seasonal signals, and market events — recalibrating continuously as conditions shift.' },
        { title: 'Recommendation Systems', desc: 'Content and product recommenders that learn from user feedback in real time — keeping recommendations relevant as preferences and catalogue evolve.' },
        { title: 'Predictive Maintenance', desc: 'Equipment health models that adapt to changing operating conditions, sensor drift, and new failure modes — maintaining accuracy over long equipment lifespans.' },
    ];

    const processSteps = [
        { number: '01', title: 'Baseline Model Deployment', desc: 'We start with a well-performing baseline model and instrument it fully — logging predictions, features, and outcomes from day one to build the foundation for continuous learning.' },
        { number: '02', title: 'Data Pipeline & Feedback Setup', desc: 'We build the data infrastructure that streams new observations and ground truth labels back to the training system — ensuring fresh, labelled data is always available.' },
        { number: '03', title: 'Drift Monitoring Configuration', desc: 'We configure statistical monitors for feature drift, prediction drift, and outcome drift — with configurable sensitivity thresholds and alerting tied to your business risk tolerance.' },
        { number: '04', title: 'Retraining Trigger Rules', desc: 'We define the conditions under which retraining is triggered — whether time-based, drift-based, or volume-based — balancing model freshness with compute cost.' },
        { number: '05', title: 'Evaluation & Promotion Gates', desc: 'Every retrained model must pass automated evaluation gates — accuracy thresholds, fairness checks, and business metric tests — before it can be promoted to production.' },
        { number: '06', title: 'Continuous Improvement Cycle', desc: 'With monitoring, retraining, and evaluation automated, your AI system enters a continuous improvement loop — getting sharper over time with minimal human intervention.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Continuous Learning</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">Adaptive AI Development</span>
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        We build AI systems that don't stay static — they learn from new data, adapt to changing patterns, and improve autonomously over time, keeping your competitive edge sharp.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">Build an Adaptive AI System</Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            <section style={{ padding: '60px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
                        {[
                            { value: 'Continuous', label: 'Model Updates' },
                            { value: 'Built-In', label: 'Drift Detection' },
                            { value: 'Automated', label: 'Retraining Pipelines' },
                            { value: 'MLOps', label: 'Production Grade' },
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
                        <span className="section-tag">Always Improving</span>
                        <h2 className="section-title">AI That Gets Better <span className="accent-text">Automatically</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Most AI systems are built once, deployed, and left to gradually degrade as the world around them changes. Product catalogues evolve, user behaviour shifts, fraud patterns mutate, and supply chains fluctuate — but the model stays frozen, its accuracy silently eroding.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            Adaptive AI changes this. ORCLOID builds systems with continuous learning infrastructure built in — drift monitoring, automated retraining pipelines, and evaluation gates — so your AI stays current without requiring a data science team to intervene every time the world changes.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Automatic drift detection', 'No manual retraining', 'Champion-challenger testing', 'Full MLOps instrumentation'].map((item, i) => (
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
                        <h2 className="section-title">Adaptive AI <span className="accent-text">Components We Build</span></h2>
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
                        <span className="section-tag">Use Cases</span>
                        <h2 className="section-title">Where Adaptive AI <span className="accent-text">Wins</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>Any domain where data distributions shift over time — which is virtually every real-world business problem — benefits from adaptive AI.</p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '60px' }}>
                        {useCases.map((uc, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '25px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h4 style={{ color: 'var(--teal)', marginBottom: '10px' }}>{uc.title}</h4>
                                <p style={{ color: 'var(--silver)', fontSize: '0.9rem', marginBottom: 0 }}>{uc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)', padding: 'clamp(40px, 6vw, 60px)', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Ready for AI That <span className="accent-text">Keeps Getting Better?</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Stop manually retraining models. Let us build adaptive AI infrastructure that improves itself.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Build Adaptive AI</Link>
                    </div>
                </div>
            </section>

            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our Adaptive AI <span className="accent-text">Development Process</span></h2>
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
                            <h2 className="section-title">Discuss Your <span className="accent-text">Adaptive AI Project</span></h2>
                            <p className="section-desc">Tell us about your current models and the data environment they operate in — we will design the right continuous learning architecture.</p>
                        </div>
                        <div className="reveal-up">
                            <div style={{ background: 'var(--bg-surface)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Script id="faq-schema-adaptive-ai" type="application/ld+json" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "What is adaptive AI?", acceptedAnswer: { "@type": "Answer", text: "Adaptive AI refers to AI systems that continuously update their parameters, behaviours, or strategies based on new data and feedback — rather than remaining static after initial training. This allows the system to maintain accuracy as the real-world data distribution changes over time." } }, { "@type": "Question", name: "How is adaptive AI different from regular machine learning?", acceptedAnswer: { "@type": "Answer", text: "Traditional machine learning models are trained once and deployed as static systems. Adaptive AI includes infrastructure for monitoring model performance, detecting when accuracy degrades due to data drift, and automatically retraining or updating the model — keeping it accurate without manual intervention." } }, { "@type": "Question", name: "What is concept drift and why does it matter?", acceptedAnswer: { "@type": "Answer", text: "Concept drift occurs when the statistical relationship between input features and target outputs changes over time — for example, fraud patterns evolving, user preferences shifting, or economic conditions changing. Without drift detection, model accuracy silently degrades. Adaptive AI systems detect this automatically and trigger corrective retraining." } }, { "@type": "Question", name: "What infrastructure is needed for adaptive AI?", acceptedAnswer: { "@type": "Answer", text: "Adaptive AI requires a live data pipeline feeding new labelled observations, a model registry for versioning, drift monitoring tools (like Evidently or custom statistical monitors), automated retraining triggers, evaluation gates, and a champion-challenger framework for safe model promotion. ORCLOID builds all of this as part of the engagement." } }] }) }} />
            <Footer />
        </>
    );
}
