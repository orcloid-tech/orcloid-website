import { Brain, Link2, Monitor, Server, Smartphone } from 'lucide-react';

const GROUPS = [
    {
        title: 'AI',
        Icon: Brain,
        tags: ['Python', 'R', 'TensorFlow', 'PyTorch', 'OpenAI API', 'Keras', 'LangChain', 'Pandas', 'NumPy'],
        desc: 'Building intelligent systems that learn and adapt.',
    },
    {
        title: 'Blockchain',
        Icon: Link2,
        tags: ['Ethereum', 'BNB Chain', 'Polygon', 'NEAR', 'Solana', 'Avalanche', 'Arbitrum', 'Aptos', 'Sui', 'TON', 'Polkadot', 'Cosmos'],
        desc: 'Decentralized solutions for a transparent future.',
    },
    {
        title: 'Front End',
        Icon: Monitor,
        tags: ['Vue.js', 'React.js', 'Redux', 'TypeScript', 'Mobx', 'RxJS', 'GraphQL', 'Next.js'],
        desc: 'Crafting immersive and responsive user interfaces.',
    },
    {
        title: 'Back End',
        Icon: Server,
        tags: ['C++', 'Python', 'Rust', 'Node.js', 'Go', 'C#', 'TypeScript', 'JavaScript', 'SQL & NoSQL', 'Elasticsearch', 'Docker'],
        desc: 'Powering robust and scalable server-side architectures.',
    },
    {
        title: 'Mobile',
        Icon: Smartphone,
        tags: ['Java', 'Kotlin', 'Objective-C', 'Swift', 'React Native'],
        desc: 'Creating seamless mobile experiences across platforms.',
    },
];

export default function TechStack() {
    return (
        <section id="tech-stack" className="tech-section">
            <div className="tech-bg-text">TECH</div>
            <div className="container">
                <div className="section-header reveal-up">
                    <span className="section-tag">Our Stack</span>
                    <h2 className="section-title">What <span className="accent-text">Powers</span> Our Solutions</h2>
                    <p className="section-desc">ORCLOID has a team of skilled professionals who craft solutions inside and out — taking on projects of any size or complexity with confidence.</p>
                </div>

                <div className="tl reveal-up">
                    {GROUPS.map(({ title, Icon, tags, desc }, i) => (
                        <div className="tl-row" key={title}>
                            <div className="tl-head">
                                <span className="tl-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                                <span className="tl-icon">
                                    <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                                </span>
                                <div className="tl-titles">
                                    <h4 className="tl-title">{title}</h4>
                                    <p className="tl-desc">{desc}</p>
                                </div>
                            </div>

                            <ul className="tl-tags">
                                {tags.map((t) => (
                                    <li className="tl-tag" key={t}>{t}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
