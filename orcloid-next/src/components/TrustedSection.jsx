export default function TrustedSection() {
    return (
        <section id="trusted" className="trusted-section">
            <div className="container">
                <div className="section-header reveal-up">
                    <span className="section-tag">Who We Are</span>
                    <h1 className="section-title">Your Globally Trusted Partner <span className="accent-text">in AI Development</span> for Smart Businesses</h1>
                    <p className="section-desc">
                        At ORCLOID, we help businesses unlock the real value of artificial intelligence through practical and results-focused solutions. Our team collaborates closely with organizations to understand their objectives and deliver AI systems that improve efficiency and support smarter decision-making. From strategy planning to full-scale deployment, we manage the complete AI development lifecycle with clarity and accountability.
                    </p>
                    <p className="section-desc" style={{ marginTop: '1.5rem' }}>
                        We build custom AI applications, fine-tune large language models, and integrate intelligent automation into existing business environments. Every solution is designed to align with your operations, support smooth adoption, and deliver measurable performance. With strong technical expertise and industry experience, we help companies grow confidently in today’s competitive market.
                    </p>
                </div>

                {/* Blockchain Ecosystems */}
                <div className="trusted-block reveal-up" id="trusted-ecosystems">
                    <div className="trusted-block-content">
                        <h2>Why AI Matters for Modern Businesses?</h2>
                        <p>Artificial intelligence has become a vital part of how businesses operate and compete today. It enables organizations to analyze data more effectively, anticipate market shifts, and make informed decisions with confidence. By integrating AI into daily operations, companies can automate repetitive tasks, reduce operational gaps, and improve overall productivity.<br />
                            AI also supports better customer experiences through personalization, faster responses, and data-driven insights. As markets become more demanding, businesses that adopt AI are better positioned to adapt, expand their capabilities, and build a strong foundation for sustained growth.</p>
                        <ul className="trusted-list">
                            <li>Data-driven decision making</li>
                            <li>Streamlined and efficient operations</li>
                            <li>Enhanced customer interactions</li>
                            <li>Greater flexibility for scaling and expansion</li>
                        </ul>
                        <a href="#cta-banner" className="btn-primary btn-sm">
                            <span>Book A Demo</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </a>
                    </div>
                    <div className="trusted-block-visual">
                        <div className="trusted-icon-grid">
                            <div className="t-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21.21 15.89A10 10 0 118 2.83" /><path d="M22 12A10 10 0 0012 2v10z" stroke="var(--teal)" /></svg></div>
                            <div className="t-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /><circle cx="12" cy="12" r="3" fill="var(--teal)" style={{ opacity: 0.5 }} /></svg></div>
                            <div className="t-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" stroke="var(--teal)" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></svg></div>
                            <div className="t-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="var(--teal)" style={{ opacity: 0.5 }} /></svg></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
