import { Blocks, ChartCandlestick, Headset, TrendingUp } from 'lucide-react';

const SOLUTIONS = [
    { title: 'AI for Blockchain', Icon: Blocks, desc: 'Smart-contract monitoring, fraud detection, transaction analysis and network optimisation — AI that makes decentralised systems more transparent and more secure.' },
    { title: 'AI for Cryptocurrency Exchange', Icon: ChartCandlestick, desc: 'Real-time risk assessment, trading insight, liquidity analysis and anomaly detection that help exchanges stay secure, manage volatility and serve users better.' },
    { title: 'AI Customer Service Optimisation', Icon: Headset, desc: 'Support systems that automate ticket handling, improve response accuracy and learn from customer behaviour, cutting workload without losing the human tone.' },
    { title: 'AI Predictive Analysis', Icon: TrendingUp, desc: 'Forecasting built on historical and live data to spot trends, flag risks and uncover opportunities for planning and demand management.' },
];

export default function Solutions() {
    return (
        <section id="ai-solutions" className="o-section o-solutions" data-scene="solutions">
            <div className="o-wrap">
                <div className="o-head o-head--center">
                    <span className="o-label" data-reveal>06 — Solutions</span>
                    <h2 className="o-h2" data-split>AI-powered <em className="o-em">business solutions</em> we offer</h2>
                    <p className="o-muted" data-reveal>
                        Platforms that optimise workflows, close operational gaps and turn raw information into
                        intelligence you can act on.
                    </p>
                </div>

                <div className="o-sol-grid" data-reveal-group>
                    {SOLUTIONS.map(({ title, desc, Icon }, i) => (
                        <article className="o-sol" key={title} data-reveal data-spotlight data-tilt>
                            <div className="o-sol-top">
                                <span className="o-sol-icon"><Icon size={26} strokeWidth={1.5} aria-hidden="true" /></span>
                                <span className="o-sol-num">{String(i + 1).padStart(2, '0')}</span>
                            </div>
                            <h3>{title}</h3>
                            <p>{desc}</p>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
