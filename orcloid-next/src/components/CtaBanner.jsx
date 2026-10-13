import Link from 'next/link';

export default function CtaBanner() {
    return (
        <section id="cta-banner" className="cta-section">
            <div className="cta-content reveal-up">
                <h2>Ready to Strengthen Your Business with Advanced AI Solutions?</h2>
                <p>Partner with ORCLOID to design and deploy intelligent systems that improve operational performance and support strategic growth. We convert advanced AI capabilities into practical, high-performance solutions aligned with your enterprise objectives.</p>
                <Link href="/contact-us" className="btn-primary btn-large" id="cta-main">
                    <span>Begin Your AI Journey</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </Link>
            </div>
        </section>
    );
}
