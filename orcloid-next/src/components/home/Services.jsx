import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

const SERVICES = [
    { cat: 'Consulting', title: 'AI Consulting', img: 'ai-consulting', href: '/contact-us', desc: 'We find where AI can deliver real business value, assess your existing systems and lay out a clear plan of action.' },
    { cat: 'Development', title: 'Generative AI Development', img: 'generative-ai', href: '/services/generative-ai-development', desc: 'Generative AI that produces written content, visuals, summaries and structured insight from your own business data.' },
    { cat: 'Agents & automation', title: 'AI Agent Development', img: 'ai-agent', href: '/services/ai-agent-development-company', desc: 'Autonomous agents that analyse inputs, make sound decisions and complete the tasks they are given.' },
    { cat: 'Integration', title: 'AI Integration', img: 'ai-integration', href: '/contact-us', desc: 'We connect AI capabilities to your current software, platforms and internal tools so the systems work together.' },
    { cat: 'Enterprise', title: 'Enterprise AI Development', img: 'enterprise-ai', pos: '12% center', href: '/contact-us', desc: 'Enterprise-grade AI built for high volumes of data and complex, multi-team workflows.' },
    { cat: 'Mobile & web', title: 'AI App Development', img: 'ai-app', pos: '15% center', href: '/contact-us', desc: 'Intelligent applications for mobile, web and enterprise use, backed by data-driven insight.' },
    { cat: 'Support', title: 'AI Assistants & Chatbots', img: 'ai-chatbot', pos: '85% center', href: '/contact-us', desc: 'Assistants and chatbots that handle customer conversations and internal queries quickly and consistently.' },
    { cat: 'Vision', title: 'Computer Vision Development', img: 'computer-vision', href: '/contact-us', desc: 'Vision systems that detect patterns, classify objects and monitor environments in real time.' },
    { cat: 'Strategy', title: 'AI/ML Strategy Consulting', img: 'ai-strategy', href: '/contact-us', desc: 'A structured AI and machine-learning strategy, with priority use cases picked for return, not hype.' },
    { cat: 'Flexibility', title: 'Adaptive AI Development', img: 'adaptive-ai', href: '/contact-us', desc: 'AI that adjusts to new data and changing operational needs so performance holds up over time.' },
];

const pad = (n) => String(n).padStart(2, '0');

export default function Services() {
    return (
        <section id="services" className="o-services" data-hscroll data-scene="services" data-cursor="Scroll">
            <div className="o-services-inner">
                <div className="o-wrap o-services-head">
                    <div>
                        <span className="o-label" data-reveal>02 — Services</span>
                        <h2 className="o-h2" data-split>
                            Professional AI development services designed for <em className="o-em">modern businesses</em>
                        </h2>
                    </div>
                    <div className="o-services-side">
                        <p data-reveal>
                            End-to-end AI development that helps businesses automate operations, improve efficiency
                            and explore new digital opportunities.
                        </p>
                        <div className="o-services-progress" data-reveal aria-hidden="true">
                            <span className="o-services-count"><b data-hscroll-count>01</b> / {pad(SERVICES.length)}</span>
                            <span className="o-services-bar"><i data-hscroll-bar></i></span>
                        </div>
                    </div>
                </div>

                <div className="o-services-viewport">
                    <div className="o-services-track" data-hscroll-track>
                        {SERVICES.map((s, i) => (
                            <article className="o-svc" key={s.title} data-svc>
                                <div className="o-svc-media">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={`/img/blue/${s.img}.jpg`} alt="" className="o-only-light" loading="lazy" style={s.pos ? { objectPosition: s.pos } : undefined} data-hscroll-img />
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={`/img/blue/${s.img}-dark.jpg`} alt="" className="o-only-dark" loading="lazy" style={s.pos ? { objectPosition: s.pos } : undefined} data-hscroll-img />
                                    <span className="o-svc-num">{pad(i + 1)}</span>
                                </div>
                                <div className="o-svc-body">
                                    <span className="o-svc-cat">{s.cat}</span>
                                    <h3>{s.title}</h3>
                                    <p>{s.desc}</p>
                                    <Link href={s.href} className="o-svc-link" aria-label={`Learn more about ${s.title}`}>
                                        Learn more <ArrowUpRight size={16} strokeWidth={2} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                        <div className="o-svc o-svc--end">
                            <p>Need something that isn&rsquo;t on the list?</p>
                            <Link href="/contact-us" className="o-btn o-btn--light">
                                Tell us about it
                                <span className="o-btn-icon" aria-hidden="true">
                                    <ArrowUpRight strokeWidth={2.2} />
                                    <ArrowUpRight strokeWidth={2.2} />
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
