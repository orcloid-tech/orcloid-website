// Pinned manifesto: the three words arrive, then the view dives through the "o" of Transform
// into the particle tunnel behind the page (driven in HomeMotion).
export default function Zoom() {
    return (
        <section id="approach" className="o-zoom" data-scene="zoom" data-zoom>
            <div className="o-zoom-pin">
                <span className="o-label o-zoom-label" data-zoom-label>Our approach</span>
                <div className="o-zoom-words" data-zoom-words>
                    <span className="o-zoom-w"><span>Innovate.</span></span>
                    <span className="o-zoom-w"><span>Automate.</span></span>
                    <span className="o-zoom-w"><span>Transf<b data-zoom-origin>o</b>rm.</span></span>
                </div>
                <p className="o-zoom-sub" data-zoom-sub>
                    Three verbs every Orcloid project is held to — from the first workshop to production.
                </p>
            </div>
        </section>
    );
}
