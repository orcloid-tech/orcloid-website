const ITEMS = [
    { title: 'Improved operational efficiency', desc: 'AI takes repetitive work off your team and organises workflows more effectively. Daily operations run faster, internal resources go further, and people can concentrate on the work that actually grows the business.' },
    { title: 'Data-driven decision making', desc: 'AI-powered analytics process large volumes of data quickly and accurately, surfacing patterns and trends that manual analysis misses — so leadership decisions rest on reliable data.' },
    { title: 'Cost optimisation', desc: 'Fewer errors, less manual work and more accurate processes cut operating costs. Over time that means better budget allocation and tighter financial control.' },
    { title: 'Better customer experience', desc: 'Chatbots and recommendation engines respond to customers faster and personalise each interaction, which builds trust and longer relationships.' },
    { title: 'Process automation', desc: 'Data entry, reporting and monitoring run with minimal human intervention, bringing consistency across departments and fewer delays and bottlenecks.' },
    { title: 'Increased productivity', desc: 'Intelligent tools simplify complex tasks and remove repetitive ones, so teams finish more, more reliably, and keep output steady.' },
];

export default function Benefits() {
    return (
        <section id="benefits" className="o-section o-benefits" data-scene="benefits">
            <div className="o-wrap o-benefits-grid">
                <div className="o-benefits-aside">
                    <div className="o-sticky">
                        <span className="o-label" data-reveal>03 — Why AI</span>
                        <h2 className="o-h2" data-split>Benefits of <em className="o-em">AI development</em></h2>
                        <p className="o-muted" data-reveal>
                            Intelligent systems let a business operate with more clarity, efficiency and consistency —
                            less manual workload, better accuracy and a faster response to change.
                        </p>
                        <div className="o-benefits-counter" aria-hidden="true">
                            <span className="o-benefits-window">
                                <span className="o-benefits-roll" data-benefit-roll>
                                    {ITEMS.map((_, i) => <span key={i}>{String(i + 1).padStart(2, '0')}</span>)}
                                </span>
                            </span>
                            <span className="o-benefits-of">/ 06</span>
                        </div>
                    </div>
                </div>

                <ol className="o-benefits-list">
                    {ITEMS.map((b, i) => (
                        <li className="o-benefit" key={b.title} data-benefit={i} data-reveal>
                            <span className="o-benefit-num">{String(i + 1).padStart(2, '0')}</span>
                            <div>
                                <h3>{b.title}</h3>
                                <p>{b.desc}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
