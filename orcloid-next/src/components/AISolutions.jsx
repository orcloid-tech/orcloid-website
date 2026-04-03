'use client';
export default function AISolutions() {
    const solutions = [
        {
            title: 'AI for Blockchain',
            desc: 'We apply artificial intelligence to strengthen blockchain ecosystems through smart contract monitoring, fraud detection, transaction analysis, and network optimization. AI improves transparency, identifies irregular activities, and supports more secure decentralized operations.',
            icon: <><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /><path d="M12 12v10" stroke="var(--teal)" strokeDasharray="2 2" /><circle cx="12" cy="12" r="3" fill="var(--teal)" style={{ opacity: 0.8 }} /></>
        },
        {
            title: 'AI for Cryptocurrency Exchange',
            desc: 'Our AI solutions enhance crypto exchange platforms with real-time risk assessment, automated trading insights, liquidity analysis, and anomaly detection. These systems help exchanges improve security, manage volatility, and deliver better user experiences.',
            icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><circle cx="12" cy="11" r="3" stroke="var(--teal)" /><path d="M12 11l2 2m-2-2l-2 2" stroke="var(--teal)" /></>
        },
        {
            title: 'AI Customer Service Optimization',
            desc: 'We implement AI-driven support systems that automate ticket handling, improve response accuracy, and analyze customer behavior. Intelligent chatbots and virtual assistants reduce support workload while maintaining consistent and reliable communication.',
            icon: <><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /><path d="M8 9h8m-8 4h5" stroke="var(--teal)" /><circle cx="18" cy="18" r="3" fill="var(--teal)" style={{ opacity: 0.5 }} /></>
        },
        {
            title: 'AI Predictive Analysis Solutions',
            desc: 'Our predictive analytics solutions use historical and real-time data to forecast trends, identify risks, and uncover business opportunities. These systems support strategic planning, demand forecasting, and data-backed decision-making across industries.',
            icon: <><path d="M3 17l6-6 4 4 8-8" /><path d="M14 7h7v7" /><circle cx="3" cy="17" r="2" fill="var(--teal)" /><circle cx="9" cy="11" r="2" fill="var(--teal)" /><circle cx="13" cy="15" r="2" fill="var(--teal)" /><circle cx="21" cy="7" r="2" fill="var(--teal)" /></>
        }
    ];

    return (
        <section id="ai-solutions" className="ai-solutions-section" style={{ padding: '100px 0' }}>
            <div className="container">
                <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 className="section-title">AI-Powered <span className="accent-text">Business Solutions</span> We Offer</h2>
                    <p className="section-desc" style={{ maxWidth: '900px', margin: '0 auto' }}>
                        We design intelligent business systems that help organizations optimize workflows, minimize operational gaps, and increase process reliability. Our AI-driven platforms convert raw information into actionable intelligence, supporting structured planning and operational control.
                    </p>
                </div>

                <div className="solutions-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '20px'
                }}>
                    {solutions.map((sol, index) => (
                        <div className="solution-card reveal-up" key={index} style={{
                            background: 'var(--glass-bg)',
                            border: '1px solid var(--glass-border)',
                            borderRadius: '24px',
                            padding: '40px',
                            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div className="card-glow" style={{
                                position: 'absolute',
                                top: '-20%',
                                left: '-20%',
                                width: '140%',
                                height: '140%',
                                background: 'radial-gradient(circle at center, rgba(20, 184, 166, 0.1) 0%, transparent 70%)',
                                opacity: 0,
                                transition: 'opacity 0.4s ease'
                            }}></div>

                            <div className="sol-icon" style={{
                                width: '60px',
                                height: '60px',
                                background: 'rgba(20, 184, 166, 0.1)',
                                borderRadius: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '25px',
                                color: 'var(--teal)',
                                position: 'relative',
                                zIndex: 1
                            }}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '32px', height: '32px' }}>
                                    {sol.icon}
                                </svg>
                            </div>

                            <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', position: 'relative', zIndex: 1, color: 'var(--white)' }}>{sol.title}</h3>
                            <p style={{ color: 'var(--silver)', lineHeight: '1.6', fontSize: '0.95rem', position: 'relative', zIndex: 1 }}>{sol.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .solution-card:hover {
                    transform: translateY(-10px);
                    border-color: rgba(20, 184, 166, 0.3);
                }
                .solution-card:hover .card-glow {
                    opacity: 1;
                }
                .solution-card:hover .sol-icon {
                    background: var(--teal);
                    color: white;
                    transform: scale(1.1) rotate(5deg);
                }
            `}</style>
        </section>
    );
}
