import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'Cryptocurrency Trading Bot Development Company',
    description: 'Launch your crypto trading bot with ORCLOID, a leading crypto trading bot development company offering secure trading bot solutions by expert developers.',
    keywords: 'crypto trading bot development, crypto trading bot development company, crypto trading bot development services',
    alternates: {
        canonical: '/services/crypto-trading-bot-development',
    },
};

export default function CryptoTradingBotDevelopment() {
    const tradingServices = [
        {
            title: 'Arbitrage Trading Bot Development',
            desc: 'We develop arbitrage bots that monitor price differences across multiple exchanges and execute trades when profitable gaps appear. These bots are designed to act instantly, reducing the delay between detection and execution.By using structured algorithms and real-time data tracking, our bots help traders capture low-risk opportunities while maintaining consistent performance across different market conditions.'
        },
        {
            title: 'Grid Trading Bot Development',
            desc: 'Our grid trading bots follow a rule-based strategy by placing buy and sell orders within a predefined price range. This allows continuous trading without the need to predict market direction.The bot automatically adjusts to price movements, making it suitable for volatile markets where prices fluctuate frequently. This approach helps generate steady trading activity and improves overall efficiency.'
        },
        {
            title: 'DCA (Dollar-Cost Averaging) Bot Development',
            desc: 'We build DCA bots that invest fixed amounts at regular intervals, regardless of market price. This reduces the impact of short-term volatility and avoids the risk of entering the market at unfavorable points.These bots are widely used for long-term strategies where consistency and disciplined investing matter more than timing the market.'
        },
        {
            title: 'Sniper Bot (DEX Trading Bot) Development',
            desc: 'Our sniper bots are designed for decentralized exchanges, where timing is critical. They monitor blockchain activity and execute trades immediately when new tokens are listed or liquidity is added.These bots are optimized for speed and precision, allowing users to enter trades early and take advantage of initial price movements.'
        },
        {
            title: 'MEV Trading Bot Development',
            desc: 'We develop MEV bots that analyze pending blockchain transactions to identify profitable opportunities. These bots use advanced strategies such as transaction ordering and arbitrage within blockchain networks.Built with a deep understanding of blockchain mechanics, MEV bots help improve execution efficiency in competitive environments.'
        },
        {
            title: 'AI Signal Trading Bot Development',
            desc: 'Our AI signal bots process market data, technical indicators, and trading patterns to generate buy and sell signals.Instead of relying on manual analysis, users receive structured insights that support informed decision-making. These bots are designed to reduce guesswork and improve trading consistency.'
        },
        {
            title: 'Flash Loan Arbitrage Bot Development',
            desc: 'We build flash loan bots that execute complex trading strategies without requiring upfront capital. These bots borrow funds within a single transaction, perform arbitrage, and repay instantly.This type of bot is designed for advanced DeFi use cases where speed, accuracy, and smart contract execution are critical.'
        },
        {
            title: 'Telegram Trading Bot Development',
            desc: 'Our Telegram trading bots bring trading functionality directly into a messaging platform. Users can receive signals, execute trades, and monitor performance in real time without switching platforms.This improves accessibility and allows faster interaction with trading systems.'
        }
    ];

    const adminFeatures = [
        'Real-Time Strategy Performance Dashboard', 'AI-Powered Trading Signal Management', 'Multi-Exchange Trading Integration', 'Advanced Risk Management Controls', 'Automated Stop-Loss & Take-Profit System', 'Live Market Depth & Order Book Analysis', 'Arbitrage Opportunity Detection', 'Futures & Margin Trading Controls', 'Automated Portfolio Rebalancing', 'Profit & Loss (P&L) Analytics Dashboard'
    ];

    const userFeatures = [
        'Secure User Registration & Login', 'Multi-Exchange API Integration', 'Automated Trading Bot Controls', 'Real-Time Market Price Tracking', 'Custom Trading Strategy Settings', 'Advanced Stop-Loss & Take-Profit Options', 'Portfolio & Asset Management Dashboard', 'Live Profit & Loss (P&L) Tracking', 'Trade History & Performance Analytics', 'Real-Time Alerts & Trade Notifications'
    ];

    const securityFeatures = [
        'End-to-End API Key Encryption (AES-256)', 'Multi-Factor Authentication (2FA) Support', 'IP Whitelisting & Access Control', 'Anti-DDoS Protection Infrastructure', 'Real-Time Threat Monitoring & Security Alerts', 'Advanced Login & Session Management'
    ];

    const benefitsData = [
        { title: 'Advanced Automation', desc: 'Our crypto trading bot automates market analysis and trade execution with high accuracy. Users can trade 24/7 without manual monitoring or intervention. Automated strategies improve efficiency and reduce human trading errors. This helps businesses deliver a smarter trading experience.' },
        { title: 'Faster Trade Execution', desc: 'The bot executes trades instantly based on real-time market conditions. Faster execution helps users capture profitable opportunities before price changes occur. Low-latency trading improves overall platform performance and accuracy. This is especially important in highly volatile crypto markets.' },
        { title: 'Multi-Exchange Connectivity', desc: 'Our trading bot supports integration with multiple cryptocurrency exchanges through secure APIs. Users can manage different exchange accounts from a single platform. This improves trading flexibility and market accessibility. It also helps users diversify their trading strategies efficiently.' },
        { title: 'Advanced Risk Management', desc: 'The platform includes powerful risk management tools such as stop-loss, take-profit, and exposure controls. These features help traders minimize losses during sudden market fluctuations. Automated protection settings improve trading discipline and safety. This creates a more stable and controlled trading environment.' },
        { title: 'Real-Time Market Monitoring', desc: 'The trading bot continuously tracks market trends, price movements, and trading signals in real time. Users receive instant updates and insights for better decision-making. Real-time monitoring helps improve trading accuracy and responsiveness. This allows traders to react quickly to changing market conditions.' },
        { title: 'Secure Trading Infrastructure', desc: 'Our crypto trading bot is developed with advanced security technologies to protect user accounts and trading activities. Features like API encryption, 2FA, and secure login systems improve platform safety. Continuous monitoring helps detect suspicious activities and threats. This ensures a secure and reliable trading ecosystem.' }
    ];

    const processSteps = [
        { title: '1. Strategy Planning & Market Analysis', desc: 'We begin by understanding your trading goals, preferred strategies, and target markets. Our team defines entry and exit conditions, trading pairs, and technical indicators required for effective bot performance.' },
        { title: '2. Exchange API Integration & Connectivity', desc: 'We integrate your trading bot with leading cryptocurrency exchanges using secure REST and WebSocket APIs. This ensures seamless connectivity, real-time market data access, and faster trade execution.' },
        { title: '3. Trading Algorithm Development', desc: 'Our developers build the core trading engine that continuously monitors market conditions and executes trades automatically. The bot is designed to deliver fast, accurate, and efficient trading performance.' },
        { title: '4. Backtesting & Strategy Optimization', desc: 'We test your trading strategy using historical market data to evaluate performance under different market conditions. This helps optimize trading logic, improve accuracy, and reduce potential risks before deployment.' },
        { title: '5. Risk Management & Security Setup', desc: 'Advanced risk management tools such as stop-loss, take-profit, exposure limits, and emergency shutdown controls are integrated to protect trading capital and improve platform stability.' },
        { title: '6. Admin Dashboard & User Interface Development', desc: 'We design intuitive dashboards for monitoring live trades, portfolio performance, profit & loss analytics, and strategy management. This provides users with complete control and real-time trading insights.' },
        { title: '7. Security Testing & Performance Audits', desc: 'Before launch, we conduct detailed security audits, API testing, server stress testing, and trading logic verification. This ensures the platform remains secure, stable, and ready for live market operations.' },
        { title: '8. Deployment & Ongoing Technical Support', desc: 'After successful testing, we deploy the trading bot on the live environment. Our team provides continuous support, performance monitoring, maintenance, and future strategy upgrades for long-term success.' }
    ];

    const appFeatures = [
        'Real-Time Market Tracking', 'Automated Trading Engine', 'Multi-Exchange Integration', 'Trading Strategy Management', 'AI & Machine Learning Features', 'Portfolio Management', 'Risk Management Tools', 'API Key & Connection Monitoring', 'Real-Time Alerts & Notifications', 'Cloud-Based Bot Hosting'
    ];

    const faqData = [
        { q: '1. What is crypto trading bot development?', a: 'Crypto trading bot development is the process of building automated software that interacts with cryptocurrency exchanges via APIs to execute trades on behalf of users. These bots are programmed to follow specific strategies, analyzing market data and making decisions without human emotion to maximize profits and manage risk efficiently.' },
        { q: '2. Which trading strategies can you automate?', a: 'We can automate almost any strategy, including Market Making, Grid Trading, DCA, Arbitrage, Trend Following, Mean Reversion, and Signal-based trading. We also specialize in custom logic triggered by complex technical indicators or external data feeds.' },
        { q: '3. Are these trading bots secure?', a: 'Security is our highest priority. We implement military-grade encryption for API keys, IP whitelisting for exchange access, multi-factor authentication, and thorough logic auditing. Our bots are built to operate with "withdrawal-only" API restrictions where possible, ensuring user funds remain in their own exchange accounts.' },
        { q: '4. Do you provide bots for decentralized exchanges (DEX)?', a: 'Yes, we develop trading bots for both Centralized Exchanges (CEX) like Binance and Coinbase, and Decentralized Exchanges (DEX) like Uniswap and PancakeSwap. Our DEX bots interact directly with smart contracts and use lightning-fast node connections for high-performance trading.' },
        { q: '5. How long does it take to develop a custom trading bot?', a: 'A standard trading bot with common strategies can be developed and deployed in 4-8 weeks. More complex systems involving AI integration or institutional-level frequency requirements can take 3-5 months for full engineering and rigorous backtesting.' }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">24/7 automated trading</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        <span className="accent-text">Crypto Trading Bot</span> Development Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Upgrade your crypto exchange with ORCLOID’s crypto trading bot development solutions. Enable smarter trading, faster execution, and better user outcomes with AI-powered automation built for real market conditions.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Get A Proposal
                        </Link>
                    </div>

                    <div className="hero-stats reveal-up" style={{ justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap', display: 'flex', gap: '40px' }}>
                        <div className="stat" style={{ padding: '0 10px', maxWidth: '200px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>80+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Algorithm & Quant Trading Specialists</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px', maxWidth: '200px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>25+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Successful Crypto Bot Deployments</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px', maxWidth: '200px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>24/7</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Real-Time Automated Trading</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px', maxWidth: '200px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>20+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>AI-Powered Trading Bots Built</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Intro Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Trading Precision Mastering</span>
                        <h2 className="section-title">High-End <span className="accent-text">Crypto Trading Bot Development</span> by ORCLOID Experts</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            ORCLOID is a trusted crypto trading bot development company delivering expert crypto trading bot development solutions built on real trading experience and proven technical practices. Our bots analyze market data, execute trades in real time, and operate with strong security, risk controls, and consistent performance, even during volatile conditions.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '20px auto 0' }}>
                            We focus on accuracy, system stability, and transparent development processes, helping businesses and traders rely on automated strategies that support long-term growth and better trading outcomes.ORCLOID integrates strong data protection measures, secure APIs, and performance-focused architecture to support continuous trading without disruptions. Every solution is built with a focus on accuracy, system stability, and long-term usability.
                        </p>
                    </div>
                    <div className="reveal-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginTop: '40px' }}>
                        {['Real-time trade execution', 'Automated trading strategies', 'Emotion-free decisions', 'Secure & reliable bot'].map((item, i) => (
                            <div key={i} style={{ padding: '12px 24px', background: 'var(--teal-dim)', color: 'var(--teal)', borderRadius: '50px', border: '1px solid var(--glass-border)', fontSize: '0.95rem', fontWeight: '500' }}>
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Automated Strategies</span>
                        <h2 className="section-title">Types of <span className="accent-text">Crypto Trading Bots</span> We Specialize In – ORCLOID</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            ORCLOID, develop crypto trading bots based on practical trading experience, tested strategies, and deep technical knowledge of both centralized and decentralized markets. Each bot is built to operate in live environments with consistent execution, clear logic, and strong system reliability. Our focus is on creating solutions that traders and platforms can depend on for accuracy, speed, and long-term usability.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {tradingServices.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '30px', background: 'rgba(255,255,255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px', color: 'var(--white)' }}>{i + 1}. {svc.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6' }}>{svc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Bot Capabilities</span>
                        <h2 className="section-title">Features In <span className="accent-text">Crypto Trading Bot</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Our Crypto Trading Bot platform offers advanced automated trading solutions for both traders and administrators. Users can connect multiple exchanges, run AI-powered bots, monitor live market trends, and manage portfolios securely. The admin panel includes complete control over users, subscriptions, bot management, analytics, and security settings
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--teal-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Admin</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {adminFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12" /></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ background: 'rgba(2, 8, 23, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)', transitionDelay: '100ms' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--blue-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>User</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {userFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12" /></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)', transitionDelay: '200ms' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(234, 179, 8, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Security</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {securityFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12" /></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="process-section" style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Value Proposition</span>
                        <h2 className="section-title">Benefits of Our <span className="accent-text">Crypto Trading Bot Development</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {benefitsData.map((item, i) => (
                            <div key={i} className="service-card reveal-up">
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px' }}>{item.title}</h3>
                                <p style={{ color: 'var(--silver)' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Bot Roadmap</span>
                        <h2 className="section-title">Our Crypto Trading Bot <span className="accent-text">Development Process</span></h2>
                    </div>

                    <div style={{ padding: '40px 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
                        {processSteps.map((step, i) => (
                            <div key={i} className="reveal-up" style={{ position: 'relative', paddingLeft: '40px' }}>
                                <div style={{ position: 'absolute', left: 0, top: 0, width: '24px', height: '24px', borderRadius: '50%', background: 'var(--teal)', color: 'var(--bg-deep)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px' }}>{i + 1}</div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '10px', color: 'var(--white)' }}>{step.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem' }}>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mobile App Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '60px' }}>
                    <div className="reveal-up">
                        <span className="section-tag">Portable Precision</span>
                        <h2 className="section-title">Trading Bot <span className="accent-text">App Development</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '15px' }}>
                            Mobile trading bot app development is transforming the way traders interact with financial markets. These intelligent applications automate trading operations for cryptocurrencies, forex, stocks, and commodities directly through smartphones and tablets. By combining real-time market data, AI-powered analytics, and automated execution systems, trading bot apps help users trade efficiently without continuous manual monitoring.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '15px' }}>
                            As algorithmic trading adoption continues to grow globally, startups, fintech companies, crypto exchanges, and investment firms are increasingly investing in mobile trading bot solutions to provide faster, smarter, and more scalable trading experiences.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            The app connects to exchanges and brokerage platforms through APIs and performs trading activities without requiring constant user intervention.
                        </p>
                        <Link href="#contact-us" className="btn-secondary">
                            Book a Demo
                        </Link>
                    </div>

                    <div className="reveal-up" style={{ background: 'rgba(255,255,255,0.02)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                        <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '20px' }}>Features of a Professional Trading Bot in <span className="accent-text">Smart Phones</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            A professional mobile trading bot requires much more than basic automated trade execution. Modern traders expect intelligent monitoring tools, risk-control systems, real-time analytics, and complete strategy management directly from their smartphones.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '15px' }}>
                            {appFeatures.map((item, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--teal)' }}></div>
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <h2 className="section-title">Global Reach, <span className="accent-text">Unshakeable Trading Results</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '50px' }}>
                        {[
                            { name: 'Marcus K., Fund Manager', text: 'Integrating ORCLOID\'s custom market-making bot was a transformative technical move for our proprietary trading desk. We achieved incredible execution speeds and significant bid-ask spread captures across four major exchanges. Their API key handling and security protocols are institutional-grade, giving us total peace of mind.' },
                            { name: 'Elena Rossi, Crypto Startup Founder', text: 'ORCLOID delivered our retail-focused grid trading platform months ahead of schedule. Their focus on UX meant our users could launch their first automated strategy in minutes. The backend is rock-solid and has handled our mass-user growth without a single downtime incident. They truly understand the scaling needs of a high-traffic trading app.' },
                            { name: 'David W., Algorithmic Trader', text: 'We partnered with ORCLOID to build our AI-managed DCA bot ecosystem. They implemented a sentiment-analysis engine that actually works, helping our users buy more during extreme FUD and take profits during hype cycles. Communication was excellent, and they solved complex mathematical hurdles with ease. A truly expert team.' },
                            { name: 'Sarah J., Fintech CEO', text: 'The white label trading bot stack from ORCLOID allowed my firm to launch its own automated investment service months ahead of our original roadmap. The admin dashboard for strategy management is incredibly intuitive, and our clients feel secure with the multi-factor authentication they implemented for us. Highly recommended.' }
                        ].map((item, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <div style={{ display: 'flex', gap: '5px', color: '#eab308', marginBottom: '15px' }}>
                                    {[1, 2, 3, 4, 5].map(star => <svg key={star} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>)}
                                </div>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', fontStyle: 'italic', marginBottom: '20px', lineHeight: '1.7' }}>"{item.text}"</p>
                                <h4 style={{ color: 'var(--white)', fontSize: '1rem' }}>{item.name}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 className="section-title">Frequently Asked <span className="accent-text">Questions</span></h2>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {faqData.map((faq, i) => (
                            <div key={i} className="reveal-up" style={{ background: 'rgba(255, 255, 255,0.02)', padding: '24px', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.15rem', color: 'var(--white)', marginBottom: '12px' }}>{faq.q}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: 0 }}>{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Us Form */}
            <section id="contact-us" style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 className="section-title">Automate Your <span className="accent-text">Profit</span></h2>
                        <p className="section-desc">Reach out to our trading experts today and start building the future of automated crypto trading.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
