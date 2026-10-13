'use client';
import { BrainCircuit, Target, MessagesSquare, BadgeCheck } from 'lucide-react';

export default function WhyChoose() {
    const reasons = [
        {
            title: 'Strong Technical Expertise',
            desc: 'Our team comprises highly skilled AI engineers and data scientists with deep expertise in machine learning, neural networks, and natural language processing.',
            Icon: BrainCircuit,
        },
        {
            title: 'Industry-Focused Solutions',
            desc: 'We don\'t just build AI; we build business solutions. Our approach ensures that every AI implementation directly addresses specific industry challenges and goals.',
            Icon: Target,
        },
        {
            title: 'Transparent Communication',
            desc: 'We believe in full transparency throughout the development lifecycle, providing regular updates, clear documentation, and honest technical guidance.',
            Icon: MessagesSquare,
        },
        {
            title: 'Proven Delivery Track Record',
            desc: 'With over 110 successful projects delivered, we have a demonstrated ability to execute complex AI transitions and deliver measurable business value on time.',
            Icon: BadgeCheck,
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
                                background: 'radial-gradient(circle at center, rgba(109, 0, 26, 0.08) 0%, transparent 70%)',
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
                                width: '64px',
                                height: '64px',
                                background: '#ffffff',
                                borderRadius: '0',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                marginBottom: '25px',
                                color: '#6d001a',
                                transition: 'all 0.4s ease',
                                position: 'relative',
                                zIndex: 1
                            }}>
                                <reason.Icon size={32} strokeWidth={1.6} aria-hidden="true" />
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
                    border-color: rgba(109, 0, 26, 0.3);
                }
                .benefit-card:hover .card-glow {
                    opacity: 1;
                }
                .benefit-card:hover .card-icon {
                    background: #000000;
                    color: #ffffff;
                    transform: translateY(-5px);
                }
                .benefit-card:hover .benefit-number {
                    opacity: 0.1;
                    transform: scale(1.2);
                }
            `}</style>
        </section>
    );
}
