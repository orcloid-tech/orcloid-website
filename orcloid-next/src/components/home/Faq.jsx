'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Plus, ArrowUpRight } from 'lucide-react';

const FAQS = [
    { q: 'What industries can benefit from AI development?', a: 'AI can be applied across fintech, healthcare, retail, logistics, manufacturing and many other sectors. Any business that works with data or repetitive processes can benefit from AI-driven systems.' },
    { q: 'How long does it take to develop an AI solution?', a: 'It depends on complexity, data availability and integration needs. Smaller projects can take a few weeks; enterprise-level solutions can take several months.' },
    { q: 'Do I need large amounts of data to implement AI?', a: 'Not always. Quality data improves performance, but a well-structured, relevant dataset usually matters more than sheer volume.' },
    { q: 'Can AI be integrated into existing systems?', a: 'Yes. AI can be integrated into your current software, platforms and workflows. Proper planning and a technical assessment keep the integration smooth and non-disruptive.' },
    { q: 'Is AI development secure for enterprise applications?', a: 'AI systems can be built with strong security — data encryption, access controls and compliance standards that protect sensitive business information.' },
    { q: 'What is the cost of AI development?', a: 'Cost varies with features, infrastructure, customisation and scope. A detailed requirement analysis gives you an accurate budget estimate.' },
];

export default function Faq() {
    const [open, setOpen] = useState(0);

    return (
        <section id="faq" className="o-section o-faq" data-scene="faq">
            <div className="o-wrap o-faq-grid">
                <div className="o-faq-aside">
                    <span className="o-label" data-reveal>10 — FAQ</span>
                    <h2 className="o-h2" data-split>Have <em className="o-em">questions?</em></h2>
                    <p className="o-muted" data-reveal>
                        Can&rsquo;t find what you&rsquo;re looking for? Talk to the people who would build it.
                    </p>
                    <div data-reveal>
                        <Link href="/contact-us" className="o-btn o-btn--ghost">
                            Ask us directly
                            <span className="o-btn-icon" aria-hidden="true">
                                <ArrowUpRight strokeWidth={2.2} />
                                <ArrowUpRight strokeWidth={2.2} />
                            </span>
                        </Link>
                    </div>
                </div>

                <div className="o-faq-list" data-reveal-group>
                    {FAQS.map((f, i) => {
                        const isOpen = open === i;
                        return (
                            <div className={`o-faq-item${isOpen ? ' is-open' : ''}`} key={f.q} data-reveal>
                                <button
                                    type="button"
                                    className="o-faq-q"
                                    aria-expanded={isOpen}
                                    aria-controls={`faq-a-${i}`}
                                    id={`faq-q-${i}`}
                                    onClick={() => setOpen(isOpen ? null : i)}
                                >
                                    <span className="o-faq-num">{String(i + 1).padStart(2, '0')}</span>
                                    <span className="o-faq-text">{f.q}</span>
                                    <span className="o-faq-icon"><Plus size={18} strokeWidth={2} /></span>
                                </button>
                                <div className="o-faq-a" id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`}>
                                    <div><p>{f.a}</p></div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
