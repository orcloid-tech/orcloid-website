import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import HeroOrbit from './HeroOrbit';

const INDUSTRIES = ['Fintech', 'Enterprise', 'Web3', 'Healthcare', 'Retail'];

export default function Hero() {
    return (
        <section id="hero" className="o-hero" data-scene="hero">
            <div className="o-hero-bg" aria-hidden="true">
                <div className="o-hero-grid"></div>
                <div className="o-aurora">
                    <span></span><span></span><span></span>
                </div>
            </div>

            <div className="o-wrap o-hero-inner">
                <div className="o-hero-copy" data-hero-copy>
                    <p className="o-hero-eyebrow" data-hero-in>
                        <span className="o-pulse" aria-hidden="true"></span>
                        AI &nbsp;·&nbsp; Blockchain &nbsp;·&nbsp; Enterprise software
                    </p>

                    <h1 className="o-hero-title" data-hero-title>
                        <span className="o-line"><span>AI Development</span></span>
                        <span className="o-line"><span>Company Delivering</span></span>
                        <span className="o-line"><span><em className="o-em">Intelligent</em> Business</span></span>
                        <span className="o-line"><span>Solutions</span></span>
                    </h1>

                    <p className="o-hero-lead" data-hero-in>
                        ORCLOID is a trusted AI development company delivering AI solutions for fintech and
                        enterprises to streamline workflows and boost efficiency.
                    </p>

                    <div className="o-hero-actions" data-hero-in>
                        <Link href="/contact-us" className="o-btn" data-magnetic>
                            Start a project
                            <span className="o-btn-icon" aria-hidden="true">
                                <ArrowUpRight strokeWidth={2.2} />
                                <ArrowUpRight strokeWidth={2.2} />
                            </span>
                        </Link>
                        <a href="#services" className="o-link">
                            Explore services <ArrowUpRight size={16} strokeWidth={2} />
                        </a>
                    </div>
                </div>

                <HeroOrbit />
            </div>

            <div className="o-wrap o-hero-foot" data-hero-in>
                <a href="#stats" className="o-scroll-cue" aria-label="Scroll to content">
                    <span className="o-scroll-track"><i></i></span>
                    Scroll
                </a>
                <ul className="o-hero-industries" aria-label="Industries we work with">
                    {INDUSTRIES.map((i) => <li key={i}>{i}</li>)}
                </ul>
            </div>
        </section>
    );
}
