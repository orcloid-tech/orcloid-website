import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';

export const metadata = {
    title: 'Arbitrage Bot Development | Crypto Arbitrage Trading Bot',
    description: 'ORCLOID builds high-performance crypto arbitrage bots for CEX, DEX, and cross-chain markets. Our arbitrage trading software captures price inefficiencies automatically with low-latency execution.',
    keywords: 'arbitrage bot development, crypto arbitrage bot, trading arbitrage software, defi arbitrage bot, cross-exchange arbitrage, flash loan arbitrage bot',
    alternates: {
        canonical: '/services/arbitrage-bot-development',
    },
};

export default function ArbitrageBotDevelopment() {
    const services = [
        {
            title: 'CEX-to-CEX Arbitrage Bots',
            desc: 'We build bots that monitor price discrepancies across centralised exchanges like Binance, Coinbase, and OKX, executing simultaneous buy-low-sell-high trades to capture risk-adjusted profit.'
        },
        {
            title: 'DEX Arbitrage Bots',
            desc: 'Our DEX arbitrage systems scan on-chain AMM pools across Uniswap, SushiSwap, Curve, and others, identifying and executing arbitrage opportunities within the same block using smart contract logic.'
        },
        {
            title: 'Triangular Arbitrage Bots',
            desc: 'We develop triangular arbitrage systems that exploit pricing inefficiencies between three or more trading pairs on the same exchange, cycling through asset conversions to generate profit.'
        },
        {
            title: 'Flash Loan Arbitrage Bots',
            desc: 'We build flash loan-powered arbitrage contracts that borrow large capital within a single transaction, execute multi-step arbitrage across DeFi protocols, and repay the loan — all atomically.'
        },
        {
            title: 'Cross-Chain Arbitrage Bots',
            desc: 'We develop systems that identify price gaps between the same asset on different blockchain networks and execute cross-chain trades using bridges and messaging protocols to capture the spread.'
        },
        {
            title: 'Statistical Arbitrage Systems',
            desc: 'We build quantitative arbitrage systems that exploit mean-reverting price relationships between correlated crypto assets, executing pairs trading strategies with defined entry and exit signals.'
        },
        {
            title: 'Latency Optimisation & Co-location',
            desc: 'We optimise bot infrastructure for minimum execution latency, including co-location near exchange matching engines and WebSocket-based order book streaming for the fastest possible signal response.'
        },
        {
            title: 'Risk Management & Monitoring',
            desc: 'All our arbitrage bots include configurable risk controls — maximum exposure limits, drawdown kill switches, slippage guards, and real-time monitoring dashboards for full operational visibility.'
        }
    ];

    const arbitrageTypes = [
        { title: 'Simple Arbitrage', desc: 'Buy on one exchange, sell on another. The foundation of all arbitrage — effective when price gaps are large enough to cover fees and execution risk.' },
        { title: 'Triangular Arbitrage', desc: 'Exploit rate mismatches between three currency pairs on a single exchange without requiring cross-exchange transfers.' },
        { title: 'Flash Loan Arbitrage', desc: 'Borrow capital atomically within a smart contract, execute complex multi-protocol arbitrage, and repay in one transaction with zero capital requirement.' },
        { title: 'Statistical Arbitrage', desc: 'Use quantitative models to trade correlated asset pairs when their historical price relationship temporarily diverges.' },
        { title: 'Latency Arbitrage', desc: 'React to price updates faster than the market, exploiting the window between a price change on one venue and its propagation to others.' },
        { title: 'Funding Rate Arbitrage', desc: 'Capture the spread between perpetual futures funding rates and spot positions, earning yield from funding while maintaining a delta-neutral position.' },
    ];

    const processSteps = [
        { number: '01', title: 'Strategy Definition', desc: 'We work with you to define the arbitrage strategy, target markets, risk parameters, and profit thresholds that the bot will operate under.' },
        { number: '02', title: 'Architecture Design', desc: 'We design the execution infrastructure — data feeds, order routing, latency stack, and risk management components — for your target strategy.' },
        { number: '03', title: 'Bot Development', desc: 'The arbitrage engine is built, integrating all required exchange APIs, on-chain connectors, and smart contract logic for on-chain strategies.' },
        { number: '04', title: 'Backtesting & Simulation', desc: 'The strategy is backtested against historical data and run in paper trading mode to validate performance before live deployment.' },
        { number: '05', title: 'Live Deployment', desc: 'We deploy to production infrastructure, configure monitoring, and run a supervised live period to confirm the bot operates as expected.' },
        { number: '06', title: 'Ongoing Optimisation', desc: 'Markets evolve and so should your bot. We provide ongoing support for strategy tuning, new market additions, and performance improvements.' },
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Arbitrage Trading</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        Arbitrage Bot <span className="accent-text">Development</span>
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Capture crypto price inefficiencies automatically with custom-built arbitrage bots. ORCLOID develops high-performance CEX, DEX, flash loan, and cross-chain arbitrage trading systems with institutional-grade execution and risk controls.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">Discuss Your Strategy</Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Why Arbitrage?</span>
                        <h2 className="section-title">Systematically Profit from <span className="accent-text">Market Inefficiencies</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Cryptocurrency markets operate across hundreds of exchanges and thousands of on-chain liquidity pools simultaneously. Price discrepancies between venues are constant, but they close within milliseconds. Human traders cannot act fast enough — automated arbitrage bots can.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID builds arbitrage bots engineered for the speed, reliability, and risk management that profitable systematic trading requires. Whether you are targeting simple cross-exchange spreads or complex flash loan arbitrage across DeFi protocols, our team has the technical depth to build and deploy the right system.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['CEX & DEX support', 'Flash loan capable', 'Low-latency execution', 'Built-in risk controls'].map((item, i) => (
                                <div key={i} style={{ padding: '15px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span style={{ fontWeight: 600, color: 'var(--teal)' }}>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Development Services</span>
                        <h2 className="section-title">Custom <span className="accent-text">Arbitrage Bot</span> Solutions</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {services.map((s, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.08 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><polyline points="17 1 21 5 17 9"></polyline><path d="M3 11V9a4 4 0 0 1 4-4h14"></path><polyline points="7 23 3 19 7 15"></polyline><path d="M21 13v2a4 4 0 0 1-4 4H3"></path></svg>
                                </div>
                                <h3 style={{ fontSize: '1.3rem', color: 'var(--white)', marginBottom: '15px' }}>{s.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.7' }}>{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Strategy Types</span>
                        <h2 className="section-title">Arbitrage Strategies <span className="accent-text">We Implement</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {arbitrageTypes.map((t, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'var(--bg-surface)', borderBottom: '4px solid var(--teal)', borderRadius: '16px' }}>
                                <h3 style={{ fontSize: '1.2rem', color: 'var(--teal)', marginBottom: '12px' }}>{t.title}</h3>
                                <p style={{ color: 'var(--silver)', marginBottom: 0 }}>{t.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section style={{ padding: 'clamp(50px, 6vw, 80px) 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{ background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)', padding: 'clamp(32px, 5vw, 60px) clamp(24px, 4vw, 60px)', borderRadius: '32px', textAlign: 'center', border: '1px solid var(--glass-border)', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Build Your <span className="accent-text">Arbitrage Bot</span> Today</h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Talk to our trading systems engineers about your arbitrage strategy and target markets.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">Get Started</Link>
                    </div>
                </div>
            </section>

            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Our Approach</span>
                        <h2 className="section-title">From Strategy to <span className="accent-text">Live Trading</span></h2>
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

            <section style={{ padding: 'clamp(60px, 8vw, 100px) 0' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '1000px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">The Orcloid Edge</span>
                        <h2 className="section-title">Why Choose ORCLOID for <span className="accent-text">Arbitrage Bot Development?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID combines expertise in quantitative trading strategy, low-latency systems engineering, and blockchain development. We understand that arbitrage bots live or die by execution speed, reliability, and risk management — and we build accordingly.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            We work closely with you throughout development, from strategy design through to live deployment, ensuring the finished system performs consistently in real market conditions.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">Start the Conversation</Link>
                    </div>
                </div>
            </section>

            <section id="contact-us" style={{ padding: 'clamp(60px, 8vw, 100px) 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(400px, 100%), 1fr))', gap: 'clamp(40px, 6vw, 80px)', alignItems: 'center' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Contact Us</span>
                            <h2 className="section-title">Ready to <span className="accent-text">Start Your Project?</span></h2>
                            <p className="section-desc">Share your arbitrage strategy requirements and our engineering team will provide a detailed proposal.</p>
                            <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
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
