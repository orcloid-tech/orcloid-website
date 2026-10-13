import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'DCA Bot Development Company | Automated Recurring Investing | ORCLOID',
    description: 'ORCLOID specializes in DCA bot development, building high-performance automated investing systems that help users accumulate digital wealth through scheduled and rule-based dollar-cost averaging.',
    keywords: 'dca bot development, dollar cost averaging bot, automated investing software, crypto dca platform',
    alternates: {
        canonical: '/services/dca-bot-development',
    },
};

export default function DCABotDevelopment() {
    const dcaServices = [
        {
            title: 'Schedule-Based Recurring Buys',
            desc: 'We develop bots that automate the process of buying cryptocurrency at exact time intervals—daily, weekly, or monthly—ensuring a consistent accumulation strategy that ignores short-term market volatility.'
        },
        {
            title: 'Custom Price-Triggered DCA',
            desc: 'Our DCA bots can be programmed to buy more aggressively during market corrections. We implement "buy-the-dip" logic that increases entry size when prices drop below specific percentage thresholds.'
        },
        {
            title: 'Multi-Exchange Accumulation',
            desc: 'ORCLOID builds DCA systems that manage investments across multiple exchanges simultaneously, sourcing liquidity from the best-priced platform for every recurring buy execution.'
        },
        {
            title: 'Risk-Weighted Asset Allocation',
            desc: 'We implement advanced DCA logic that automatically distributes investments among multiple assets based on target portfolio weights, ensuring your long-term diversification remains consistent.'
        },
        {
            title: 'Automatic Portfolio Rebalancing',
            desc: 'Our bots don\'t just buy—they manage. We develop recurring investment engines that automatically rebalance holdings back to your target allocation after major market moves.'
        },
        {
            title: 'Fiat-to-Crypto DCA Integration',
            desc: 'Scale your user onboarding with integrations that allow customers to fund their DCA strategies directly from traditional bank accounts or debit cards through secure payment gateways.'
        },
        {
            title: 'Detailed Performance Tracking',
            desc: 'Every DCA transaction is recorded and analyzed. We create intuitive dashboards that track average buy pressure, total P&L, and portfolio growth compared to a single lump-sum investment.'
        },
        {
            title: 'Smart Gas & Fee Optimization',
            desc: 'For on-chain DCA, our bots monitor gas prices and utilize smart routing to execute buys during low-network-activity periods, maximizing the efficiency of every dollar invested.'
        }
    ];

    const strategyAdminFeatures = [
        'Real-time portfolio growth dashboard', 'Custom recurring schedule configurator', 'Asset weight & allocation manager', 'Multi-exchange API configuration hub', 'Risk management & dip-threshold settings', 'Activity logs & buy-history audits', 'Automatic status & performance alerts', 'Strategy pause & manual exit controls', 'Developer API portal management', 'Liquidity monitoring & fee analytics console', 'Compliance & white-label management'
    ];

    const botLogicFeatures = [
        'High-precision recurring buy engine', 'Latency-optimized data monitoring', 'Multi-exchange WebSocket connectivity', 'Automated price-dip detection logic', 'Real-time dollar-cost averaging math', 'Advanced order management systems', 'Database for investment history & audits', 'Risk management & slippage detection', 'Encrypted secure key & API storage', 'Performance monitoring & uptime alerts', 'Fault-tolerant reconnect node logic'
    ];

    const securityFeatures = [
        'End-to-end API key encryption (AES-256)', 'Multi-factor authentication (2FA) support', 'Strict IP whitelisting for exchange feeds', 'Anti-DDoS investment infrastructure', 'Secure signal & signal verification', 'Regular logic & smart contract audits', 'Threat monitoring and alerts', 'Hardware security module (HSM) support', 'Encrypted database for sensitive logs', 'Advanced login & session management'
    ];

    const faqData = [
        { q: '1. What is a DCA bot?', a: 'A DCA (Dollar Cost Averaging) bot is an automated software tool that invest a fixed amount of money into a cryptocurrency at regular intervals, regardless of its price. This strategy is designed to lower the average cost of an asset over time and reduce the impact of market volatility on the long-term investor.' },
        { q: '2. Why is DCA a popular crypto strategy?', a: 'DCA is favored by long-term investors because it removes the stress of "timing the market." By consistently buying over time, you accumulate more when prices are low and less when prices are high, often resulting in a better average entry price than trying to buy a single lump sum.' },
        { q: '3. Can your DCA bot handle complex triggers?', a: 'Yes. Beyond simple time intervals, we develop "Dynamic DCA" bots that can adjust investment sizes based on market conditions—such as buying more when the RSI indicates an oversold state or when the price is down a certain percentage from its all-time high.' },
        { q: '4. Is my capital safe with a DCA bot?', a: 'Our bots are built with maximum security. We implementation "withdrawal-only" API restrictions, meaning the bot can execute trades but cannot move funds out of your account. We also use military-grade encryption for all API keys and account data.' },
        { q: '5. How long does it take to deploy a custom DCA service?', a: 'A professional DCA investment platform can typically be developed and deployed in 6-10 weeks, including exchange integrations, user dashboards, and thorough risk-management logic testing.' }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Automated Investing Tech</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        Top <span className="accent-text">DCA Bot Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Build wealth consistently. Our professional DCA bot development services help you launch secure, automated investing platforms designed for long-term accumulation, smart portfolio management, and zero market-timing stress.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult Investing Experts
                        </Link>
                    </div>
                    
                    <div className="hero-stats reveal-up" style={{ justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap', display: 'flex', gap: '40px' }}>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>40+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Investment Logic Quants</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>90+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>DCA Bots Delivered</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>24/7</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Uninterrupted Accumulation</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>15+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Exchanges Integrated</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* High End Development */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Accumulation Strategy mastery</span>
                        <h2 className="section-title">High End <span className="accent-text">DCA Bot Development</span> by ORCLOID Expert</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Trying to time the perfect market entry is a losing game. Our DCA bot development services allow investors and platforms to scale their digital wealth consistently through automated, rule-based recurring buys. Whether you need a simple weekly BTC accumulator or a complex multi-asset dynamic rebalancing engine, our team of fintech engineers helps you design, build, and launch your automated investing desk within 6–10 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '20px auto 0' }}>
                            ORCLOID develops DCA platforms with robust investment engines, real-time portfolio tracking, and secure multi-exchange connectivity. We ensure that your bot is protected by military-grade encryption and features advanced risk management tools to protect every purchase. Our approach focuses on long-term accumulation logic, fee-optimized execution, and providing a seamless dashboard for users to track their automated journey to financial freedom.
                        </p>
                    </div>
                    <div className="reveal-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginTop: '40px' }}>
                        {['Scheduled Accumulation', 'Buy-The-Dip Triggers', 'Multi-Asset Rebalancing', 'Passive Wealth Protection'].map((item, i) => (
                            <div key={i} style={{ padding: '12px 24px', background: 'var(--teal-dim)', color: 'var(--teal)', borderRadius: '50px', border: '1px solid var(--glass-border)', fontSize: '0.95rem', fontWeight: '500' }}>
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Included Services Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Investing Services</span>
                        <h2 className="section-title">Fully Packed <span className="accent-text">Automated Investing</span> Solutions</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Every investor has a different horizon. We provide a full range of DCA bot development services to ensure your automation strategy aligns perfectly with your long-term goals.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {dcaServices.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px', color: 'var(--white)' }}>{svc.title}</h3>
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
                        <h2 className="section-title">DCA Platform – <span className="accent-text">Key Features</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            A high-performing DCA bot needs powerful strategy administration, rock-solid logic, and total asset security. Our solutions feature the core technical layers necessary to run a professional automated investing operation.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--teal-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Strategy Admin</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {strategyAdminFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)', transitionDelay: '100ms' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--blue-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>DCA Logic Features</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {botLogicFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12"/></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)', transitionDelay: '200ms' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(234, 179, 8, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Security & Safety</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {securityFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12"/></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Value Proposition</span>
                        <h2 className="section-title">Benefits of Our <span className="accent-text">DCA Bot</span> Engineering</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Accumulating crypto with ORCLOID provides the best of both worlds: long-term conviction and machine-perfect execution.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {[
                            { title: 'Stress-Free Wealth Building', desc: 'DCA removes the stress of trying to correctly time market entries. By automating your buys, you build your position regardless of where the price is today.' },
                            { title: 'Lower Average Entry Price', desc: 'Consistent recurring buys result in a better cost basis over time, as the bot automatically accumulates more asset units when prices are at their lowest levels.' },
                            { title: 'Millisecond Execution Logic', desc: 'Our bots execute orders exactly on schedule with zero lag. This precision ensures that your investment strategy is handled with total professional accuracy.' },
                            { title: 'Multi-Asset Accumulation', desc: 'Simultaneously run your DCA strategy across Bitcoin, Ethereum, and your other target assets, maintaining a balanced and growing portfolio at all times.' },
                            { title: 'Zero Market-Timing Error', desc: 'Human emotion and hesitation often lead to missed opportunities. Our DCA bots follow your plan exactly, ensuring you never miss a scheduled entry due to fear or greed.' },
                            { title: 'Independent Portfolio Control', desc: 'A DCA bot provides a "private investment assistant." You define the budget, the frequency, and the target weights while maintaining full control of your capital.' },
                            { title: 'Production-Ready Reliability', desc: 'Our bot engineers have built systems for professional investment desks. We ensure your automation is secure, reliable, and built to handle long-term market volatility.' }
                        ].map((item, i) => (
                            <div key={i} className="service-card reveal-up">
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px' }}>{item.title}</h3>
                                <p style={{ color: 'var(--silver)' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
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

            {/* Contact Form */}
            <section id="contact-us" style={{ padding: '80px 0' }}>
                <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 className="section-title">Build Your <span className="accent-text">Accumulation Engine</span></h2>
                        <p className="section-desc">Reach out to our investment automation experts today.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}
