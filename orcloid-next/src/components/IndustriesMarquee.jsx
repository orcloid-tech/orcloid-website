export default function IndustriesMarquee() {
    const industries = [
        { name: 'Healthcare', icon: <path d="M22 12h-4l-3 9L9 3l-3 9H2" /> },
        { name: 'Travel & Tourism', icon: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></> },
        { name: 'Banking & Finance', icon: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M2 10h20" /><path d="M6 16h4" /></> },
        { name: 'Retail', icon: <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0" /> },
        { name: 'Supply Chain', icon: <><rect x="1" y="6" width="22" height="12" rx="2" /><path d="M1 10h22" /><path d="M6 14h2M12 14h6" /></> },
        { name: 'Entertainment', icon: <><polygon points="23 7 16 12 23 17 23 7" /><rect x="1" y="5" width="15" height="14" rx="2" /></> },
        { name: 'Digital Identity', icon: <><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" /><circle cx="12" cy="7" r="4" /></> },
        { name: 'Sports', icon: <><circle cx="12" cy="12" r="10" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><line x1="9" y1="9" x2="9.01" y2="9" /><line x1="15" y1="9" x2="15.01" y2="9" /></> },
        { name: 'Gaming', icon: <><rect x="2" y="6" width="20" height="12" rx="4" /><circle cx="8" cy="12" r="1.5" fill="currentColor" /><circle cx="16" cy="12" r="1.5" fill="currentColor" /><path d="M10 15h4" /></> },
        { name: 'Insurance', icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /> },
    ];

    const renderSlide = (key) => (
        <div className="marquee-slide" key={key} aria-hidden={key === 'dup'}>
            {industries.map((item, i) => (
                <div className="marquee-item" key={`${key}-${i}`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{item.icon}</svg>
                    <span>{item.name}</span>
                </div>
            ))}
        </div>
    );

    return (
        <section id="industries" className="industries-section">
            <div className="container">
                <div className="section-header reveal-up">
                    {/* <span className="section-tag">Industries</span> */}
                    <h2 className="section-title">Key Industries <span className="accent-text">We Serve</span></h2>
                    <p className="section-desc">Trusted by enterprises all over the world</p>
                </div>
            </div>
            <div className="marquee-wrapper reveal-up">
                <div className="marquee-fade marquee-fade-left"></div>
                <div className="marquee-fade marquee-fade-right"></div>
                <div className="marquee-track" id="marquee-track">
                    {renderSlide('orig')}
                    {renderSlide('dup')}
                </div>
            </div>
        </section>
    );
}
