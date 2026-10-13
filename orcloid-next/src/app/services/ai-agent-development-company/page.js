import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'AI Agent Development Company | AI Agent Solutions',
    description: 'ORCLOID is a leading AI agent development company delivering smart, custom AI solutions with skilled developers to automate processes and support business growth.',
    keywords: 'ai agent development, ai agent development company, ai agent development solutions',
    alternates: {
        canonical: '/services/ai-agent-development-company',
    },
};

export default function AiAgentDevelopment() {
    const services = [
        {
            title: 'Custom AI Agent Development',
            desc: 'We design and develop AI agents based on your exact business needs. From planning to deployment, we handle the complete process and deliver a solution ready for real-time use in your operations.'
        },
        {
            title: 'Conversational AI (Chatbots & Virtual Assistants)',
            desc: 'We build and implement AI-powered chatbots and virtual assistants that can interact with your customers, answer queries, and support business tasks across web and mobile platforms.'
        },
        {
            title: 'Multi-Agent System Development',
            desc: 'We create and deploy multiple AI agents that work together to manage complex workflows. Each agent is designed with a specific role to improve efficiency and task coordination.'
        },
        {
            title: 'Workflow Automation with AI Agents',
            desc: 'We develop AI agents that automate repetitive and time-consuming tasks. Our team ensures smooth implementation so your business processes run faster with minimal manual effort.'
        },
        {
            title: 'AI Agent Integration with Enterprise Systems',
            desc: 'We integrate AI agents into your existing systems such as CRM, ERP, and other business tools, ensuring they work seamlessly within your current environment.'
        },
        {
            title: 'LLM Fine-Tuning & Custom Model Development',
            desc: 'We train and fine-tune AI models using your business data to improve accuracy and relevance, then implement them into your workflows for better performance.'
        },
        {
            title: 'Retrieval-Augmented Generation (RAG) Implementation',
            desc: 'We build and deploy RAG-based AI agents that fetch and use real-time or internal data to provide accurate and context-aware responses.'
        },
        {
            title: 'AI Agent Testing, Deployment & Support',
            desc: 'We take care of testing, deployment, and post-launch support. Our team ensures your AI agents run smoothly, perform consistently, and continue to improve over time.'
        }
    ];

    const agentTypes = [
        {
            title: 'Simple Reflex Agents',
            desc: 'We develop rule-based agents that operate on condition–action logic, enabling low-latency responses for deterministic environments and high-throughput automation.'
        },
        {
            title: 'Model-Based Reflex Agents',
            desc: 'We implement agents with internal state representations to handle partially observable environments, improving decision accuracy in dynamic scenarios.'
        },
        {
            title: 'Goal-Based Agents',
            desc: 'We design agents that use search and planning algorithms to evaluate multiple action paths and achieve defined objectives efficiently.'
        },
        {
            title: 'Utility-Based Agents',
            desc: 'We build agents with utility functions that optimize decision-making by evaluating trade-offs and selecting actions that maximize overall outcomes.'
        },
        {
            title: 'Learning Agents',
            desc: 'We develop agents powered by machine learning models that continuously learn from data, improving performance through feedback and adaptation.'
        },
        {
            title: 'Multi-Agent Systems',
            desc: 'We implement distributed agent architectures where multiple agents communicate and collaborate to solve complex, large-scale problems.'
        }
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Requirement Understanding',
            desc: 'We start by discussing your business goals, challenges, and expectations. This helps us clearly define what the AI agent needs to do and how it should support your workflow.'
        },
        {
            number: '02',
            title: 'Planning and Approach Selection',
            desc: 'Our team studies your requirements and selects the right technologies, tools, and methods. We plan a clear roadmap to ensure the development process moves in the right direction.'
        },
        {
            number: '03',
            title: 'Design',
            desc: 'We design the structure and working model of the AI agent. This includes defining features, user interactions, and how the system will function within your business setup.'
        },
        {
            number: '04',
            title: 'Development and Implementation',
            desc: 'We build the AI agent using suitable frameworks and integrate it into your system. At this stage, we ensure the solution is ready to handle real tasks and adapt to your workflow.'
        },
        {
            number: '05',
            title: 'Testing and Validation',
            desc: 'We check the AI agent thoroughly to make sure it performs as expected. Our team fixes any issues and verifies that the system meets your requirements before launch.'
        },
        {
            number: '06',
            title: 'Deployment and Continuous Support',
            desc: 'After testing, we deploy the AI agent into your environment. We also provide ongoing support, updates, and improvements to keep the system running smoothly as your business grows.'
        }
    ];

    const capabilities = [
        { title: 'Automated Customer Support', desc: 'We develop AI agents that manage customer queries, provide instant responses, and assist users at any time. These agents help improve response time and maintain consistent support across channels.' },
        { title: 'Personalized Recommendations', desc: 'Our AI agents analyze user behavior, preferences, and past interactions to suggest relevant products, services, or content. This helps increase user engagement and conversions.' },
        { title: 'Business Analysis & Decision Support', desc: 'We build AI agents that process large volumes of data to identify patterns, generate insights, and support better business decisions with clear reporting.' },
        { title: 'Customer Segmentation & Targeting', desc: 'Our agents group users based on behavior and preferences, helping you run targeted campaigns and improve marketing performance.' },
        { title: 'Code Generation & Validation', desc: 'We develop AI agents that assist in writing, reviewing, and improving code. These agents help speed up development and reduce errors.' },
        { title: 'Audits & Quality Checks', desc: 'Our AI agents review documents and data to identify errors, inconsistencies, and compliance issues, helping maintain accuracy and standards.' },
        { title: 'Content Creation', desc: 'We build AI agents that generate content such as articles, marketing copy, visuals, and more. They also help improve existing content for better reach and engagement.' },
        { title: 'Data Visualization', desc: 'Our AI agents convert complex data into simple visuals like charts and reports, making it easier to understand and act on insights.' },
        { title: 'Research & Analysis', desc: 'We develop AI agents that collect, process, and analyze large datasets to uncover useful information and support research-driven decisions.' }
    ];

    const engagementModels = [
        {
            title: 'Fixed Price Model',
            desc: 'Best suited for projects with clear and well-defined requirements. We agree on the scope, timeline, and cost in advance, so you know exactly what to expect. This model works well when you need a solution delivered within a set budget and schedule.'
        },
        {
            title: 'Dedicated Model',
            desc: 'In this model, you get a dedicated AI developer or a full team working only on your project. It is ideal for long-term or complex requirements where continuous development, updates, and close collaboration are needed.'
        },
        {
            title: 'Time and Material Model',
            desc: 'This model is suitable for projects where requirements may change over time. You pay based on the actual work done, giving you the flexibility to modify features, adjust priorities, and scale resources as needed.'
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
                    <div className="hero-badge reveal-up">Inteligent Automation</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">AI Agent Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        Improve your business operations with intelligent AI agents built to simplify work and increase productivity. At ORCLOID, we create smart systems that handle repetitive tasks, support decision-making, and bring better efficiency to daily processes.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Schedule A Meeting
                        </Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            {/* Intro Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Empower Your Business</span>
                        <h2 className="section-title">AI Development for <span className="accent-text">Smart and Efficient</span> Business Growth</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            AI Agent Development is changing how businesses operate by bringing intelligence into everyday processes. Instead of relying on manual effort, companies can use AI agents to manage tasks, analyze data, and respond to users in real time. These agents are built using technologies like natural language processing and machine learning, allowing them to understand requests, make decisions, and continuously improve over time.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID stands out as a trusted AI Agent Development Company that delivers solutions tailored to specific business goals. We build AI agents that can work independently or collaborate with multiple agents to handle complex operations. Using tools like AutoGen Studio and Vertex AI Agent Builder, our team creates systems that understand context, learn from data, and adapt to changing requirements.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Faster automation', 'Smarter decisions', 'Lower costs', 'Better customer experience'].map((item, i) => (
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
                        <span className="section-tag">Intelligent Solutions</span>
                        <h2 className="section-title">AI Agents for <span className="accent-text">Modern Enterprises</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {services.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.1 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>
                                </div>
                                <h3 style={{ fontSize: '1.4rem', color: 'var(--white)', marginBottom: '15px' }}>{svc.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.7' }}>{svc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Types of Agents */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Agent Architectures</span>
                        <h2 className="section-title">Types of <span className="accent-text">AI Agents</span> We Develop</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We develop and implement AI agent solutions that help businesses automate processes, improve decision-making, and increase productivity.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {agentTypes.map((type, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'var(--bg-surface)', borderBottom: '4px solid var(--teal)', borderRadius: '16px' }}>
                                <h3 style={{ fontSize: '1.3rem', color: 'var(--teal)', marginBottom: '12px' }}>{type.title}</h3>
                                <p style={{ color: 'var(--silver)', marginBottom: 0 }}>{type.desc}</p>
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
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Turn Your Ideas into <span className="accent-text">Intelligent AI Solutions</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Custom-built AI agents designed for real business impact.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Connect with Our Team
                        </Link>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our AI Agent <span className="accent-text">Development Process</span></h2>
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

            {/* Capabilities Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Possibilities</span>
                        <h2 className="section-title">What Can Our <span className="accent-text">Digital AI Agents</span> Do?</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Our digital AI agents are built to handle real business tasks, reduce manual effort, and support better decision-making across different functions.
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

            {/* Engagement Models */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Business Partnership</span>
                        <h2 className="section-title">Engagement Models to <span className="accent-text">Hire AI Agent Developers</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {engagementModels.map((model, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '40px', background: 'var(--bg-surface)', border: '1px solid var(--glass-border)', borderRadius: '24px', textAlign: 'center' }}>
                                <div style={{ width: '60px', height: '60px', background: 'var(--teal-dim)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 25px' }}>
                                    <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                                </div>
                                <h3 style={{ color: 'var(--white)', marginBottom: '20px' }}>{model.title}</h3>
                                <p style={{ color: 'var(--silver)' }}>{model.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portfolio / Case Study */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Success Stories</span>
                        <h2 className="section-title">Our AI <span className="accent-text">Portfolio</span></h2>
                    </div>
                    <div className="reveal-up" style={{ marginTop: '60px', background: 'var(--glass-bg)', borderRadius: '32px', border: '1px solid var(--glass-border)', overflow: 'hidden' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', lg: 'row', gap: '0' }}>
                            <div style={{ padding: '50px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
                                    <div>
                                        <h3 style={{ fontSize: '2rem', color: 'var(--white)' }}>Client: <span className="accent-text">Arrowy</span></h3>
                                        <p style={{ color: 'var(--silver)', fontWeight: 600 }}>Country: USA</p>
                                    </div>
                                    <div style={{ background: 'var(--teal-dim)', padding: '10px 20px', borderRadius: '50px', color: 'var(--teal)', fontWeight: 700 }}>Finance Sector</div>
                                </div>

                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                                    <div>
                                        <h4 style={{ color: 'var(--teal)', fontSize: '1.2rem', marginBottom: '15px' }}>The Problem</h4>
                                        <p style={{ color: 'var(--silver)' }}>Arrowy FinEdge Solutions was handling large volumes of financial data manually, leading to delays and inconsistencies. High risk of errors made real-time insights difficult for stakeholders.</p>
                                    </div>
                                    <div>
                                        <h4 style={{ color: 'var(--teal)', fontSize: '1.2rem', marginBottom: '15px' }}>The Solution</h4>
                                        <p style={{ color: 'var(--silver)', lineHeight: '1.7' }}>We designed and implemented a custom AI agent to automate the entire data processing workflow. The system was built to collect data from various sources, clean and organize it, and perform real-time analysis. We integrated advanced analytics capabilities to generate accurate reports and insights instantly. The AI agent was also connected to their existing systems, ensuring smooth data flow and minimal disruption to ongoing operations.</p>
                                    </div>
                                </div>

                                <div style={{ marginTop: '40px', padding: '30px', background: 'rgba(255, 255, 255,0.03)', borderRadius: '20px' }}>
                                    <h4 style={{ color: 'var(--white)', marginBottom: '20px', textAlign: 'center' }}>Results Delivered</h4>
                                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                                        {[
                                            'Reduced data processing time by 60%',
                                            'Improved accuracy of financial insights',
                                            'Faster reporting and decision-making',
                                            'Decreased manual workload significantly',
                                            'Better data consistency across systems'
                                        ].map((stat, i) => (
                                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '15px', padding: '15px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '12px', border: '1px solid rgba(255, 255, 255,0.05)' }}>
                                                <div style={{ minWidth: '32px', height: '32px', background: 'var(--teal-dim)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--teal)' }}>
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                                </div>
                                                <div style={{ fontSize: '0.95rem', color: 'var(--silver)', textAlign: 'left', lineHeight: '1.4' }}>{stat}</div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '1000px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">The Orcloid Edge</span>
                        <h2 className="section-title">Why Choose ORCLOID as Your <span className="accent-text">AI Agent Development Company?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID is a trusted AI development company focused on building practical and result-driven AI agent solutions for businesses. We work closely with clients to understand their requirements and deliver solutions that improve operations and support real-time decision-making.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            With strong experience in AI technologies, our team develops intelligent agents that handle complex tasks, reduce manual effort, and improve overall efficiency. If you are looking to improve your business processes with AI, ORCLOID is a dependable partner to work with.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Get Quote
                        </Link>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section id="contact-us" style={{ padding: '100px 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '80px', alignItems: 'center' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Contact Us</span>
                            <h2 className="section-title">Ready to <span className="accent-text">Start Your Project?</span></h2>
                            <p className="section-desc">Reach out to our experts today and discover how our AI agent solutions can transform your business operations and drive efficiency.</p>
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
                id="faq-schema"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "What is AI agent development?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "AI agent development involves building autonomous software agents that can perceive their environment, make decisions, and take actions to achieve specific goals — often powered by large language models (LLMs) and integrated into business workflows."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How long does it take to build a custom AI agent?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "A basic AI agent can be prototyped in 4–6 weeks. Production-ready agents with integrations, testing, and deployment typically take 2–4 months depending on complexity and data availability."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "What industries can benefit from AI agents?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "AI agents are applicable across virtually every industry — fintech for automated trading and compliance checks, healthcare for patient triage, e-commerce for personalised recommendations, logistics for route optimisation, and customer service for intelligent support automation."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Do you offer AI agent development for startups?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Yes, ORCLOID works with startups, scale-ups, and enterprises. We tailor the scope and budget to suit early-stage teams as well as large organisations with complex requirements."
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
