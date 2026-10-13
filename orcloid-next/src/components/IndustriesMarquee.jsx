import {
    HeartPulse,
    Plane,
    Landmark,
    ShoppingBag,
    Truck,
    Clapperboard,
    Fingerprint,
    Trophy,
    Gamepad2,
    ShieldCheck,
    ArrowUpRight,
} from 'lucide-react';

const INDUSTRIES = [
    { name: 'Healthcare', Icon: HeartPulse },
    { name: 'Travel & Tourism', Icon: Plane },
    { name: 'Banking & Finance', Icon: Landmark },
    { name: 'Retail', Icon: ShoppingBag },
    { name: 'Supply Chain', Icon: Truck },
    { name: 'Entertainment', Icon: Clapperboard },
    { name: 'Digital Identity', Icon: Fingerprint },
    { name: 'Sports', Icon: Trophy },
    { name: 'Gaming', Icon: Gamepad2 },
    { name: 'Insurance', Icon: ShieldCheck },
];

export default function IndustriesMarquee() {
    return (
        <section id="industries" className="industries-section">
            <div className="container">
                <div className="section-header reveal-up">
                    <h2 className="section-title">Key Industries <span className="accent-text">We Serve</span></h2>
                    <p className="section-desc">Delivering specialized AI solutions across diverse global sectors</p>
                </div>

                <div className="ind-grid reveal-up">
                    {INDUSTRIES.map(({ name, Icon }, i) => (
                        <div className="ind-card" key={name}>
                            <div className="ind-top">
                                <span className="ind-num">{String(i + 1).padStart(2, '0')}</span>
                                <ArrowUpRight className="ind-arrow" size={20} strokeWidth={1.8} aria-hidden="true" />
                            </div>
                            <Icon className="ind-icon" size={42} strokeWidth={1.4} aria-hidden="true" />
                            <span className="ind-name">{name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
