import Image from 'next/image';

export default function TrustedSection() {
    return (
        <section id="trusted" className="trusted-section">
            <div className="container">
                <div className="about-intro reveal-up">
                    <div className="about-intro-left">
                        <span className="about-eyebrow">Who We Are</span>
                        <h2 className="about-title">Your Globally Trusted Partner in <span className="about-accent">AI Development</span> for Smart Businesses</h2>
                    </div>
                    <div className="about-intro-right">
                        <p className="about-lead">
                            At ORCLOID, we help businesses unlock the real value of artificial intelligence through practical and results-focused solutions. Our team collaborates closely with organizations to understand their objectives and deliver AI systems that improve efficiency and support smarter decision-making.
                        </p>
                        <p className="about-copy">
                            From strategy planning to full-scale deployment, we manage the complete AI development lifecycle with clarity and accountability, helping companies grow confidently in today’s competitive market.
                        </p>
                    </div>
                </div>

                <div className="trusted-block trusted-block-reverse reveal-up" id="trusted-ecosystems">
                    <div className="trusted-block-content">
                        <div className="block-accent-tag">Market Perspective</div>
                        <h3>The Strategic Advantage of AI-First Operations</h3>
                        <p>Artificial intelligence is no longer an option but a vital cornerstone of modern enterprise. It empowers organizations to transform raw data into actionable intelligence, anticipate market shifts with predictive modeling, and execute decisions with unprecedented precision.</p>
                        <p>By embedding AI into the core of your workflows, you decouple growth from linear headcount increases, enabling a truly scalable business architecture.</p>

                        <ul className="trusted-list custom-checks">
                            <li><span>Intelligence-driven decision frameworks</span></li>
                            <li><span>Hyper-efficient autonomous workflows</span></li>
                            <li><span>Predictive customer engagement models</span></li>
                            <li><span>Elastic scalability for global operations</span></li>
                        </ul>

                        <a href="#hero" className="btn-primary btn-sm">
                            <span>Get Started Today</span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7" /></svg>
                        </a>
                    </div>

                    <div className="trusted-block-visual">
                        <div className="visual-glow-ring"></div>
                        <Image
                            src="/ai-industry-network-brain.png"
                            alt="AI brain connected to industries: finance, transport, healthcare, manufacturing, retail, automotive, energy and education"
                            className="trusted-brain-img trusted-img-dark"
                            width={1254}
                            height={1254}
                            sizes="(max-width: 900px) 90vw, 520px"
                        />


                    </div>
                </div>

                {/* Trusted By Social Proof */}
                <div className="trusted-by reveal-up" style={{ transitionDelay: '0.3s' }}>
                    <span className="trusted-by-label">Empowering Global Innovators</span>
                    <div className="logos-marquee">
                        <div className="logo-item"><span>FINTECH</span></div>
                        <div className="logo-item"><span>ENTERPRISE</span></div>
                        <div className="logo-item"><span>HEALTHCARE</span></div>
                        <div className="logo-item"><span>LOGISTICS</span></div>
                        <div className="logo-item"><span>RETAIL</span></div>
                        <div className="logo-item"><span>TECH CORE</span></div>
                    </div>
                </div>
            </div>
        </section>
    );
}
