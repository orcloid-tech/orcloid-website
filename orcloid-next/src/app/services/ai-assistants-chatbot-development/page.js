import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'AI Chatbot & Assistant Development | Conversational AI | ORCLOID',
    description: 'ORCLOID builds intelligent AI chatbots and assistants powered by LLMs that handle customer support, internal queries, lead qualification, and complex multi-step workflows.',
    keywords: 'AI chatbot development, AI assistant development, LLM chatbot, conversational AI, customer support automation, intelligent assistant',
    alternates: { canonical: '/services/ai-assistants-chatbot-development' },
};

export default function AiChatbotDevelopment() {
    const services = [
        { title: 'Context-Aware Conversations', desc: 'We build chatbots that maintain full conversation history and understand nuanced follow-up questions — delivering coherent, helpful responses across long multi-turn interactions.' },
        { title: 'Multi-Channel Deployment', desc: 'Deploy your AI assistant across web chat, WhatsApp, Slack, Teams, Telegram, and SMS — with a single knowledge base powering every channel consistently.' },
        { title: 'Knowledge Base Integration (RAG)', desc: 'We connect your AI assistant to your documentation, FAQs, product catalogues, and internal knowledge using RAG — grounding every response in your actual content.' },
        { title: 'Handoff to Human Agents', desc: 'Graceful escalation to live agents with full conversation context transferred — so customers never have to repeat themselves when a human takes over.' },
        { title: 'Voice & Text Support', desc: 'We build both text-based and voice-enabled AI assistants, supporting speech-to-text input and natural-sounding TTS output for phone and smart device interactions.' },
        { title: 'Custom Personality & Tone', desc: 'Every AI assistant we build is shaped to match your brand voice — whether professional and concise, warm and friendly, or technical and precise.' },
        { title: 'Analytics & Reporting', desc: 'Built-in conversation analytics that surface top questions, resolution rates, escalation triggers, and sentiment trends to help you continuously improve your assistant.' },
        { title: 'Workflow Automation', desc: 'Beyond Q&A — our assistants can book appointments, raise tickets, trigger backend actions, and complete multi-step tasks by integrating with your APIs and tools.' },
    ];

    const useCases = [
        { title: 'Customer Support', desc: 'Handle tier-1 support queries 24/7, resolve common issues instantly, and escalate complex cases to human agents with full context.' },
        { title: 'HR & Internal Helpdesk', desc: 'Answer employee questions about policies, benefits, payroll, and processes — freeing your HR team for higher-value work.' },
        { title: 'Sales Lead Qualification', desc: 'Engage website visitors, ask qualifying questions, and route high-intent leads to your sales team automatically.' },
        { title: 'E-Commerce Assistant', desc: 'Help customers find products, check order status, process returns, and get personalised recommendations — all through chat.' },
        { title: 'Healthcare Triage', desc: 'Symptom checking, appointment scheduling, and patient intake automation that reduces administrative burden on clinical staff.' },
        { title: 'Legal & Compliance Q&A', desc: 'Instant answers to policy questions, contract clause explanations, and compliance guidance grounded in your legal documents.' },
    ];

    const processSteps = [
        { number: '01', title: 'Discovery & Use Case Definition', desc: 'We map out the exact queries your assistant must handle, the systems it needs to access, and the success metrics that matter to your team.' },
        { number: '02', title: 'Conversation Design', desc: 'We design conversation flows, define escalation triggers, craft the assistant personality, and plan the knowledge architecture before writing a line of code.' },
        { number: '03', title: 'Knowledge Base Setup', desc: 'We ingest, chunk, embed, and index your documents, FAQs, and policies into a retrieval system that powers accurate, grounded responses.' },
        { number: '04', title: 'Model Fine-Tuning', desc: 'Where a base LLM needs adapting to your domain, tone, or output format, we fine-tune on curated examples to get reliable, on-brand behaviour.' },
        { number: '05', title: 'Integration & Testing', desc: 'We connect the assistant to your CRM, helpdesk, calendar, and other tools, then run extensive adversarial testing to harden it against edge cases.' },
        { number: '06', title: 'Launch & Continuous Improvement', desc: 'After launch, we monitor conversation quality, surface gaps in knowledge coverage, and iterate — keeping your assistant sharp as your business evolves.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Conversational AI</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">AI Chatbot & Assistant</span> Development
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        We build intelligent AI assistants powered by LLMs that understand context, handle complex conversations, and integrate seamlessly with your existing tools and workflows.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">Build Your AI Assistant</Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            <section style={{ padding: '60px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
                        {[
                            { value: '24/7', label: 'Availability' },
                            { value: '80%', label: 'Query Resolution Rate' },
                            { value: '10+', label: 'Languages Supported' },
                            { value: 'Seamless', label: 'CRM & Tool Integrations' },
                        ].map((stat, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px 20px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
                                <div style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 900, color: 'var(--teal)', marginBottom: '8px' }}>{stat.value}</div>
                                <div style={{ color: 'var(--silver)', fontSize: '0.95rem' }}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: '80px 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Beyond Basic Bots</span>
                        <h2 className="section-title">AI Assistants That <span className="accent-text">Actually Resolve</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Most chatbots frustrate users because they follow rigid decision trees and fall apart the moment a question deviates from the script. Modern LLM-powered assistants are different — they understand intent, handle follow-up questions naturally, and can take action inside your systems.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID builds AI assistants that are grounded in your actual knowledge, shaped to your brand voice, and connected to your real tools — so they can not just answer questions but complete tasks, raise tickets, book appointments, and hand off intelligently when needed.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['RAG-grounded responses', 'Multi-channel ready', 'Human handoff built-in', 'Fully branded voice'].map((item, i) => (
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
                        <h2 className="section-title">What We Build Into <span className="accent-text">Every Assistant</span></h2>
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
                        <h2 className="section-title">Where AI Assistants <span className="accent-text">Deliver Value</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>From frontline customer support to internal knowledge management — AI assistants transform how businesses handle information at scale.</p>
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
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Ready to <span className="accent-text">Automate Your Support?</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Let us build an AI assistant that handles queries, completes tasks, and grows smarter over time.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Build Your AI Assistant</Link>
                    </div>
                </div>
            </section>

            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our AI Assistant <span className="accent-text">Development Process</span></h2>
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
                        <h2 className="section-title">Why Choose ORCLOID for <span className="accent-text">AI Assistant Development?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>We build AI assistants that are genuinely useful — not demo-ready chatbots that fall apart in production. Every assistant we ship is grounded in your knowledge, integrated with your systems, and tested against the real queries your users send.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Talk to Our AI Team</Link>
                    </div>
                </div>
            </section>

            <section id="contact-us" style={{ padding: '100px 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px,100%), 1fr))', gap: '80px', alignItems: 'center' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Contact Us</span>
                            <h2 className="section-title">Build Your <span className="accent-text">AI Assistant</span></h2>
                            <p className="section-desc">Tell us about your use case and we will design and deliver an AI assistant that handles it reliably.</p>
                        </div>
                        <div className="reveal-up">
                            <div style={{ background: 'var(--bg-surface)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Script id="faq-schema-ai-chatbot" type="application/ld+json" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: "What is an AI chatbot vs AI assistant?", acceptedAnswer: { "@type": "Answer", text: "A chatbot typically handles specific, predefined tasks via scripted flows. An AI assistant uses a large language model to understand natural language, maintain context across a conversation, and handle open-ended, multi-step interactions — making it far more flexible and useful for complex business scenarios." } }, { "@type": "Question", name: "Which LLMs power your AI assistants?", acceptedAnswer: { "@type": "Answer", text: "We work with OpenAI GPT-4, Anthropic Claude, Google Gemini, and open-source models including LLaMA and Mistral. We recommend the right model based on your performance, privacy, and cost requirements." } }, { "@type": "Question", name: "Can the AI assistant integrate with our CRM or helpdesk?", acceptedAnswer: { "@type": "Answer", text: "Yes. We integrate with Salesforce, HubSpot, Zendesk, Intercom, Freshdesk, and custom internal tools via API — enabling the assistant to look up records, create tickets, and trigger actions in real time." } }, { "@type": "Question", name: "How do you handle queries the chatbot cannot answer?", acceptedAnswer: { "@type": "Answer", text: "We build graceful escalation flows that detect low-confidence responses and hand off to a human agent — transferring the full conversation history so the customer never has to repeat themselves." } }] }) }} />
            <Footer />
        </>
    );
}
