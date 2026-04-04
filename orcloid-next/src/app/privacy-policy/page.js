import ParticleCanvas from '@/components/ParticleCanvas';
import MouseGlow from '@/components/MouseGlow';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata = {
    title: 'Privacy Policy – Data Protection & Security Practices',
    description: 'Learn how ORCLOID collects, uses, and protects your personal data. Our privacy policy explains security measures, data usage, and compliance standards.',
    alternates: {
        canonical: '/privacy-policy',
    },
};

export default function PrivacyPolicy() {
    return (
        <>
            <MouseGlow />
            <ParticleCanvas />
            <ScrollReveal />
            <Navbar />

            <main className="legal-page">
                <div className="legal-container reveal-up">
                    <h1 className="legal-title"><span className="accent-text">ORCLOID – Privacy Policy</span></h1>

                    <div className="legal-content">
                        <p>
                            ORCLOID is committed to protecting the privacy and trust of everyone who visits or interacts with our website. This Privacy Policy explains how we collect, use, store, and safeguard information obtained through our digital platforms. We handle all data responsibly and use it only for legitimate business and operational purposes.
                        </p>
                        <p>
                            By accessing https://orcloid.com/, you agree to the terms outlined in this Privacy Policy.
                        </p>

                        <h2>Information Collected Automatically</h2>
                        <p>
                            When you visit our website, certain technical data is collected automatically to ensure smooth operation and security. This information does not personally identify you but helps us understand system performance and user interaction.
                        </p>
                        <p>This may include:</p>
                        <ul>
                            <li>IP address</li>
                            <li>Browser type and version</li>
                            <li>Device type and operating system</li>
                            <li>Website usage patterns and access times</li>
                            <li>Referring and exit pages</li>
                            <li>General geographic location</li>
                        </ul>
                        <p>
                            This data is used for internal analytics, website optimization, and security monitoring.
                        </p>

                        <h2>Types of Data We Gather</h2>

                        <h3>Usage Information</h3>
                        <p>
                            We record technical logs that capture how users interact with our website, including pages visited, time spent, and system activity. This information helps us improve functionality and detect irregular behavior.
                        </p>

                        <h3>Device Information</h3>
                        <p>
                            Details about the device used to access our website, such as hardware model, network provider, and software configuration, may be collected to improve compatibility and performance.
                        </p>

                        <h3>Location Information</h3>
                        <p>
                            Approximate location data may be derived from your IP address. You can restrict location sharing through your device settings, although some website features may be affected.
                        </p>

                        <h2>How ORCLOID Uses Your Information?</h2>
                        <p>
                            We process information only when it is necessary to support our services and operations.
                        </p>
                        <p>Your data may be used to:</p>
                        <ul>
                            <li>Deliver requested services and respond to inquiries</li>
                            <li>Communicate service-related updates and policy changes</li>
                            <li>Maintain website security and prevent misuse</li>
                            <li>Manage business operations and service requests</li>
                            <li>Comply with legal obligations and regulatory requirements</li>
                        </ul>
                        <p>
                            We do not use personal information for purposes beyond those stated without obtaining consent.
                        </p>

                        <h2>Information Protection & Security Measures</h2>
                        <p>
                            ORCLOID takes strong measures to protect customer data and maintain confidentiality. We implement multiple security standards to reduce risks and prevent unauthorized access, including:
                        </p>

                        <h3>Encryption</h3>
                        <p>Personal information is encrypted to ensure it remains unreadable to unauthorized parties.</p>

                        <h3>Firewalls</h3>
                        <p>We use advanced software and hardware firewalls to protect our internal network from external threats.</p>

                        <h3>Data Backup</h3>
                        <p>Customer data is backed up regularly to minimize the impact of potential data loss or security incidents.</p>

                        <h3>Regulatory Compliance</h3>
                        <p>ORCLOID follows applicable data protection and security regulations, including GDPR, HIPAA, and PCI-DSS, where required.</p>

                        <h3>Access Control</h3>
                        <p>Strict access controls are applied to ensure only authorized personnel can access sensitive information, based on role and responsibility.</p>

                        <h3>Risk Assessment</h3>
                        <p>We continuously assess potential threats to customer data and apply preventive measures to reduce identified risks.</p>

                        <h3>Regular Security Audits</h3>
                        <p>Routine testing and evaluations are conducted to identify vulnerabilities and strengthen our security framework.</p>

                        <h3>Employee Training</h3>
                        <p>Our employees receive regular training on data protection practices to minimize accidental breaches and ensure compliance.</p>

                        <h2>Data Retention Policy</h2>
                        <p>
                            We retain personal information only for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required by law.
                        </p>
                        <ul>
                            <li>Personal data is not retained for more than two (2) years unless legally required</li>
                            <li>When data is no longer needed, it is securely deleted or anonymized</li>
                            <li>If deletion is not immediately possible due to backup storage, the data is isolated and protected until removal is feasible</li>
                        </ul>

                        <h2>Policy Updates</h2>
                        <p>
                            ORCLOID may update this Privacy Policy periodically to reflect changes in legal requirements, technology, or business practices. Any updates will be posted on this page.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}
