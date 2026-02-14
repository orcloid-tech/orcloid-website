'use client';
import { useState } from 'react';

export default function Faq() {
    const [openItem, setOpenItem] = useState(null);

    const faqs = [
        { id: 'faq-1', q: 'Do you offer blockchain project consulting?', a: <p>Yes, we do. At ORCLOID, we&apos;re here to guide you through the full process — from picking the right blockchain protocol to weighing the pros and cons of different technologies for your project.</p> },
        { id: 'faq-2', q: 'What major trends are shaping the future of blockchain development?', a: <ul><li>Enterprise Blockchain Adoption</li><li>Growth of DeFi (Decentralized Finance)</li><li>Expansion of NFTs (Non-Fungible Tokens)</li><li>Regulatory Compliance and Legal Clarity</li><li>Decentralized Identity (DID) and Web3</li></ul> },
        { id: 'faq-3', q: 'How long does it take to develop a blockchain app?', a: <p>Building a blockchain app can take anywhere from a few weeks to over a year. The exact timeline depends on how complex the project is and the experience of the development team. Simpler apps take 4–6 weeks, while advanced solutions could require 12–18 months.</p> },
        { id: 'faq-4', q: 'What are the main difficulties in developing blockchain technology?', a: <p>Some common challenges include handling scalability, maintaining security, making different systems work together, meeting legal and regulatory requirements, and thoroughly testing smart contracts to ensure reliable operation.</p> },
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
