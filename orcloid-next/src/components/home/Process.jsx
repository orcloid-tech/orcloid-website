const STEPS = [
    { title: 'Requirement gathering & planning', desc: 'We start with your business objectives, operational challenges and expected outcomes. Clear AI goals are defined and a structured roadmap guides development, with every milestone tied to your strategy.' },
    { title: 'Data collection & preparation', desc: 'Relevant data is gathered from reliable sources, then cleaned, structured and validated. A well-prepared dataset is the base for accurate, dependable model training.' },
    { title: 'Model development & iteration', desc: 'Models are built in phases. Performance is evaluated at every step and refined on real test results until the outcomes are stable.' },
    { title: 'Validation & testing', desc: 'Before launch, models are tested against real-world scenarios and business requirements — accuracy, stability and operational fit are all verified.' },
    { title: 'Deployment & monitoring', desc: 'The approved solution goes live with a structured integration. Ongoing monitoring tracks performance, catches issues early and supports updates for long-term reliability.' },
];

export default function Process() {
    return (
        <section id="process" className="o-section o-process" data-scene="process">
            <div className="o-wrap o-process-grid">
                <div className="o-process-aside">
                    <div className="o-sticky">
                        <span className="o-label" data-reveal>05 — How we work</span>
                        <h2 className="o-h2" data-split>A structured <em className="o-em">AI development</em> approach</h2>
                        <p className="o-muted" data-reveal>
                            Clear planning, careful data handling, systematic model building, thorough validation and a
                            controlled rollout — so results are measurable, not hopeful.
                        </p>
                    </div>
                </div>

                <ol className="o-steps" data-steps>
                    <span className="o-steps-line" aria-hidden="true"><i data-steps-fill></i></span>
                    {STEPS.map((s, i) => (
                        <li className="o-step" key={s.title} data-step>
                            <span className="o-step-dot" aria-hidden="true"></span>
                            <span className="o-step-num">Step {String(i + 1).padStart(2, '0')}</span>
                            <h3>{s.title}</h3>
                            <p>{s.desc}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
