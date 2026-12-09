import { HeartPulse, Plane, Landmark, ShoppingBag, Truck, Clapperboard, Fingerprint, Trophy, Gamepad2, ShieldCheck, ArrowUpRight } from 'lucide-react';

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

export default function Industries() {
    return (
        <section id="industries" className="o-section o-industries" data-scene="industries">
            <div className="o-wrap">
                <div className="o-head o-head--row">
                    <div>
                        <span className="o-label" data-reveal>04 — Industries</span>
                        <h2 className="o-h2" data-split>Key industries <em className="o-em">we serve</em></h2>
                    </div>
                    <p className="o-muted" data-reveal>
                        Specialised AI solutions across sectors where reliability, compliance and scale matter.
                    </p>
                </div>

                <ul className="o-ind-grid" data-reveal-group>
                    {INDUSTRIES.map(({ name, Icon }, i) => (
                        <li className="o-ind" key={name} data-reveal data-tilt>
                            <span className="o-ind-top">
                                <span>{String(i + 1).padStart(2, '0')}</span>
                                <ArrowUpRight size={18} strokeWidth={1.8} aria-hidden="true" />
                            </span>
                            <Icon className="o-ind-icon" size={34} strokeWidth={1.4} aria-hidden="true" />
                            <span className="o-ind-name">{name}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
