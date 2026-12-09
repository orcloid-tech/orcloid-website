import { BrainCircuit, Target, MessagesSquare, BadgeCheck } from 'lucide-react';

const REASONS = [
    { title: 'Strong technical expertise', Icon: BrainCircuit, desc: 'AI engineers and data scientists with deep experience in machine learning, neural networks and natural language processing.' },
    { title: 'Industry-focused solutions', Icon: Target, desc: 'We build business solutions, not demos. Every implementation is shaped around the challenges and goals of your industry.' },
    { title: 'Transparent communication', Icon: MessagesSquare, desc: 'Regular updates, clear documentation and honest technical guidance from kickoff to handover — and after.' },
    { title: 'Proven delivery record', Icon: BadgeCheck, desc: 'More than 110 projects delivered: complex AI transitions shipped on time, with measurable business value.' },
];

export default function WhyChoose() {
    return (
        <section id="why-choose" className="o-section o-why" data-scene="why">
            <div className="o-wrap">
                <div className="o-head o-head--split">
                    <span className="o-label" data-reveal>09 — Why ORCLOID</span>
                    <div>
                        <h2 className="o-h2" data-split>
                            Why choose ORCLOID as the best <em className="o-em">AI development company in India?</em>
                        </h2>
                        <p className="o-muted o-why-lead" data-reveal>
                            A trusted AI partner for startups, enterprises and growing organisations. We pair technical
                            depth with strategic planning to build AI that improves efficiency, sharpens decisions and
                            supports long-term goals.
                        </p>
                    </div>
                </div>

                <div className="o-why-grid" data-reveal-group>
                    {REASONS.map(({ title, desc, Icon }, i) => (
                        <div className="o-why-item" key={title} data-reveal>
                            <span className="o-why-num">{String(i + 1).padStart(2, '0')}</span>
                            <span className="o-why-icon"><Icon size={24} strokeWidth={1.5} aria-hidden="true" /></span>
                            <h3>{title}</h3>
                            <p>{desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
