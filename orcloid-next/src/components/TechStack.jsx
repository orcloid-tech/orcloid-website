"use client";
import React, { useState } from 'react';

export default function TechStack() {
    const [hoveredIndex, setHoveredIndex] = useState(null);

    const groups = [
        { 
            title: 'AI', 
            icon: '🧠',
            tags: ['Python', 'R', 'TensorFlow', 'PyTorch', 'OpenAI API', 'Keras', 'LangChain', 'Pandas', 'NumPy'],
            desc: 'Building intelligent systems that learn and adapt.'
        },
        { 
            title: 'Blockchain', 
            icon: '⛓️',
            tags: ['Ethereum', 'BNB Chain', 'Polygon', 'NEAR', 'Solana', 'Avalanche', 'Arbitrum', 'Aptos', 'Sui', 'TON', 'Polkadot', 'Cosmos'],
            desc: 'Decentralized solutions for a transparent future.'
        },
        { 
            title: 'Front End', 
            icon: '💻',
            tags: ['Vue.js', 'React.js', 'Redux', 'TypeScript', 'Mobx', 'RxJS', 'GraphQL', 'Next.js'],
            desc: 'Crafting immersive and responsive user interfaces.'
        },
        { 
            title: 'Back End', 
            icon: '⚙️',
            tags: ['C++', 'Python', 'Rust', 'Node.js', 'Go', 'C#', 'TypeScript', 'JavaScript', 'SQL & NoSQL', 'Elasticsearch', 'Docker'],
            desc: 'Powering robust and scalable server-side architectures.'
        },
        { 
            title: 'Mobile', 
            icon: '📱',
            tags: ['Java', 'Kotlin', 'Objective-C', 'Swift', 'React Native'],
            desc: 'Creating seamless mobile experiences across platforms.'
        },
    ];

    const handleMouseMove = (e, idx) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
    };

    return (
        <section id="tech-stack" className="tech-section">
            <div className="tech-bg-text">TECH</div>
            <div className="container">
                <div className="section-header reveal-up">
                    <span className="section-tag">Our Stack</span>
                    <h2 className="section-title">What <span className="accent-text">Powers</span> Our Solutions</h2>
                    <p className="section-desc">ORCLOID has a team of skilled professionals who craft solutions inside and out — taking on projects of any size or complexity with confidence.</p>
                </div>
                
                <div className="tech-grid reveal-up">
                    {groups.map((g, idx) => (
                        <div 
                            className={`tech-group ${hoveredIndex === idx ? 'active' : ''}`} 
                            key={g.title}
                            onMouseEnter={() => setHoveredIndex(idx)}
                            onMouseLeave={() => setHoveredIndex(null)}
                            onMouseMove={(e) => handleMouseMove(e, idx)}
                        >
                            <div className="tech-group-header">
                                <div className="tech-icon">{g.icon}</div>
                                <h4>{g.title}</h4>
                            </div>
                            
                            <p className="tech-group-desc">{g.desc}</p>
                            
                            <div className="tech-tags-wrapper">
                                <div className="tech-tags">
                                    {g.tags.map((t, i) => (
                                        <span 
                                            className="tech-tag" 
                                            key={t}
                                            style={{ transitionDelay: `${i * 20}ms` }}
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                            
                            <div className="tech-card-glow"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}


