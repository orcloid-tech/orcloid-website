'use client';
import { useEffect, useRef } from 'react';

export default function AIModels() {
    const models = [
        { name: 'GPT-4', provider: 'OpenAI', icon: <><circle cx="12" cy="12" r="8" strokeOpacity="0.5"/><path d="M12 2v20M2 12h20M5.6 5.6l12.8 12.8M18.4 5.6L5.6 18.4" strokeOpacity="0.8" /><rect x="8" y="8" width="8" height="8" rx="1" fill="currentColor" fillOpacity="0.1" /></>, color: '#2DD4BF' },
        { name: 'Llama-3', provider: 'Meta', icon: <><path d="M12 2l10 5v10l-10 5L2 17V7l10-5z" /><path d="M12 22V12M22 7l-10 5M2 7l10 5" strokeOpacity="0.5"/><path d="M7 4.5l10 15M17 4.5l-10 15" strokeOpacity="0.3" /></>, color: '#3B82F6' },
        { name: 'PaLM-2', provider: 'Google', icon: <><rect x="3" y="3" width="7" height="7" rx="1" strokeOpacity="0.8" /><rect x="14" y="3" width="7" height="7" rx="1" strokeOpacity="0.8" /><rect x="14" y="14" width="7" height="7" rx="1" strokeOpacity="0.8" /><rect x="3" y="14" width="7" height="7" rx="1" strokeOpacity="0.8" /><path d="M10 6.5h4M10 17.5h4M6.5 10v4M17.5 10v4" strokeOpacity="0.3" strokeDasharray="2 2" /></>, color: '#8B5CF6' },
        { name: 'Claude', provider: 'Anthropic', icon: <><path d="M12 2L2 12l10 10 10-10L12 2z" /><path d="M12 6l-6 6 6 6 6-6-6-6z" strokeOpacity="0.5"/><circle cx="12" cy="12" r="2" fill="currentColor" /></>, color: '#F43F5E' },
        { name: 'DALL·E 2', provider: 'OpenAI', icon: <><circle cx="12" cy="12" r="10" strokeOpacity="0.3" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /><path d="M2 12h20" strokeOpacity="0.5" /></>, color: '#F59E0B' },
        { name: 'Whisper', provider: 'OpenAI', icon: <><path d="M3 10v4M6 8v8M9 5v14M12 3v18M15 5v14M18 8v16M21 10v4" strokeOpacity="0.8" /><path d="M2 12h20" strokeOpacity="0.2" /></>, color: '#10B981' },
        { name: 'Stable Diffusion', provider: 'Stability AI', icon: <><path d="M12 2L2 7l10 5 10-5-10-5z" strokeOpacity="0.8"/><path d="M2 12l10 5 10-5" strokeOpacity="0.5"/><path d="M2 17l10 5 10-5" strokeOpacity="0.3"/></>, color: '#EC4899' },
        { name: 'Phi-2', provider: 'Microsoft', icon: <><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 4v16M15 4v16M4 9h16M4 15h16" strokeOpacity="0.4" strokeDasharray="2 2" /><rect x="9" y="9" width="6" height="6" fill="currentColor" fillOpacity="0.1" /></>, color: '#6366F1' },
        { name: 'Gemini', provider: 'Google', icon: <><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" fill="currentColor" fillOpacity="0.2" /><path d="M12 3l1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3z" strokeWidth="2" /></>, color: '#3B82F6' },
        { name: 'Vicuna', provider: 'LMSYS', icon: <><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" fill="currentColor" fillOpacity="0.1" /><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" strokeOpacity="0.8" /></>, color: '#8B5CF6' },
        { name: 'Mistral', provider: 'Mistral AI', icon: <><path d="M4 10s2.5-3 8-3 8 3 8 3" /><path d="M4 14s2.5-3 8-3 8 3 8 3" strokeOpacity="0.6"/><path d="M4 18s2.5-3 8-3 8 3 8 3" strokeOpacity="0.3"/></>, color: '#F97316' },
        { name: 'Bloom', provider: 'BigScience', icon: <><circle cx="12" cy="12" r="4" /><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M4.9 19.1l2.8-2.8M16.3 7.7l2.8-2.8" strokeOpacity="0.5" /></>, color: '#D946EF' },
    ];

    return (
        <section id="ai-models" className="ai-models-section">
            <div className="container">
                <div className="section-header reveal-up">
                    <h2 className="section-title">Leading AI <span className="ethereal-accent">Intelligence</span></h2>
                    <p className="section-desc">
                        Our core engine integrates elite neural architectures, enabling weightless data processing and anti-gravity analytical performance across the digital void.
                    </p>
                </div>

                <div className="anti-gravity-grid">
                    {models.map((model, index) => (
                        <div 
                            className="floating-card" 
                            key={index}
                            style={{ '--float-delay': `${index * 0.2}s`, '--accent-clr': model.color }}
                        >
                            <div className="card-glass">
                                <div className="card-glow-inner"></div>
                                <div className="model-icon-box">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                                        {model.icon}
                                    </svg>
                                </div>
                                <h4>{model.name}</h4>
                                <span>{model.provider}</span>
                            </div>
                            <div className="card-shadow-diffused"></div>
                        </div>
                    ))}
                </div>
            </div>

            <style jsx>{`
                .ai-models-section {
                    padding: 120px 0;
                    background: radial-gradient(circle at 50% 100%, #0a0f1d 0%, #030408 100%);
                    position: relative;
                    overflow: hidden;
                    perspective: 2000px;
                    transition: background 0.5s ease;
                }

                :global([data-theme="light"]) .ai-models-section {
                    background: #ffffff;
                }


                .ethereal-accent {
                    background: linear-gradient(135deg, #06b6d4 0%, #8b5cf6 50%, #3b82f6 100%);
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    filter: drop-shadow(0 0 10px rgba(6, 182, 212, 0.3));
                }

                .anti-gravity-grid {
                    display: grid;
                    grid-template-columns: repeat(2, 1fr);
                    gap: 30px;
                    padding: 40px 0;
                    perspective: 1500px;
                }

                @media (min-width: 768px) {
                    .anti-gravity-grid {
                        grid-template-columns: repeat(3, 1fr);
                        gap: 40px;
                    }
                }

                @media (min-width: 1200px) {
                    .anti-gravity-grid {
                        grid-template-columns: repeat(4, 1fr);
                        gap: 60px;
                    }
                }

                .floating-card {
                    position: relative;
                    height: 220px;
                    animation: float-cycle 6s ease-in-out infinite alternate;
                    animation-delay: var(--float-delay);
                    transition: all 0.6s cubic-bezier(0.23, 1, 0.32, 1);
                    transform-style: preserve-3d;
                }

                .floating-card:nth-child(even) {
                    margin-top: 40px;
                }

                .card-glass {
                    position: absolute;
                    inset: 0;
                    background: rgba(15, 23, 42, 0.4);
                    backdrop-filter: blur(25px);
                    -webkit-backdrop-filter: blur(25px);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    border-radius: 24px;
                    padding: 40px 20px;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: center;
                    z-index: 2;
                    transition: all 0.5s ease;
                    box-shadow: inset 0 0 20px rgba(255, 255, 255, 0.02);
                }

                :global([data-theme="light"]) .card-glass {
                    background: rgba(255, 255, 255, 0.7);
                    border-color: rgba(0, 0, 0, 0.05);
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.03);
                }

                .card-glow-inner {
                    position: absolute;
                    top: -20%;
                    left: -20%;
                    width: 140%;
                    height: 140%;
                    background: radial-gradient(circle at center, var(--accent-clr) 0%, transparent 70%);
                    opacity: 0.05;
                    transition: opacity 0.5s ease;
                    pointer-events: none;
                }

                :global([data-theme="light"]) .card-glow-inner {
                    opacity: 0.1;
                }

                .model-icon-box {
                    width: 60px;
                    height: 60px;
                    margin-bottom: 24px;
                    color: var(--accent-clr);
                    filter: drop-shadow(0 0 8px var(--accent-clr));
                    transition: all 0.5s ease;
                }

                .floating-card h4 {
                    font-size: 1.25rem;
                    font-weight: 700;
                    color: #fff;
                    margin-bottom: 8px;
                    letter-spacing: 0.5px;
                    transition: color 0.5s ease;
                }

                :global([data-theme="light"]) .floating-card h4 {
                    color: #0f172a;
                }

                .floating-card span {
                    font-size: 0.85rem;
                    color: rgba(148, 163, 184, 0.7);
                    font-weight: 500;
                    text-transform: uppercase;
                    letter-spacing: 2px;
                    transition: color 0.5s ease;
                }

                :global([data-theme="light"]) .floating-card span {
                    color: rgba(100, 116, 139, 0.9);
                    letter-spacing: 1.5px;
                }

                .card-shadow-diffused {
                    position: absolute;
                    bottom: -30px;
                    left: 10%;
                    width: 80%;
                    height: 40px;
                    background: var(--accent-clr);
                    filter: blur(40px);
                    opacity: 0.15;
                    transition: all 0.5s ease;
                    z-index: 1;
                }

                :global([data-theme="light"]) .card-shadow-diffused {
                    opacity: 0.1;
                }

                .floating-card:hover {
                    transform: translateY(-25px) rotateX(8deg) rotateY(8deg);
                    animation-play-state: paused;
                }

                .floating-card:hover .card-glass {
                    background: rgba(15, 23, 42, 0.6);
                    border-color: rgba(255, 255, 255, 0.2);
                    box-shadow: 0 20px 50px rgba(0, 0, 0, 0.4);
                }

                :global([data-theme="light"]) .floating-card:hover .card-glass {
                    background: rgba(255, 255, 255, 0.9);
                    border-color: rgba(0, 0, 0, 0.1);
                    box-shadow: 0 20px 50px rgba(13, 148, 136, 0.1);
                }

                .floating-card:hover .card-glow-inner {
                    opacity: 0.15;
                }

                .floating-card:hover .model-icon-box {
                    transform: scale(1.15) translateZ(30px);
                    filter: drop-shadow(0 0 15px var(--accent-clr));
                }

                .floating-card:hover .card-shadow-diffused {
                    opacity: 0.4;
                    transform: scale(1.2) translateY(10px);
                    filter: blur(50px);
                }

                :global([data-theme="light"]) .floating-card:hover .card-shadow-diffused {
                    opacity: 0.25;
                }

                @keyframes float-cycle {
                    0% { transform: translateY(0) rotateX(0deg); }
                    100% { transform: translateY(-15px) rotateX(3deg); }
                }

                @media (max-width: 640px) {
                    .floating-card:nth-child(even) {
                        margin-top: 0;
                    }
                    .ai-models-section {
                        padding: 80px 0;
                    }
                    .floating-card {
                        height: 180px;
                    }
                }
            `}</style>

        </section>
    );
}

