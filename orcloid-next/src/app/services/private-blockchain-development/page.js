import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'Private Blockchain Development Company | Enterprise Solutions | ORCLOID',
    description: 'ORCLOID provides specialized private blockchain development services to help enterprises build secure, permissioned networks for controlled data sharing and optimized internal operations.',
    keywords: 'private blockchain development, private blockchain development company, enterprise blockchain solutions, permissioned blockchain',
    alternates: {
        canonical: '/services/private-blockchain-development',
    },
};

export default function PrivateBlockchainDevelopment() {
    const blockchainServices = [
        {
            title: 'Enterprise Private Network Setup',
            desc: 'We design and deploy permissioned blockchain networks tailored for corporate environments. This allows organizations to manage data securely within a private ecosystem reachable only by authorized participants. Our setup includes network architecture, node configuration, and permission management for total control.'
        },
        {
            title: 'Consortium Blockchain Development',
            desc: 'For businesses working with partners, we build consortium blockchains where multiple organizations share a private ledger. This model enables secure B2B collaboration, transparent supply chain tracking, and automated settlement between trusted entities while maintaining shared governance.'
        },
        {
            title: 'Permissioned Smart Contract Development',
            desc: 'We develop custom smart contracts designed specifically for private environments. These contracts automate business logic with built-in access controls, ensuring that only verified users can execute sensitive operations or access specific datasets on the ledger.'
        },
        {
            title: 'Enterprise Identity Management',
            desc: 'Security starts with identity. We implement decentralized identity (DID) solutions within private blockchains to manage user roles, verify credentials, and ensure that every action on the network is attributed to a verified entity without compromising personal data.'
        },
        {
            title: 'Supply Chain & Logistics Solutions',
            desc: 'Our private blockchain solutions provide end-to-end visibility for supply chains. Businesses can track goods, verify authenticity, and manage documentation on an immutable ledger that is shared only with logistics partners and stakeholders.'
        },
        {
            title: 'Internal Audit & Compliance Systems',
            desc: 'We build audit-ready blockchain systems that record every internal transaction and data change. This provides a clear, tamper-proof trail for regulators and internal auditors, simplifying compliance with industry standards and legal requirements.'
        },
        {
            title: 'Private Asset Tokenization',
            desc: 'Convert physical or digital enterprise assets into private tokens. This allows for easier fractional ownership, internal transfer of resources, and precise tracking of company assets within a controlled and secure blockchain environment.'
        },
        {
            title: 'Secured Data Sharing Architecture',
            desc: 'We create architectures that allow departments to share sensitive data without the risk of leaks. The blockchain acts as a secure synchronization layer, ensuring that all authorized parties see the same version of the truth at all times.'
        },
        {
            title: 'Interoperability with Legacy Systems',
            desc: 'Our private blockchain solutions are designed to connect with your existing ERP, CRM, and database systems. We use secure APIs and middleware to ensure smooth data flow between your current infrastructure and the new blockchain layer.'
        },
        {
            title: 'High-Performance Consensus Engines',
            desc: 'Private networks require speed. We implement efficient consensus mechanisms like Raft, IBFT 2.0, or Clique that deliver high transaction throughput and near-instant finality, making the blockchain as fast as traditional databases.'
        },
        {
            title: 'Disaster Recovery & Backup Solutions',
            desc: 'We ensure your private network is resilient. Our solutions include automated backup protocols, multi-region node deployment, and state-sync mechanisms to ensure zero data loss and constant availability for your business operations.'
        }
    ];

    const adminFeatures = [
        'Centralized network dashboard', 'User permission & role management', 'Node health monitoring', 'Transaction auditing tools', 'Custom governance controls', 'Identity verification management', 'Real-time performance metrics', 'Security alert system', 'Smart contract deployment console', 'Data privacy settings', 'Network upgrade management', 'Detailed activity logs', 'Fiat/Asset bridge controls', 'Automated backup management'
    ];

    const validatorFeatures = [
        'Secure node onboarding', 'Consensus participation tools', 'Block validation dashboard', 'Resource usage tracking', 'Peer connectivity monitoring', 'Automated state synchronization', 'Cryptographic key management', 'Validator performance reports', 'Low-latency sync engine', 'Priority transaction handling', 'Internal storage management', 'Encrypted P2P communication', 'Snapshot management', 'Fault tolerance alerts'
    ];

    const securityFeatures = [
        'Role-based access control (RBAC)', 'End-to-end data encryption', 'Private transaction support', 'Multi-signature authorization', 'IP whitelisting & DDoS protection', 'Zero-knowledge proof (ZKP) options', 'Hardware security module (HSM) support', 'Regular security audits', 'Tamper-proof log storage', 'Automated threat detection', 'Encrypted database storage', 'Secure key rotation protocols', 'CSRF and XSS protection', 'Blockchain-level data isolation'
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Private Blockchain Development</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        Top <span className="accent-text">Private Blockchain</span> Development Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Empower your enterprise with a secure, permissioned blockchain network designed for total privacy and high efficiency. Our professional private blockchain development services help you control data access, automate complex B2B workflows, and build an immutable foundation for your business future.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Get Enterprise Proposal
                        </Link>
                    </div>
                    
                    <div className="hero-stats reveal-up" style={{ justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap', display: 'flex', gap: '40px' }}>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>60+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>AI & Blockchain Specialists</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>110+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Enterprise Projects Delivered</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>15+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Custom Private Networks</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>6+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Years of Protocol Expertise</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* High End Development */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Enterprise Expertise</span>
                        <h2 className="section-title">High End <span className="accent-text">Private Blockchain Development</span> by ORCLOID Expert</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Ready to take your business data security to the next level? Our private blockchain development services help enterprises build permissioned networks where privacy and performance are the priorities. Whether you need a consortium network for industry partners or a private ledger for internal resource tracking, our team specialized in Hyperledger, Corda, and Quorum helps you go live with a production-ready network within 6-8 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '20px auto 0' }}>
                            ORCLOID develops private blockchain solutions with modular architectures, custom consensus protocols, and integrated identity management. We ensure that your network is not only secure but also highly scalable and compatible with your existing enterprise systems like ERP and CRM. Our solutions focus on reducing operational costs, eliminating manual data reconciliation, and providing a single, immutable source of truth for your business.
                        </p>
                    </div>
                    <div className="reveal-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginTop: '40px' }}>
                        {['Permissioned data isolation', 'High-performance consensus', 'Legacy system integration', 'Global regulatory compliance'].map((item, i) => (
                            <div key={i} style={{ padding: '12px 24px', background: 'var(--teal-dim)', color: 'var(--teal)', borderRadius: '50px', border: '1px solid var(--glass-border)', fontSize: '0.95rem', fontWeight: '500' }}>
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Included Services Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Core Offerings</span>
                        <h2 className="section-title">Fully Packed <span className="accent-text">Private Blockchain</span> Development Services</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Every organization has unique privacy requirements. Some need strict data isolation, while others require collaborative consortium environments. We provide a full spectrum of private blockchain services to ensure your network perfectly aligns with your business model and operational needs.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {blockchainServices.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px', color: 'var(--white)' }}>{svc.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6' }}>{svc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Key Features */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Network Capabilities</span>
                        <h2 className="section-title">Private Blockchain Solutions – <span className="accent-text">Key Features</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            A successful enterprise network needs powerful administration, reliable validation, and ironclad security. Our private blockchain development solutions include every feature necessary to manage nodes, verify transactions, and protect your most sensitive business data.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--teal-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Admin Features</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {adminFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)', transitionDelay: '100ms' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--blue-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Validator Features</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {validatorFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--blue)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12"/></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)', transitionDelay: '200ms' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'rgba(234, 179, 8, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Security Features</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {securityFeatures.map((feat, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#eab308" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginTop: '4px', flexShrink: 0 }}><polyline points="20 6 9 17 4 12"/></svg>
                                        {feat}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Infrastructure Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Core Infrastructure</span>
                        <h2 className="section-title">Powerful <span className="accent-text">Private Blockchain</span> Infrastructure</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We build end-to-end private blockchain infrastructure for enterprises planning to automate their internal or consortium-based operations. Beyond just developing tokens, we build the robust engine required to run a complete enterprise blockchain ecosystem.
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Node Operations & Governance Frameworks</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>We develop and manage the node infrastructure that forms the backbone of your private network, with clear rules for network participation.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Development of validator and observer node clients</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Custom on-chain governance and voting mechanisms</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Automated node scaling and load balancing</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Multi-cloud node deployment (AWS, Azure, GCP)</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Real-time state synchronization tools</span></li>
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Identity & Permissioning Gateways</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>Our permissioning solutions ensure that your private blockchain remains exclusive and secure.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>LDAP and Active Directory (AD) integration</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Dynamic role-based access level controls</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Decentralized Identity (DID) implementation</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Certificate authority (CA) management</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Secure onboarding and offboarding protocols</span></li>
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Private Smart Contract Engineering</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>We write the logic that automates your unique business processes while keeping the data private.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Development of private-state smart contracts</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Audit-ready business logic automation</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Zero-knowledge proof (ZKP) logic integration</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Automated compliance and policy enforcement</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Cross-contract secured data calls</span></li>
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Enterprise Connectivity Tools</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>We bridge the gap between your blockchain and your existing enterprise IT landscape.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--blue)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Secure API gateways for internal apps</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>ERP and CRM synchronization modules</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Secure messaging and notification layers</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Real-time database mirroring & analytics bridges</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Event-driven workflow triggers</span></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Benefits */}
            <section className="process-section" style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Value Proposition</span>
                        <h2 className="section-title">Benefits of Our <span className="accent-text">Private Blockchain</span> Development Services</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Enterprises adopting private blockchain often seek better data integrity, automated trust, and improved operational speed. Our development services deliver these benefits while ensuring your network is ready for the demands of the modern corporate world.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {[
                            { title: 'Total Data Privacy', desc: 'In a private blockchain, your data stays within your control. You decide who can see what, ensuring that sensitive business information, financial records, and intellectual property never leak to the public while remaining transparent to authorized stakeholders.' },
                            { title: 'Faster Transaction Processing', desc: 'By using private consensus mechanisms and a limited number of trusted nodes, our private blockchain networks achieve millisecond-level transaction speeds and high throughput, outperforming traditional public networks and even many centralized databases.' },
                            { title: 'Reduced Operational Costs', desc: 'Automating reconciliation and audits through an immutable shared ledger significantly reduces administrative overhead. You eliminate the need for third-party verifiers, reducing both costs and the potential for human error in your business processes.' },
                            { title: 'Simplified Compliance', desc: 'With a built-in immutable audit trail, complying with industry regulations becomes effortless. Every action on the blockchain is recorded with a timestamp and identity, providing regulators with a clear and reliable history of all transactions.' },
                            { title: 'Strong Security Control', desc: 'Our private blockchains are permissioned, meaning every participant is verified. This reduces the attack surface and allows for granular security policies that protect user data, prevent internal fraud, and ensure the integrity of the ledger.' },
                            { title: 'Seamless Legacy Integration', desc: 'We don\'t believe in starting from zero. Our private blockchain solutions are designed to work with your current IT stack, allowing you to gradually transition to a decentralized model without disrupting your ongoing daily operations.' },
                            { title: 'High-Performance Infrastructure', desc: 'Our networks are built for enterprise-grade demands. From horizontally scalable node architectures to high-availability backups, we ensure your blockchain operates 24/7 with the stability required for mission-critical apps.' }
                        ].map((item, i) => (
                            <div key={i} className="service-card reveal-up">
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px' }}>{item.title}</h3>
                                <p style={{ color: 'var(--silver)' }}>{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* White Label */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Quick Deployment</span>
                        <h2 className="section-title">White Label <span className="accent-text">Private Blockchain Software</span> for Rapid Launch</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Building an enterprise blockchain from the ground up can involve long development cycles and significant investment. Our white label private blockchain software provides a field-tested, ready-to-deploy solution for businesses that want to modernize their infrastructure faster.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            At ORCLOID, we offer a modular private blockchain platform that includes the core components needed to run a secure network. The software features built-in node management, smart contract templates, and an admin dashboard, allowing you to set up your permissioned network in record time.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '30px' }}>
                            Our white label solution is fully customizable to match your corporate branding, specific governance rules, and unique data requirements. This approach allows you to focus on your business goals while we handle the complex blockchain engineering. If you are looking for a reliable and faster way to adopt blockchain for your organization, our team can deliver a custom white label setup that fits your needs perfectly.
                        </p>
                        <Link href="#contact-us" className="btn-primary">
                            Request a Private Demo
                        </Link>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Our Workflow</span>
                        <h2 className="section-title">How We Develop Your <span className="accent-text">Private Blockchain?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Modernizing an enterprise with blockchain requires careful planning and a disciplined approach. At ORCLOID, we follow a structured process to turn your business requirements into a robust, high-performance private blockchain network.
                        </p>
                    </div>
                    
                    <div style={{ padding: '40px 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
                        {[
                            { title: 'Business Discovery & Use Case Analysis', desc: 'We start by understanding your organizational challenges. We help you identify where a private blockchain can deliver the most value, whether in data security, process automation, or partner collaboration.' },
                            { title: 'Framework & Protocol Selection', desc: 'Based on your needs for privacy, throughput, and scalability, we select the most appropriate protocol—be it Hyperledger Fabric for high modularity, Corda for complex B2B logic, or Quorum for financial privacy.' },
                            { title: 'Network Architecture Design', desc: 'Our architects design the network layout, including node distribution, permission levels, and data synchronization flows, ensuring the system is resilient and capable of handling your expected transaction volume.' },
                            { title: 'UI/UX & Admin Dashboard Design', desc: 'We design intuitive interfaces for your network administrators and end-users, focusing on clear data visualization, simple node management, and efficient transaction monitoring.' },
                            { title: 'Core Protocol & Smart Contract Development', desc: 'Our engineers build the core network layers and write secure, efficient smart contracts that automate your specific business logic while maintaining the highest privacy standards.' },
                            { title: 'Integration with Enterprise IT', desc: 'We connect the new blockchain layer with your existing systems (ERPs, CRMs, etc.) using secure middleware and APIs, ensuring a single integrated workflow for your business.' },
                            { title: 'Rigorous Security & Stress Testing', desc: 'Before going live, we perform extensive penetration audits and performance stress tests to ensure your network is secure against threats and stable under heavy load.' },
                            { title: 'Launch & Continued Governance Support', desc: 'After a successful pilot, we deploy the production network. We continue to provide technical support and help you refine your network governance as your ecosystem grows.' }
                        ].map((step, i) => (
                            <div key={i} className="reveal-up" style={{ position: 'relative', paddingLeft: '40px' }}>
                                <div style={{ position: 'absolute', left: 0, top: 0, width: '24px', height: '24px', borderRadius: '50%', background: 'var(--teal)', color: 'var(--bg-deep)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', fontSize: '12px' }}>{i + 1}</div>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '10px', color: 'var(--white)' }}>{step.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem' }}>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Mobile & Revenue (Adapted for Industrial Efficiency) */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '60px' }}>
                    <div className="reveal-up">
                        <span className="section-tag">Enterprise Apps</span>
                        <h2 className="section-title">Private Blockchain <span className="accent-text">App Development</span> for Mobility</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '15px' }}>
                            Mobility is key for modern business. Whether it’s field technicians tracking assets or executives approving transactions on the go, having a mobile touchpoint for your private blockchain increases adoption and speed.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '15px' }}>
                            Our private blockchain app development services help enterprises create secure, role-based mobile applications that connect directly to the ledger. These apps allow authorized users to verify data, execute smart contracts, and monitor network health from anywhere, with full security.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            At ORCLOID, we focus on creating low-latency, secure apps for iOS and Android. Our applications feature biometric login, encrypted data transfers, and intuitive dashboards designed specifically for your corporate workflows. The goal is to provide a seamless mobile bridge to your immutable blockchain data, empowering your team wherever they are.
                        </p>
                        <Link href="#contact-us" className="btn-secondary">
                            Consult App Experts
                        </Link>
                    </div>

                    <div className="reveal-up" style={{ background: 'rgba(255, 255, 255,0.02)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                        <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '20px' }}>Efficiency Models of a <span className="accent-text">Private Blockchain Network</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Private blockchains don\'t just generate revenue—they create massive value through cost reduction and operational excellence. By implementing the right efficiency models, organizations can achieve a high ROI on their blockchain investment.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '15px' }}>
                            {['Reduced Reconciliation Costs', 'Lower Audit Expenses', 'Automated Settlement Speed', 'Minimized Fraud Risks', 'Enhanced Data Integrity', 'Optimized Supply Chain Logistics', 'Instant B2B Trust Building', 'Lower Third-Party Fees', 'Improved Resource Tracking', 'Paperless Documentation'].map((item, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--silver)', fontSize: '0.95rem' }}>
                                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--teal)' }}></div>
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* AI Integration */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Next-Gen Tech</span>
                        <h2 className="section-title"><span className="accent-text">AI Powered Private Blockchain</span> Development</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Combining Artificial Intelligence with Private Blockchain creates a unique synergy: AI provides the "brain" for smarter operations, while Blockchain provides the "memory" of trusted, immutable data. Our AI-powered private blockchain services help businesses automate complex decision-making with high confidence and record every outcome on a secure ledger.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            At ORCLOID, we integrate AI models directly with your private ledger to monitor network patterns, optimize consensus, and automate smart contract execution based on intelligent data analysis. We use machine learning (ML) to detect anomalies in transaction patterns and large language models (LLMs) to help users interact with blockchain data through simple natural language.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '30px' }}>
                            This intelligent approach helps businesses move beyond simple record-keeping to proactive, automated operations. If you want to build a private blockchain platform that is not just secure but also smart, our AI-powered solutions deliver the technology needed for modern, data-driven enterprises.
                        </p>
                        <Link href="#contact-us" className="btn-primary">
                            Get Intelligent Solution
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Client Feedback</span>
                        <h2 className="section-title">Trusted results, <span className="accent-text">Enterprise Satisfaction</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '50px' }}>
                        {[
                            { name: 'Dr. Michael Chen, Chief Architect', text: 'ORCLOID helped us design a private consortium network for our healthcare logistics venture. Their technical depth in Hyperledger Fabric was impressive. They managed to integrate our complex compliance rules into smart contracts, reducing our audit time by over 70%. The team was professional, responsive, and truly understood the unique privacy requirements of medical data.' },
                            { name: 'Sarah Jensen, Logistics Director', text: 'We integrated ORCLOID\'s private blockchain solution into our global supply chain, and the clarity it brought was immediate. We can now track shipments and verify documentation with partners in real-time without exposing sensitive pricing data to the public. Their integration with our existing ERP was seamless and we saw an ROI within the first 6 months.' },
                            { name: 'David Schmidt, Fintech Consultant', text: 'Building a private settlement layer for our banking consortium was a high-stakes project. ORCLOID delivered a secure Quorum-based network that handled our transaction volume flawlessly. Their focus on multi-signature security and private transaction support gave our stakeholders the confidence they needed to go live.' },
                            { name: 'Elena Rossi, Operations Manager', text: 'The white label private blockchain from ORCLOID allowed us to launch our internal resource tracking system months ahead of schedule. The admin dashboard is intuitive, and our team adapted to the new system quickly. Their continued support has been vital as we scale the network across more departments.' }
                        ].map((item, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <div style={{ display: 'flex', gap: '5px', color: '#eab308', marginBottom: '15px' }}>
                                    {[1,2,3,4,5].map(star => <svg key={star} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>)}
                                </div>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', fontStyle: 'italic', marginBottom: '20px', lineHeight: '1.7' }}>"{item.text}"</p>
                                <h4 style={{ color: 'var(--white)', fontSize: '1rem' }}>{item.name}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Our Stack</span>
                        <h2 className="section-title">Technology Stack for <span className="accent-text">Private Blockchain</span> Development</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We use industrial-grade technologies and highly secure frameworks to build high-performance private blockchain platforms for modern organizations.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {[
                            { title: 'Core Protocols', items: ['Hyperledger Fabric', 'Corda', 'Quorum (Enterprise Ethereum)', 'Polygon Edge', 'Substrate', 'Hyperledger Besu'] },
                            { title: 'Consensus Algorithms', items: ['Raft', 'IBFT 2.0', 'Clique (PoA)', 'QBFT', 'PoET (Sawtooth)'] },
                            { title: 'Smart Contract Languages', items: ['Golang', 'Java', 'Solidity (EVM)', 'Kotlin'] },
                            { title: 'Backend Development', items: ['Node.js', 'Python', 'Java', 'Go (Golang)', 'TypeScript'] },
                            { title: 'Data Privacy & Security', items: ['Zero-Knowledge Proofs (ZKP)', 'Secure Enclaves (TEE)', 'Private State Management', 'HSM Integration', 'mTLS'] },
                            { title: 'Identity Management', items: ['Hyperledger Indy', 'OAuth 2.0 / SAML', 'Keycloak', 'Active Directory (AD)', 'W3C DIDs'] },
                            { title: 'Infrastructure & DevOps', items: ['Docker', 'Kubernetes', 'AWS Managed Blockchain', 'Azure Blockchain', 'Terraform', 'Vault'] },
                            { title: 'Enterprise Integration', items: ['RESTful APIs', 'gRPC', 'Custom Middleware', 'Kafka / RabbitMQ', 'Webhooks'] },
                            { title: 'Storage & Databases', items: ['CouchDB', 'LevelDB', 'PostgreSQL', 'IPFS (Private)'] }
                        ].map((category, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '24px', background: 'rgba(0, 0, 0, 0.4)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: 'var(--teal)' }}>{category.title}</h3>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {category.items.map((tech, j) => (
                                        <span key={j} style={{ padding: '6px 12px', background: 'rgba(255, 255, 255,0.05)', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--silver)' }}>{tech}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Hire Developers */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '800px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Dedicated Expertise</span>
                        <h2 className="section-title">Hire Dedicated <span className="accent-text">Private Blockchain Developers</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Modernizing an organization with blockchain requires experts who understand not just the code, but the complex workflows of an enterprise. At ORCLOID, you can hire dedicated private blockchain developers ready to build, customize, or maintain your permissioned network.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Our developers have deep experience with Hyperledger, Corda, and other enterprise frameworks. Whether you need a single engineer to shore up your internal team or a full squad to handle your network from scratch, we offer flexible hiring options that align with your project timelines and budget.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '30px' }}>
                            You can hire our experts on a full-time, part-time, or milestone basis. We ensure clear communication, daily progress updates, and a commitment to delivering production-ready, secure, and compliant blockchain code for your organization. By hiring from ORCLOID, you focus on your business strategy while we handle the deep protocol technicalities.
                        </p>
                        <Link href="#contact-us" className="btn-primary">
                            Hire Experts Now
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '900px' }}>
                    <div className="section-header reveal-up">
                        <h2 className="section-title">Why Businesses Choose ORCLOID for <span className="accent-text">Private Blockchain Development?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Choosing the right partner for your private blockchain project is critical for long-term success. At ORCLOID, we work closely with your stakeholders to understand your specific organizational goals and data privacy needs. Based on this, we build private blockchain solutions that include high-performance protocols, secure permissioning, and robust admin management systems. With over 6+ years of experience and 110+ successful enterprise projects, we have the proven expertise to deliver solutions that support your growth and keep your data secure.
                        </p>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '50px' }}>
                        <h2 className="section-title">Frequently Asked <span className="accent-text">Questions</span></h2>
                    </div>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        {[
                            { q: '1. What is private blockchain development?', a: 'Private blockchain development is the process of building a permissioned distributed ledger reachable only by authorized participants. Unlike public blockchains (like Bitcoin), private blockchains are controlled by a single organization or an association (consortium). They are designed for enterprise use cases where data privacy, high performance, and strict control over network participation are the primary requirements.' },
                            { q: '2. How is a private blockchain different from a traditional database?', a: 'While a database is usually centralized and controlled by one entity, a private blockchain is decentralized among authorized nodes. It provides immutability (data cannot be changed once written), transparency among trusted partners, and automated trust through smart contracts. This makes it superior for multi-party workflows where a shared, tamper-proof record is needed without relying on a single central authority.' },
                            { q: '3. Which private blockchain framework is best for my business?', a: 'The choice depends on your use case. Hyperledger Fabric is excellent for general enterprise needs due to its modularity. R3 Corda is the preferred choice for finance and banking because of its focus on direct B2B transactions. Quorum is ideal if you want Enterprise Ethereum with enhanced privacy features. We help you choose the right framework during our initial discovery phase.' },
                            { q: '4. How long does it take to deploy a private blockchain network?', a: 'A standard Proof of Concept (PoC) can be deployed in 4–6 weeks. A full production-ready private network with custom smart contracts and integration with legacy systems typically takes 3–5 months, depending on the complexity of the business logic and the number of participating nodes.' },
                            { q: '5. Is private blockchain truly secure?', a: 'Yes, because it is permissioned, the attack surface is much smaller than public networks. However, security in private blockchain depends on proper configuration of node permissions, encrypted communication between nodes, and secure smart contract engineering. We conduct rigorous security audits and pen-testing on every network we deploy to ensure enterprise-grade protection.' }
                        ].map((faq, i) => (
                            <div key={i} className="reveal-up" style={{ background: 'rgba(255, 255, 255,0.02)', padding: '24px', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.15rem', color: 'var(--white)', marginBottom: '12px' }}>{faq.q}</h3>
                                {faq.a.split('\n').map((paragraph, idx) => (
                                    <p key={idx} style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6', marginBottom: idx < faq.a.split('\n').length - 1 ? '10px' : '0' }}>
                                        {paragraph}
                                    </p>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Us Form */}
            <section id="contact-us" style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 className="section-title">Let's <span className="accent-text">Innovate</span></h2>
                        <p className="section-desc">Reach out to our enterprise experts to discuss your private blockchain project.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}

