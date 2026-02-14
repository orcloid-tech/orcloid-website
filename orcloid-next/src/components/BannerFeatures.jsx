export default function BannerFeatures() {
    const features = [
        { title: 'Robust Blockchain Ecosystems', desc: 'Building secure and scalable blockchain infrastructure for various use cases.', icon: <><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" /></> },
        { title: 'Decentralized Applications', desc: 'Designed for user-focused dApps that run on decentralized networks.', icon: <><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /><path d="M7 10l3 3 7-7" /></> },
        { title: 'Secure Smart Contracts', desc: 'Crafting smart contracts with a focus on reliability and scalability.', icon: <><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></> },
        { title: 'AI-Powered Blockchain', desc: 'Combining AI and blockchain to deliver smart, intelligent and advanced solutions.', icon: <><path d="M12 2a4 4 0 014 4v1a1 1 0 001 1h1a4 4 0 010 8h-1a1 1 0 00-1 1v1a4 4 0 01-8 0v-1a1 1 0 00-1-1H6a4 4 0 010-8h1a1 1 0 001-1V6a4 4 0 014-4z" /><circle cx="12" cy="12" r="3" /></> },
    ];

    return (
        <section id="banner-features" className="banner-features">
            <div className="container">
                <div className="feature-cards-row reveal-up">
                    {features.map((f, i) => (
                        <div className="feature-card" key={i}>
                            <div className="feature-card-icon">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">{f.icon}</svg>
                            </div>
                            <h3>{f.title}</h3>
                            <p>{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
