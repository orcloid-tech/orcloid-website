const WORDS = ['Innovate', 'Automate', 'Transform', 'AI Agents', 'Blockchain', 'Intelligent Systems'];

function Row() {
    return (
        <div className="o-ticker-set">
            {WORDS.map((w, i) => (
                <span className="o-ticker-item" key={w}>
                    <span className={i % 2 ? 'o-ticker-outline' : ''}>{w}</span>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/brand/orcloid-symbol.png" alt="" width="1000" height="1005" />
                </span>
            ))}
        </div>
    );
}

// speed and direction follow the visitor's scroll (see HomeMotion)
export default function Ticker() {
    return (
        <div className="o-ticker" aria-hidden="true">
            <div className="o-ticker-track" data-ticker>
                <Row /><Row /><Row />
            </div>
        </div>
    );
}
