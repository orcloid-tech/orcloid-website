const STATS = [
    { value: 60, label: 'AI specialists on the team' },
    { value: 110, label: 'Projects successfully delivered' },
    { value: 10, label: 'Custom AI applications in production' },
    { value: 6, label: 'Years of industry experience' },
];

export default function Stats() {
    return (
        <section id="stats" className="o-stats">
            <div className="o-wrap">
                <div className="o-stats-grid" data-reveal-group>
                    {STATS.map((s, i) => (
                        <div className="o-stat" key={s.label} data-reveal>
                            <span className="o-stat-index">{String(i + 1).padStart(2, '0')}</span>
                            <div className="o-stat-num">
                                <span data-count={s.value}>{s.value}</span><sup>+</sup>
                            </div>
                            <p className="o-stat-label">{s.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
