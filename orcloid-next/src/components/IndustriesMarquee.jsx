export default function IndustriesMarquee() {
    const industries = [
        { name: 'Healthcare', icon: <><path d="M12 6v12M6 12h12" strokeWidth="2" strokeLinecap="round" /><circle cx="12" cy="12" r="10" strokeOpacity="0.2" strokeDasharray="3 3" /><path d="M12 9v6M9 12h6" strokeOpacity="0.4" /></> },
        { name: 'Travel & Tourism', icon: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 010 20 15 15 0 010-20z" strokeOpacity="0.4" /><path d="M14 6l-7 7 4 4 7-7" strokeOpacity="0.2" /></> },
        { name: 'Banking & Finance', icon: <><path d="M3 21h18M3 10h18M5 21V10m7 11V10m7 11V10M2 10l10-7 10 7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /><circle cx="12" cy="15.5" r="1.5" fill="currentColor" fillOpacity="0.1" /></> },

        { name: 'Retail', icon: <><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 01-8 0" /><path d="M12 16v-4" strokeDasharray="2 2" /></> },
        { name: 'Supply Chain', icon: <><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z" /><path d="M3.27 6.96L12 12.01l8.73-5.05" /><path d="M12 22.08V12" /></> },
        { name: 'Entertainment', icon: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 12h20" /><path d="M7 15h0M12 15h0M17 15h0" strokeWidth="2.5" /><path d="M22 17v2M2 17v2" /></> },
        { name: 'Digital Identity', icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><circle cx="12" cy="11" r="3" /><path d="M7 18c0-2 2-3 5-3s5 1 5 3" /></> },
        { name: 'Sports', icon: <><circle cx="12" cy="12" r="10" /><path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /><path d="M2 12h20" /></> },
        { name: 'Gaming', icon: <><path d="M6 12h4M8 10v4" /><path d="M15 13h0M18 11h0" strokeWidth="3" /><rect x="2" y="6" width="20" height="12" rx="2" /><path d="M6 18l-2 3M18 18l2 3" /></> },
        { name: 'Insurance', icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></> },
    ];

    const renderEmpty = () => null; // Cleanup unused helper

    return (
        <section id="industries" className="industries-section">
            <div className="container">
                <div className="section-header reveal-up">
                    <h2 className="section-title">Key Industries <span className="accent-text">We Serve</span></h2>
                    <p className="section-desc">Delivering specialized AI solutions across diverse global sectors</p>
                </div>
                
                <div className="industries-grid reveal-up">
                    {industries.map((item, i) => (
                        <div className="industry-card" key={i}>
                            <div className="industry-icon-wrapper">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{item.icon}</svg>
                            </div>
                            <span>{item.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
