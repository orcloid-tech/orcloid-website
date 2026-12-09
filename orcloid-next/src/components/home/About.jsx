import Image from 'next/image';
import { Check } from 'lucide-react';

const LEAD =
    'At ORCLOID, we help businesses unlock the real value of artificial intelligence through practical and results-focused solutions. Our team works closely with organizations to understand their objectives and deliver AI systems that improve efficiency and support smarter decision-making.';

const POINTS = [
    'Intelligence-driven decision frameworks',
    'Hyper-efficient autonomous workflows',
    'Predictive customer engagement models',
    'Elastic scalability for global operations',
];

export default function About() {
    return (
        <section id="about" className="o-section o-about" data-scene="about">
            <div className="o-wrap">
                <div className="o-head o-head--split">
                    <span className="o-label" data-reveal>01 — Who we are</span>
                    <h2 className="o-h2" data-split>
                        Your globally trusted partner in <em className="o-em">AI development</em> for smart businesses
                    </h2>
                </div>

                <p className="o-scrub" data-scrub>
                    {LEAD.split(' ').map((w, i) => (
                        <span key={i}>{w} </span>
                    ))}
                </p>

                <div className="o-about-grid">
                    <figure className="o-about-media" data-clip>
                        <div className="o-about-img" data-parallax="-0.12">
                            <Image
                                src="/img/blue/ai-industry-network-brain.jpg"
                                alt="AI connected to finance, transport, healthcare, manufacturing, retail, automotive, energy and education"
                                fill
                                sizes="(max-width: 900px) 92vw, 46vw"
                            />
                        </div>
                        <figcaption>
                            <span>Strategy</span><span>Build</span><span>Deploy</span><span>Scale</span>
                        </figcaption>
                    </figure>

                    <div className="o-about-copy">
                        <span className="o-tag" data-reveal>Market perspective</span>
                        <h3 className="o-h3" data-split>The strategic advantage of AI-first operations</h3>
                        <p data-reveal>
                            Artificial intelligence is no longer optional — it is a cornerstone of the modern enterprise.
                            It turns raw data into actionable intelligence, anticipates market shifts with predictive
                            modelling, and lets teams act with far more precision.
                        </p>
                        <p data-reveal>
                            Embed AI into the core of your workflows and growth stops depending on headcount. From strategy
                            to full-scale deployment, we manage the whole lifecycle with clarity and accountability.
                        </p>
                        <ul className="o-checks" data-reveal-group>
                            {POINTS.map((p) => (
                                <li key={p} data-reveal>
                                    <span className="o-check"><Check size={14} strokeWidth={2.6} /></span>
                                    {p}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
