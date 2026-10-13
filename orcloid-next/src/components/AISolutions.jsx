import { Blocks, ChartCandlestick, Headset, TrendingUp } from 'lucide-react';

const SOLUTIONS = [
    {
        title: 'AI for Blockchain',
        desc: 'We apply artificial intelligence to strengthen blockchain ecosystems through smart contract monitoring, fraud detection, transaction analysis, and network optimization. AI improves transparency, identifies irregular activities, and supports more secure decentralized operations.',
        Icon: Blocks,
    },
    {
        title: 'AI for Cryptocurrency Exchange',
        desc: 'Our AI solutions enhance crypto exchange platforms with real-time risk assessment, automated trading insights, liquidity analysis, and anomaly detection. These systems help exchanges improve security, manage volatility, and deliver better user experiences.',
        Icon: ChartCandlestick,
    },
    {
        title: 'AI Customer Service Optimization',
        desc: 'We implement AI-driven support systems that automate ticket handling, improve response accuracy, and analyze customer behavior. Intelligent chatbots and virtual assistants reduce support workload while maintaining consistent and reliable communication.',
        Icon: Headset,
    },
    {
        title: 'AI Predictive Analysis Solutions',
        desc: 'Our predictive analytics solutions use historical and real-time data to forecast trends, identify risks, and uncover business opportunities. These systems support strategic planning, demand forecasting, and data-backed decision-making across industries.',
        Icon: TrendingUp,
    },
];

export default function AISolutions() {
    return (
        <section id="ai-solutions" className="ai-solutions-section">
            <div className="container">
                <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '60px' }}>
                    <h2 className="section-title">AI-Powered <span className="accent-text">Business Solutions</span> We Offer</h2>
                    <p className="section-desc" style={{ maxWidth: '900px', margin: '0 auto' }}>
                        We design intelligent business systems that help organizations optimize workflows, minimize operational gaps, and increase process reliability. Our AI-driven platforms convert raw information into actionable intelligence, supporting structured planning and operational control.
                    </p>
                </div>

                <div className="sol-grid reveal-up">
                    {SOLUTIONS.map(({ title, desc, Icon }, i) => (
                        <article className="sol-card" key={title}>
                            <div className="sol-head">
                                <span className="sol-icon-box">
                                    <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
                                </span>
                                <span className="sol-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                            </div>
                            <h3 className="sol-title">{title}</h3>
                            <p className="sol-desc">{desc}</p>
                            <span className="sol-bar" aria-hidden="true"></span>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
