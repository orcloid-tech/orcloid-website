export default function Benefits() {
    const items = [
        { num: '01', title: 'Decentralization', desc: 'Data is distributed across a network of nodes, eliminating single points of failure. Globally distributed teams can access and update the same ledger in real time.' },
        { num: '02', title: 'Privacy', desc: 'Transactions can be validated without revealing sensitive information — balancing transparency with stringent privacy controls in an era of tightening data regulations.' },
        { num: '03', title: 'Security', desc: "Each block is cryptographically linked, creating an immutable record that's nearly impossible to alter. Unauthorized attempts are immediately identified and rejected." },
        { num: '04', title: 'Transparency', desc: 'Every transaction is visible to authorized participants and independently verifiable, fostering trust between customers, partners, and regulators.' },
        { num: '05', title: 'Traceability', desc: 'Tamper-proof, chronological records of every step from origin to endpoint — enabling fast issue identification and reducing fraud opportunities.' },
        { num: '06', title: 'Efficiency & Cost Reduction', desc: 'Smart contracts automate manual processes, reducing operational delays, errors, and administrative costs with self-executing agreements.' },
        { num: '07', title: 'Systemic Trust', desc: 'The combination of transparency, security, and decentralization creates a system stakeholders can trust — driving adoption and resilient business relationships.' },
    ];

    return (
        <section id="benefits" className="benefits-section">
            <div className="container">
                <div className="section-header reveal-up">
                    <span className="section-tag">Why Blockchain</span>
                    <h2 className="section-title">Benefits of <span className="accent-text">Blockchain Development</span></h2>
                    <p className="section-desc">Blockchain is rapidly becoming a foundational layer across finance, healthcare, logistics, and real estate. Here are its core technical benefits.</p>
                </div>
                <div className="benefits-grid">
                    {items.map((b) => (
                        <div className="benefit-card reveal-up" key={b.num}>
                            <div className="benefit-number">{b.num}</div>
                            <h3>{b.title}</h3>
                            <p>{b.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
