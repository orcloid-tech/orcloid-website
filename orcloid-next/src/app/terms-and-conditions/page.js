import ParticleCanvas from '@/components/ParticleCanvas';
import MouseGlow from '@/components/MouseGlow';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ScrollReveal from '@/components/ScrollReveal';

export const metadata = {
    title: 'Terms & Conditions - Service Usage Policy',
    description: 'Read ORCLOID’s terms and conditions covering software usage, licensing, refunds, liability, and user responsibilities before using our services.',
    alternates: {
        canonical: '/terms-and-conditions',
    },
};

export default function TermsAndConditions() {
    return (
        <>
            <MouseGlow />
            <ParticleCanvas />
            <ScrollReveal />
            <Navbar />

            <main className="legal-page">
                <div className="legal-container reveal-up">
                    <h1 className="legal-title"><span className="accent-text">ORCLOID – Terms & Conditions</span></h1>

                    <div className="legal-content">
                        <p>
                            These Terms & Conditions explain how ORCLOID software products and services may be used. When you purchase, download, install, or use any product from ORCLOID, you are entering into a legal agreement with us. Please read this page carefully before proceeding.
                        </p>
                        <p>
                            If you do not agree with these terms, you should not use our website, software, or services.
                        </p>

                        <h2>ORCLOID Products</h2>
                        <p>
                            ORCLOID software may include source code, templates, files, designs, documentation, and related digital materials. Together, these are referred to as the “Software Product.”
                        </p>
                        <p>
                            By accessing or using any Software Product, you agree to follow these terms as well as any additional guidelines published on our website. ORCLOID may update these terms from time to time, and continued use of the software means you accept the latest version.
                        </p>

                        <h2>Ownership & Rights</h2>
                        <p>
                            All ORCLOID products remain the property of ORCLOID at all times.
                        </p>
                        <ul>
                            <li>You are granted permission to use the software, not ownership of it</li>
                            <li>All design elements, code, files, and documentation are protected by intellectual property laws</li>
                            <li>Copyright notices and branding must remain intact</li>
                            <li>You may not claim exclusive ownership, even if the software has been modified.</li>
                        </ul>

                        <h2>License Scope</h2>
                        <p>
                            Each purchase allows you to use the software on one website or domain only.
                        </p>
                        <p>You may:</p>
                        <ul>
                            <li>Install the software on a single server or domain</li>
                            <li>Keep backup copies for safety</li>
                        </ul>
                        <p>You may not:</p>
                        <ul>
                            <li>Use one license on multiple projects</li>
                            <li>Remove ORCLOID credits or copyright notices</li>
                            <li>Share, resell, or distribute the software</li>
                        </ul>
                        <p>
                            If these rules are violated, ORCLOID may suspend or cancel the license without refund.
                        </p>

                        <h2>Restrictions on Use</h2>
                        <p>You are not allowed to:</p>
                        <ul>
                            <li>Sell, rent, or sublicense the software</li>
                            <li>Attempt to bypass licensing or security systems</li>
                            <li>Reverse engineer or modify protected components</li>
                            <li>Use the software for illegal or harmful activities</li>
                        </ul>
                        <p>
                            Any misuse may lead to immediate termination of access.
                        </p>

                        <h2>Support & Assistance</h2>
                        <p>
                            ORCLOID may offer support services such as installation help, updates, or technical guidance.
                        </p>
                        <ul>
                            <li>Support is provided as a service, not a guarantee</li>
                            <li>Any files or code shared during support remain part of the original software</li>
                            <li>Technical details you share may be used internally to improve our services</li>
                            <li>Personal identity information is never used for unrelated purposes.</li>
                        </ul>

                        <h2>Refund Policy</h2>
                        <p>
                            Before purchasing, we strongly advise reviewing the demo, documentation, and system requirements.
                        </p>
                        <p>Because ORCLOID software is delivered digitally:</p>
                        <ul>
                            <li>All purchases are final</li>
                            <li>Refunds are not available after delivery</li>
                            <li>Installation fees and service charges are non-refundable</li>
                            <li>Refunds will not be issued due to misunderstanding features or compatibility issues.</li>
                        </ul>

                        <h2>Delivery & Installation</h2>
                        <ul>
                            <li>Software delivery usually happens within 15 - 90 business days depending on requirements.</li>
                            <li>Installation services, if selected, may take up to 2 business days</li>
                            <li>Delays may occur if server details are incomplete or incompatible</li>
                            <li>ORCLOID is not responsible for hosting or server-related issues.</li>
                        </ul>

                        <h2>Security Responsibility</h2>
                        <p>
                            Once the software is delivered and source files are shared, control of the system rests with you.
                        </p>
                        <p>ORCLOID cannot be held responsible for:</p>
                        <ul>
                            <li>Website hacks or malware after handover</li>
                            <li>Third-party plugin or API vulnerabilities</li>
                            <li>Data loss caused by server misconfiguration</li>
                            <li>Ongoing maintenance and security updates are the user’s responsibility.</li>
                        </ul>

                        <h2>Warranty Disclaimer</h2>
                        <p>
                            ORCLOID software is provided “as is.”
                        </p>
                        <p>We do not promise that:</p>
                        <ul>
                            <li>The software will work with every third-party tool</li>
                            <li>All features will function without interruption</li>
                            <li>Errors or compatibility issues will never occur</li>
                            <li>You use the software at your own discretion and risk.</li>
                        </ul>

                        <h2>Browser Compatibility</h2>
                        <p>
                            Our products are designed to work with modern browsers such as Chrome, Firefox, Safari, and Edge. While we aim for consistency, some features may behave differently depending on browser updates or standards.
                        </p>

                        <h3>Limitation of Liability</h3>
                        <p>
                            ORCLOID is not responsible for indirect losses such as:
                        </p>
                        <ul>
                            <li>Revenue loss</li>
                            <li>Business interruption</li>
                            <li>Data or information loss</li>
                        </ul>
                        <p>
                            If any liability arises, it will not exceed the amount paid for the product.
                        </p>

                        <h3>Termination</h3>
                        <p>
                            ORCLOID may end this agreement if these terms are violated.
                        </p>
                        <p>In such cases:</p>
                        <ul>
                            <li>All usage rights stop immediately</li>
                            <li>All software copies must be removed</li>
                            <li>No refunds will be issued</li>
                        </ul>

                        <h3>Governing Law & Agreement Scope</h3>
                        <p>
                            These Terms represent the full agreement between you and ORCLOID. Any discussions or agreements outside this document are not legally binding.
                        </p>
                        <p>
                            The agreement will be governed by applicable laws.
                        </p>
                    </div>
                </div>
            </main>

            <Footer />
        </>
    );
}
