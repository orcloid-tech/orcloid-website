'use client';
export default function WhyChoose() {
    const reasons = [
        {
            title: 'Strong Technical Expertise',
            desc: 'Our team comprises highly skilled AI engineers and data scientists with deep expertise in machine learning, neural networks, and natural language processing.',
            icon: <><path d="M14.7 6.3a1 1 0 000 1.4l1.6 1.6a1 1 0 001.4 0l3.77-3.77a6 6 0 01-7.94 7.94l-6.91 6.91a2.12 2.12 0 01-3-3l6.91-6.91a6 6 0 017.94-7.94l-3.77 3.77z" /><path d="M12 12l9 9" /><path d="M16 12l5 5" /><path d="M11 17l5 5" /></>
        },
        {
            title: 'Industry-Focused Solutions',
            desc: 'We don\'t just build AI; we build business solutions. Our approach ensures that every AI implementation directly addresses specific industry challenges and goals.',
            icon: <><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" /><path d="M12 12v10" stroke="var(--teal)" strokeDasharray="2 2" /></>
        },
        {
            title: 'Transparent Communication',
            desc: 'We believe in full transparency throughout the development lifecycle, providing regular updates, clear documentation, and honest technical guidance.',
            icon: <><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" /><path d="M8 9h8m-8 4h5" stroke="var(--teal)" /></>
        },
        {
            title: 'Proven Delivery Track Record',
            desc: 'With over 110 successful projects delivered, we have a demonstrated ability to execute complex AI transitions and deliver measurable business value on time.',
            icon: <><path d="M22 11.08V12a10 10 0 11-5.93-9.14" /><path d="M22 4L12 14.01l-3-3" stroke="var(--teal)" /></>
        }
    ];

    return (
        <section id="why-choose" className="why-choose-section" style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
            <div className="container">
                <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 className="section-title">Why Choose ORCLOID as the Best <span className="accent-text">AI Development Company in India?</span></h2>
                    <p className="section-desc" style={{ maxWidth: '900px', margin: '0 auto' }}>
                        ORCLOID stands as a trusted AI development company in India, delivering practical and business-focused artificial intelligence solutions for startups, enterprises, and growing organizations. We combine technical expertise with strategic planning to build AI systems that improve operational efficiency, strengthen decision-making, and support long-term business objectives.
                    </p>
                </div>

                <div className="benefits-grid" style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                    gap: '24px'
                }}>
                    {reasons.map((reason, index) => (
                        <div className="benefit-card reveal-up" key={index} style={{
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
                                background: 'radial-gradient(circle at center, rgba(20, 184, 166, 0.08) 0%, transparent 70%)',
                                opacity: 0,
                                transition: 'opacity 0.4s ease'
                            }}></div>

                            <div className="benefit-number" style={{
                                position: 'absolute',
                                top: '30px',
                                right: '30px',
                                fontSize: '2.5rem',
                                fontWeight: '900',
                                color: 'var(--white)',
                                opacity: 0.06,
                                pointerEvents: 'none'
                            }}>0{index + 1}</div>

                            <div className="card-icon" style={{
                                width: '60px',
                                height: '60px',
                                background: 'rgba(20, 184, 166, 0.1)',
                                borderRadius: '16px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '25px',
                                color: 'var(--teal)',
                                transition: 'all 0.4s ease',
                                position: 'relative',
                                zIndex: 1
                            }}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '32px', height: '32px' }}>
                                    {reason.icon}
                                </svg>
                            </div>
                            <h3 style={{ fontSize: '1.4rem', marginBottom: '15px', position: 'relative', zIndex: 2, color: 'var(--white)' }}>{reason.title}</h3>
                            <p style={{ fontSize: '0.95rem', color: 'var(--silver)', lineHeight: '1.6', position: 'relative', zIndex: 2 }}>{reason.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .benefit-card:hover {
                    transform: translateY(-10px);
                    border-color: rgba(20, 184, 166, 0.3);
                }
                .benefit-card:hover .card-glow {
                    opacity: 1;
                }
                .benefit-card:hover .card-icon {
                    background: var(--teal);
                    color: white;
                    transform: scale(1.1) rotate(5deg);
                }
                .benefit-card:hover .benefit-number {
                    opacity: 0.1;
                    transform: scale(1.2);
                }
            `}</style>
        </section>
    );
}
