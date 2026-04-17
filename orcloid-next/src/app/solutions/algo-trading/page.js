import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';

export const metadata = {
    title: 'Algo Trading Software | Algorithmic Cryptocurrency Trading Platform',
    description: 'ORCLOID develops professional algo trading software for cryptocurrency markets. Build automated trading bots, strategy backtesting tools, and high-frequency trading systems with our advanced algorithmic trading platform.',
    keywords: 'algo trading software, algorithmic trading platform, crypto trading bot development, automated trading software, HFT crypto platform, backtesting software',
    alternates: {
        canonical: '/solutions/algo-trading',
    },
};

export default function AlgoTrading() {
    const features = [
        {
            title: 'Strategy Builder & Backtesting Engine',
            desc: 'Traders can design, code, and backtest strategies using historical market data without risking live capital. Our backtesting engine simulates realistic market conditions including slippage and fee deductions.'
        },
        {
            title: 'Low-Latency Order Execution',
            desc: 'Co-located execution infrastructure and optimised order routing minimise the time between signal generation and order placement, giving algorithmic strategies the speed advantage they require.'
        },
        {
            title: 'Multi-Exchange Connectivity',
            desc: 'Connect to multiple centralised and decentralised exchanges simultaneously. Our normalised API layer abstracts exchange differences, allowing strategies to operate across venues with a single codebase.'
        },
        {
            title: 'Real-Time Market Data Feed',
            desc: 'WebSocket-based market data streams deliver level-2 order book data, trades, funding rates, and other market signals with minimal latency to power data-driven trading strategies.'
        },
        {
            title: 'Risk Management Controls',
            desc: 'Built-in safeguards including maximum drawdown limits, daily loss caps, position size limits, and kill switches ensure algorithmic strategies operate within predefined risk boundaries at all times.'
        },
        {
            title: 'Paper Trading Mode',
            desc: 'Strategies can run in simulation mode against live market data before going live with real capital, allowing thorough validation without financial exposure.'
        },
        {
            title: 'Strategy Marketplace',
            desc: 'Optionally deploy a strategy marketplace where developers can publish and monetise their strategies, and traders can subscribe to proven algorithmic approaches without building their own.'
        },
        {
            title: 'Portfolio & Performance Analytics',
            desc: 'Comprehensive dashboards track P&L, Sharpe ratio, maximum drawdown, win rate, and other performance metrics for each strategy and across the entire portfolio in real time.'
        }
    ];

    const strategyTypes = [
        { title: 'Market Making', desc: 'Place simultaneous buy and sell limit orders to capture the bid-ask spread across any trading pair. Risk is managed through inventory limits and dynamic skewing.' },
        { title: 'Trend Following', desc: 'Systematic strategies that identify and ride price trends using technical indicators, moving averages, and momentum signals across multiple timeframes.' },
        { title: 'Statistical Arbitrage', desc: 'Exploit pricing inefficiencies between correlated assets or across different exchanges, executing offsetting positions to capture risk-adjusted returns.' },
        { title: 'Mean Reversion', desc: 'Strategies that identify and trade temporary deviations from historical price ranges, expecting prices to return to their mean values over time.' },
        { title: 'Liquidity Sniping', desc: 'High-frequency strategies that identify and react to large order book events, filling positions at advantageous prices before broader market participants respond.' },
        { title: 'Grid Trading', desc: 'Automatically place buy and sell orders at predefined price intervals to profit from price oscillation within a defined range without requiring directional prediction.' },
    ];

    const processSteps = [
        { number: '01', title: 'Strategy & Use Case Discovery', desc: 'We work with you to understand your trading objectives, target markets, and preferred strategy types to define the right system architecture.' },
        { number: '02', title: 'Infrastructure Design', desc: 'We design the execution infrastructure, data pipeline, and connectivity layer to meet the latency and throughput requirements of your strategies.' },
        { number: '03', title: 'Development & Integration', desc: 'The platform is built and connected to target exchanges, data providers, and any existing portfolio management systems you use.' },
        { number: '04', title: 'Strategy Development & Backtesting', desc: 'Target strategies are coded, optimised, and validated using historical data with realistic simulation parameters.' },
        { number: '05', title: 'Paper Trading & Validation', desc: 'Strategies run in live paper trading mode to confirm performance before deploying real capital.' },
        { number: '06', title: 'Live Deployment & Monitoring', desc: 'We deploy to production, set up monitoring dashboards, and provide ongoing support for strategy refinement and infrastructure maintenance.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Algorithmic Trading</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '950px' }}>
                        <span className="accent-text">Algo Trading</span> Software
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        Automate your crypto trading strategies with professional-grade algorithmic trading software. ORCLOID builds custom algo trading platforms with backtesting engines, low-latency execution, and advanced risk controls.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Discuss Your Strategy
                        </Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            {/* Intro */}
            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Automate Your Edge</span>
                        <h2 className="section-title">Systematic Trading Powered by <span className="accent-text">Custom Algorithms</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Algorithmic trading removes emotion from the decision-making process, enabling strategies to execute at speeds and frequencies impossible for human traders. Whether you are a hedge fund, proprietary trading firm, or individual operator, a well-built algo trading platform gives you a consistent, systematic edge.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID develops custom algorithmic trading software that covers the entire workflow — from data ingestion and strategy development to backtesting, paper trading, and live deployment. We build for the latency, reliability, and risk management requirements that professional crypto trading demands.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Automated execution', 'Backtesting engine', 'Multi-exchange support', 'Real-time analytics'].map((item, i) => (
                                <div key={i} style={{ padding: '15px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span style={{ fontWeight: 600, color: 'var(--teal)' }}>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Features */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Platform Features</span>
                        <h2 className="section-title">Professional Tools for <span className="accent-text">Systematic Traders</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {features.map((f, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.08 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>
                                </div>
                                <h3 style={{ fontSize: '1.3rem', color: 'var(--white)', marginBottom: '15px' }}>{f.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.7' }}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Strategy Types */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Strategy Support</span>
                        <h2 className="section-title">Trading Strategies Our <span className="accent-text">Platform Supports</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {strategyTypes.map((s, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'var(--bg-surface)', borderBottom: '4px solid var(--teal)', borderRadius: '16px' }}>
                                <h3 style={{ fontSize: '1.2rem', color: 'var(--teal)', marginBottom: '12px' }}>{s.title}</h3>
                                <p style={{ color: 'var(--silver)', marginBottom: 0 }}>{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)', padding: 'clamp(32px, 5vw, 60px) clamp(24px, 4vw, 60px)', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Automate Your <span className="accent-text">Trading Strategy</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Talk to our engineering team about building your custom algorithmic trading system.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Get Started</Link>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Development Process</span>
                        <h2 className="section-title">From Strategy Idea to <span className="accent-text">Live Deployment</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        {processSteps.map((step, i) => (
                            <div key={i} className="reveal-up" style={{ position: 'relative', padding: '30px', background: 'var(--glass-bg)', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
                                <span style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--teal)', opacity: 0.2, position: 'absolute', top: '10px', left: '20px' }}>{step.number}</span>
                                <div style={{ position: 'relative', zIndex: 1, marginTop: '20px' }}>
                                    <h3 style={{ fontSize: '1.2rem', color: 'var(--white)', marginBottom: '12px' }}>{step.title}</h3>
                                    <p style={{ color: 'var(--silver)', fontSize: '0.95rem' }}>{step.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Orcloid */}
            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '1000px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">The Orcloid Edge</span>
                        <h2 className="section-title">Why Choose ORCLOID for <span className="accent-text">Algo Trading Software?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID combines expertise in financial markets with deep technical capability in low-latency systems, data engineering, and cryptocurrency infrastructure. Our team understands what separates a functional algorithmic trading system from one that performs consistently in live market conditions.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            We work closely with traders and quantitative analysts throughout the development process, ensuring the platform we build reflects your strategy logic, risk tolerance, and operational requirements precisely.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">Talk to Our Team</Link>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section id="contact-us" style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'center' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Contact Us</span>
                            <h2 className="section-title">Ready to <span className="accent-text">Automate Your Trading?</span></h2>
                            <p className="section-desc">Share your requirements and our engineering team will design a custom algorithmic trading solution for your needs.</p>
                            <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--teal-dim)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                    </div>
                                    <span style={{ color: 'var(--white)' }}>Let's have a call</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--teal-dim)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                    </div>
                                    <span style={{ color: 'var(--white)' }}>hello@orcloid.com</span>
                                </div>
                            </div>
                        </div>
                        <div className="reveal-up">
                            <div style={{ background: 'var(--bg-surface)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}
