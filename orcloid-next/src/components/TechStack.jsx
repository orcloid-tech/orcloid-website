export default function TechStack() {
    const groups = [
        { title: 'Blockchain', tags: ['Ethereum', 'BNB Chain', 'Polygon', 'NEAR', 'Solana', 'Avalanche', 'Arbitrum', 'Aptos', 'Sui', 'TON', 'Polkadot', 'Cosmos'] },
        { title: 'Front End', tags: ['Vue.js', 'React.js', 'Redux', 'TypeScript', 'Mobx', 'RxJS', 'GraphQL', 'Next.js'] },
        { title: 'Back End', tags: ['C++', 'Python', 'Rust', 'Node.js', 'Go', 'C#', 'TypeScript', 'JavaScript', 'SQL & NoSQL', 'Elasticsearch', 'Docker'] },
        { title: 'Mobile', tags: ['Java', 'Kotlin', 'Objective-C', 'Swift', 'React Native'] },
        { title: 'AI', tags: ['Python', 'R', 'TensorFlow', 'PyTorch', 'OpenAI API', 'Keras', 'LangChain', 'Pandas', 'NumPy'] },
    ];

    return (
        <section id="tech-stack" className="tech-section">
            <div className="container">
                <div className="section-header reveal-up">
                    <span className="section-tag">Our Stack</span>
                    <h2 className="section-title">What <span className="accent-text">Powers</span> Our Solutions</h2>
                    <p className="section-desc">ORCLOID has a team of skilled professionals who craft solutions inside and out — taking on projects of any size or complexity with confidence.</p>
                </div>
                <div className="tech-grid reveal-up">
                    {groups.map((g) => (
                        <div className="tech-group" key={g.title}>
                            <h4>{g.title}</h4>
                            <div className="tech-tags">
                                {g.tags.map((t) => <span className="tech-tag" key={t}>{t}</span>)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
