export default function Benefits() {
    const items = [
        { num: '01', title: 'Improved Operational Efficiency', desc: 'AI helps businesses reduce manual effort by automating repetitive tasks and organizing workflows more effectively. This leads to faster execution of daily operations and better use of internal resources. As a result, teams can concentrate on strategic initiatives that contribute directly to business growth.' },
        { num: '02', title: 'Data-Driven Decision Making', desc: 'With AI-powered analytics, organizations can process large volumes of data quickly and accurately. It uncovers patterns, trends, and performance insights that may not be visible through manual analysis. This allows leadership teams to make informed decisions backed by reliable data.' },
        { num: '03', title: 'Cost Optimization', desc: 'AI reduces operational expenses by minimizing errors, cutting down manual work, and improving process accuracy. Automation lowers dependency on repetitive labor and decreases the risk of costly mistakes. Over time, this leads to more efficient budget allocation and improved financial control.' },
        { num: '04', title: 'Better Customer Experience', desc: 'AI enables businesses to respond to customer needs faster through intelligent systems such as chatbots and recommendation engines. It supports personalized interactions based on user behavior and preferences. This builds trust, improves satisfaction, and strengthens long-term customer relationships.' },
        { num: '05', title: 'Process Automation', desc: 'By automating routine workflows, AI improves consistency across departments. Tasks such as data entry, reporting, and monitoring can be handled with minimal human intervention. This creates a more structured operational environment with fewer delays and bottlenecks.' },
        { num: '06', title: 'Increased Productivity', desc: 'AI tools assist employees by simplifying complex tasks and reducing repetitive responsibilities. Teams can complete assignments more efficiently with intelligent support systems in place. This boosts overall organizational performance and helps maintain steady output levels.' },
    ];

    return (
        <section id="benefits" className="benefits-section">
            <div className="container">
                <div className="section-header reveal-up">
                    <span className="section-tag">Why AI</span>
                    <h2 className="section-title">Benefits of <span className="accent-text">AI Development</span></h2>
                    <p className="section-desc">AI development offers businesses the ability to operate with greater clarity, efficiency, and consistency. By integrating intelligent systems into daily operations, organizations can reduce manual workload, improve accuracy, and respond faster to changing demands.</p>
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
