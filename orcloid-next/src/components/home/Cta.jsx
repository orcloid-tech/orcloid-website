import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function Cta() {
    return (
        <section id="cta-banner" className="o-cta-section" data-scene="cta">
            <div className="o-wrap">
                <div className="o-cta" data-cta>
                    <div className="o-cta-bg" aria-hidden="true">
                        <span></span><span></span>
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/brand/orcloid-symbol.png" alt="" width="1000" height="1005" data-parallax="-0.25" />
                    </div>
                    <div className="o-cta-content">
                        <span className="o-label" data-reveal>Let&rsquo;s talk</span>
                        <h2 data-split>Ready to strengthen your business with advanced AI solutions?</h2>
                        <p data-reveal>
                            Partner with ORCLOID to design and deploy intelligent systems that improve operational
                            performance and support strategic growth — advanced AI turned into practical,
                            high-performance software.
                        </p>
                        <div className="o-cta-actions" data-reveal>
                            <Link href="/contact-us" className="o-btn o-btn--light" data-magnetic>
                                Begin your AI journey
                                <span className="o-btn-icon" aria-hidden="true">
                                    <ArrowUpRight strokeWidth={2.2} />
                                    <ArrowUpRight strokeWidth={2.2} />
                                </span>
                            </Link>
                            <a href="mailto:hello@orcloid.com" className="o-cta-mail">hello@orcloid.com</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
