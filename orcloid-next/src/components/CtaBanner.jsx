export default function CtaBanner() {
    return (
        <section id="cta-banner" className="cta-section">
            <div className="cta-content reveal-up">
                <h2>Curious how blockchain can boost your business?</h2>
                <p>Let&apos;s talk. Leave us a message — we&apos;re here to help turn your vision into reality, reduce costs, and create new opportunities.</p>
                <a href="#footer" className="btn-primary btn-large" id="cta-main">
                    <span>Start Business Now</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M5 12h14M12 5l7 7-7 7" />
                    </svg>
                </a>
            </div>
        </section>
    );
}
