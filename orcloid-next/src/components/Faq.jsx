'use client';
import { useState } from 'react';

export default function Faq() {
    const [openItem, setOpenItem] = useState(null);

    const faqs = [
        { id: 'faq-1', q: 'What industries can benefit from AI development?', a: <p>AI solutions can be applied across fintech, healthcare, retail, logistics, manufacturing, and many other sectors. Any business that works with data or repetitive processes can benefit from AI-driven systems.</p> },
        { id: 'faq-2', q: 'How long does it take to develop an AI solution?', a: <p>The timeline depends on project complexity, data availability, and integration requirements. Small AI projects may take a few weeks, while enterprise-level solutions can take several months.</p> },
        { id: 'faq-3', q: 'Do I need large amounts of data to implement AI?', a: <p>While quality data improves AI performance, not all projects require massive datasets. A well-structured and relevant dataset is often more important than volume.</p> },
        { id: 'faq-4', q: 'Can AI be integrated into existing systems?', a: <p>Yes, AI can be integrated into current software, platforms, and workflows. Proper planning and technical assessment help ensure smooth integration without disrupting operations.</p> },
        { id: 'faq-5', q: 'Is AI development secure for enterprise applications?', a: <p>AI systems can be built with strong security measures, including data encryption, access controls, and compliance standards to protect sensitive business information.</p> },
        { id: 'faq-6', q: 'What is the cost of AI development?', a: <p>The cost varies based on features, infrastructure, customization level, and project scope. A detailed requirement analysis helps determine an accurate budget estimate.</p> },
    ];

    return (
        <section id="faq" className="faq-section">
            <div className="container">
                <div className="section-header reveal-up">
                    <span className="section-tag">FAQ</span>
                    <h2 className="section-title">Have <span className="accent-text">Questions?</span></h2>
                </div>
                <div className="faq-list reveal-up">
                    {faqs.map((f) => (
                        <div className={`faq-item${openItem === f.id ? ' open' : ''}`} id={f.id} key={f.id}>
                            <button className="faq-question" aria-expanded={openItem === f.id} onClick={() => setOpenItem(openItem === f.id ? null : f.id)}>
                                <span>{f.q}</span>
                                <svg className="faq-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 9l6 6 6-6" /></svg>
                            </button>
                            <div className="faq-answer">{f.a}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
