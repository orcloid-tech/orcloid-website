'use client';
export default function AIModels() {
    const models = [
        { name: 'GPT-4', provider: 'OpenAI', icon: <><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96.44 2.5 2.5 0 0 1-2.96-3.08 3 3 0 0 1-.34-5.58 2.5 2.5 0 0 1 1.32-4.24 2.5 2.5 0 0 1 1.98-3A2.5 2.5 0 0 1 9.5 2Z" /><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96.44 2.5 2.5 0 0 0 2.96-3.08 3 3 0 0 0 .34-5.58 2.5 2.5 0 0 0-1.32-4.24 2.5 2.5 0 0 0-1.98-3A2.5 2.5 0 0 0 14.5 2Z" /></> },
        { name: 'Llama-3', provider: 'Meta', icon: <><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" /><polyline points="3.27 6.96 12 12.01 20.73 6.96" /><line x1="12" y1="22.08" x2="12" y2="12" /></> },
        { name: 'PaLM-2', provider: 'Google', icon: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><line x1="10" y1="6.5" x2="14" y2="6.5" /><line x1="10" y1="17.5" x2="14" y2="17.5" /><line x1="6.5" y1="10" x2="6.5" y2="14" /><line x1="17.5" y1="10" x2="17.5" y2="14" /></> },
        { name: 'Claude', provider: 'Anthropic', icon: <><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></> },
        { name: 'DALL·E 2', provider: 'OpenAI', icon: <><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></> },
        { name: 'Whisper', provider: 'OpenAI', icon: <><path d="M12 2v20" /><path d="M8 6v12" /><path d="M16 6v12" /><path d="M4 10v4" /><path d="M20 10v4" /></> },
        { name: 'Stable Diffusion', provider: 'Stability AI', icon: <><polygon points="12 2 2 7 12 12 22 7 12 2" /><polyline points="2 17 12 22 22 17" /><polyline points="2 12 12 17 22 12" /></> },
        { name: 'Phi-2', provider: 'Microsoft', icon: <><rect x="4" y="4" width="16" height="16" rx="2" ry="2" /><rect x="9" y="9" width="6" height="6" /><line x1="9" y1="1" x2="9" y2="4" /><line x1="15" y1="1" x2="15" y2="4" /><line x1="9" y1="20" x2="9" y2="23" /><line x1="15" y1="20" x2="15" y2="23" /><line x1="20" y1="9" x2="23" y2="9" /><line x1="20" y1="14" x2="23" y2="14" /><line x1="1" y1="9" x2="4" y2="9" /><line x1="1" y1="14" x2="4" y2="14" /></> },
        { name: 'Google Gemini', provider: 'Google', icon: <><path d="M12 3l-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" /></> },
        { name: 'Vicuna', provider: 'LMSYS', icon: <><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></> },
        { name: 'Mistral', provider: 'Mistral AI', icon: <><path d="M12.8 19.6A2 2 0 1 0 14 16H2" /><path d="M17.5 8.5A2.5 2.5 0 1 0 20 13H2" /><path d="M9.8 4.4A2 2 0 1 1 11 8H2" /></> },
        { name: 'bloom-560m', provider: 'BigScience', icon: <><path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" /></> },
    ];

    return (
        <section id="ai-models" className="ai-models-section" style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
            <div className="container">
                <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 className="section-title">Our Experience with <span className="accent-text">Leading AI Models</span></h2>
                    <p className="section-desc" style={{ maxWidth: '900px', margin: '0 auto' }}>
                        Our team works with advanced AI models to build practical, high-performance solutions aligned with specific business requirements. We have hands-on experience in developing, fine-tuning, and deploying a wide range of language and machine learning models across multiple industries.
                    </p>
                </div>

                <div className="models-grid reveal-up">
                    {models.map((model, index) => (
                        <div className="model-card" key={index} style={{
                            background: 'var(--glass-bg)',
                            border: '1px solid var(--glass-border)',
                            borderRadius: '16px',
                            padding: '35px 20px',
                            textAlign: 'center',
                            backdropFilter: 'blur(10px)',
                            transition: 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                            cursor: 'default',
                            position: 'relative',
                            overflow: 'hidden'
                        }}>
                            <div className="card-glow" style={{
                                position: 'absolute',
                                top: '-50%',
                                left: '-50%',
                                width: '200%',
                                height: '200%',
                                background: 'radial-gradient(circle at center, rgba(20, 184, 166, 0.05) 0%, transparent 70%)',
                                opacity: 0,
                                transition: 'opacity 0.4s ease'
                            }}></div>

                            <div className="model-icon" style={{
                                width: '50px',
                                height: '50px',
                                margin: '0 auto 20px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                background: 'rgba(20, 184, 166, 0.1)',
                                borderRadius: '12px',
                                color: 'var(--teal)',
                                transition: 'all 0.4s ease',
                                position: 'relative',
                                zIndex: 1
                            }}>
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ width: '28px', height: '28px' }}>
                                    {model.icon}
                                </svg>
                            </div>
                            <h4 style={{ fontSize: '1.2rem', marginBottom: '8px', position: 'relative', zIndex: 1, color: 'var(--white)' }}>{model.name}</h4>
                            <span style={{ fontSize: '0.85rem', color: 'var(--silver)', position: 'relative', zIndex: 1, letterSpacing: '0.5px' }}>{model.provider}</span>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .models-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 15px;
                }
                @media (min-width: 640px) {
                    .models-grid {
                        grid-template-columns: repeat(3, 1fr);
                        gap: 20px;
                    }
                }
                @media (min-width: 1024px) {
                    .models-grid {
                        grid-template-columns: repeat(6, 1fr);
                    }
                }

                .model-card:hover {
                    transform: translateY(-10px);
                    border-color: rgba(20, 184, 166, 0.3);
                }
                .model-card:hover .card-glow {
                    opacity: 1;
                }
                .model-card:hover .model-icon {
                    background: var(--teal);
                    color: white;
                    transform: scale(1.1) rotate(5deg);
                }
            `}</style>
        </section>
    );
}
