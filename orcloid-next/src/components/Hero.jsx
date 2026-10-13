import Image from 'next/image';
import TypedHeadline from './TypedHeadline';

// defined outside the component so the array keeps a stable identity
const HEADLINE_LINES = [
    { text: 'AI Development Company Delivering', className: '' },
    { text: 'Intelligent Business Solutions', className: 'hero-new-accent' },
];

export default function Hero() {
    return (
        <section id="hero" className="hero-new">
            <div className="hero-new-bg" aria-hidden="true">
                <Image
                    src="/img/hero-hands.png"
                    alt=""
                    className="hero-new-img hero-image-light"
                    fill
                    sizes="100vw"
                    priority
                />
                <Image
                    src="/img/hero-hands-dark.png"
                    alt=""
                    className="hero-new-img hero-image-dark"
                    fill
                    sizes="100vw"
                    priority
                />
            </div>

            <h1 className="hero-new-title">
                {/* Full headline for screen readers and search engines; the visible text is typed */}
                <span className="sr-only">AI Development Company Delivering Intelligent Business Solutions</span>
                <TypedHeadline lines={HEADLINE_LINES} startDelay={400} center />
            </h1>

            {/* space reserved for the hands image */}
            <div className="hero-new-gap" aria-hidden="true"></div>

            <div className="hero-new-content">
                <a href="#stats" className="hero-discover" id="hero-discover">
                    <span>Discover</span>
                    <svg className="hero-discover-arrow" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 5v14M5 12l7 7 7-7" />
                    </svg>
                </a>
                <p className="hero-new-text">
                    ORCLOID is a trusted AI development company delivering AI solutions for fintech and enterprises to streamline workflows and boost efficiency.
                </p>
            </div>
        </section>
    );
}
