import { MODELS } from '../AIModels';

function Card({ m }) {
    return (
        <div className="o-model">
            {m.logo ? (
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    {m.logo.map((d, i) => <path key={i} d={d} />)}
                </svg>
            ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">{m.icon}</svg>
            )}
            <div>
                <strong>{m.name}</strong>
                <span>{m.provider}</span>
            </div>
        </div>
    );
}

function Row({ items, reverse }) {
    return (
        <div className={`o-models-row${reverse ? ' is-reverse' : ''}`}>
            <div className="o-models-track">
                {[0, 1].map((k) => (
                    <div className="o-models-set" key={k} aria-hidden={k === 1}>
                        {items.map((m) => <Card key={m.name} m={m} />)}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function Models() {
    const half = Math.ceil(MODELS.length / 2);
    return (
        <section id="ai-models" className="o-section o-models" data-scene="models">
            <div className="o-wrap">
                <div className="o-head o-head--row">
                    <div>
                        <span className="o-label" data-reveal>07 — Models</span>
                        <h2 className="o-h2" data-split>Leading AI <em className="o-em">intelligence</em></h2>
                    </div>
                    <p className="o-muted" data-reveal>
                        We work across the major foundation models and pick, fine-tune or combine them for the job —
                        rather than forcing one model onto every problem.
                    </p>
                </div>
            </div>
            <div className="o-models-rows" role="list" aria-label="AI models we work with">
                <Row items={MODELS.slice(0, half)} />
                <Row items={MODELS.slice(half)} reverse />
            </div>
        </section>
    );
}
