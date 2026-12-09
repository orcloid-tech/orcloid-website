'use client';
import { useState } from 'react';
import { Brain, Link2, Monitor, Server, Smartphone } from 'lucide-react';

const GROUPS = [
    { title: 'AI', Icon: Brain, desc: 'Systems that learn and adapt.', tags: ['Python', 'R', 'TensorFlow', 'PyTorch', 'OpenAI API', 'Keras', 'LangChain', 'Pandas', 'NumPy'] },
    { title: 'Blockchain', Icon: Link2, desc: 'Decentralised, transparent infrastructure.', tags: ['Ethereum', 'BNB Chain', 'Polygon', 'NEAR', 'Solana', 'Avalanche', 'Arbitrum', 'Aptos', 'Sui', 'TON', 'Polkadot', 'Cosmos'] },
    { title: 'Front end', Icon: Monitor, desc: 'Responsive, considered interfaces.', tags: ['React.js', 'Next.js', 'Vue.js', 'TypeScript', 'Redux', 'MobX', 'RxJS', 'GraphQL'] },
    { title: 'Back end', Icon: Server, desc: 'Robust, scalable server architecture.', tags: ['Node.js', 'Go', 'Rust', 'Python', 'C++', 'C#', 'TypeScript', 'SQL & NoSQL', 'Elasticsearch', 'Docker'] },
    { title: 'Mobile', Icon: Smartphone, desc: 'Native and cross-platform apps.', tags: ['Swift', 'Kotlin', 'Java', 'Objective-C', 'React Native'] },
];

export default function TechStack() {
    const [active, setActive] = useState(0);
    const group = GROUPS[active];

    return (
        <section id="tech-stack" className="o-section o-tech" data-scene="tech">
            <div className="o-wrap">
                <div className="o-head o-head--row">
                    <div>
                        <span className="o-label" data-reveal>08 — Stack</span>
                        <h2 className="o-h2" data-split>What <em className="o-em">powers</em> our solutions</h2>
                    </div>
                    <p className="o-muted" data-reveal>
                        A team of specialists who build inside and out, comfortable with projects of any size or
                        complexity.
                    </p>
                </div>

                <div className="o-tech-box" data-reveal>
                    <div className="o-tech-tabs" role="tablist" aria-label="Technology groups">
                        {GROUPS.map(({ title, Icon, desc }, i) => (
                            <button
                                key={title}
                                type="button"
                                role="tab"
                                aria-selected={i === active}
                                className={`o-tech-tab${i === active ? ' is-active' : ''}`}
                                onClick={(e) => { setActive(i); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' }); }}
                                onMouseEnter={() => setActive(i)}
                            >
                                <span className="o-tech-tab-num">{String(i + 1).padStart(2, '0')}</span>
                                <Icon size={20} strokeWidth={1.6} aria-hidden="true" />
                                <span className="o-tech-tab-text">
                                    <strong>{title}</strong>
                                    <small>{desc}</small>
                                </span>
                            </button>
                        ))}
                    </div>

                    <div className="o-tech-panel" role="tabpanel" aria-label={group.title}>
                        <div className="o-tech-panel-head">
                            <group.Icon size={28} strokeWidth={1.4} aria-hidden="true" />
                            <span>{group.title}</span>
                            <em>{group.tags.length} technologies</em>
                        </div>
                        <ul className="o-tech-tags" key={active}>
                            {group.tags.map((t, i) => (
                                <li key={t} style={{ animationDelay: `${i * 35}ms` }}>{t}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
