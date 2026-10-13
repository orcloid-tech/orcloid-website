import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';

export const metadata = {
    title: 'Public Blockchain Development Company | Open Protocol Solutions | ORCLOID',
    description: 'ORCLOID provides specialized public blockchain development services to help businesses launch open, decentralized networks with transparent ledgers and global accessibility.',
    keywords: 'public blockchain development, public blockchain development company, decentralized networks, permissionless blockchain',
    alternates: {
        canonical: '/services/public-blockchain-development',
    },
};

export default function PublicBlockchainDevelopment() {
    const blockchainServices = [
        {
            title: 'Permissionless Network Development',
            desc: 'We design and build open, public blockchain networks where anyone can participate, validate transactions, and contribute to the decentralized ecosystem. Our networks focus on censorship resistance, high transparency, and a truly distributed data architecture for global scale.'
        },
        {
            title: 'Custom Protocol Architecture',
            desc: 'Every public network needs a unique foundation. We develop custom blockchain protocols from the ground up, including the underlying networking layers, P2P communication protocols, and state management systems designed for high availability across thousands of nodes.'
        },
        {
            title: 'Public Smart Contract Engineering',
            desc: 'We develop secure, high-performance smart contracts for public environments. Our contracts are audited for maximum security, ensuring that decentralized logic runs exactly as intended on a transparent ledger accessible to users worldwide.'
        },
        {
            title: 'Token Economics & Incentive Design',
            desc: 'A successful public blockchain relies on the right incentives. We design robust tokenomics models, including supply mechanics, staking rewards, and fee structures that encourage healthy network participation and long-term ecosystem growth.'
        },
        {
            title: 'Decentralized Exchange (DEX) Integration',
            desc: 'We build public blockchain networks with native support for decentralized trading. Our solutions enable seamless asset swaps and liquidity provision directly on the protocol layer, supporting a vibrant on-chain economy from day one.'
        },
        {
            title: 'Cross-Chain Interoperability Solutions',
            desc: 'Public blockchains shouldn\'t be silos. We implement cross-chain bridges and communication protocols like IBC or LayerZero, allowing your public network to interact, share data, and transfer assets with other major ecosystems like Ethereum and Solana.'
        },
        {
            title: 'Governance & DAO Infrastructure',
            desc: 'We empower your community with decentralized governance tools. Our solutions include on-chain voting systems, proposal management dashboards, and DAO architectures that allow stakeholders to transparently guide the future of the public network.'
        },
        {
            title: 'Public Ledger Explorer Development',
            desc: 'Transparency requires visibility. We develop custom block explorers that allow users to search transactions, monitor address activity, and verify smart contract data on your public network with a user-friendly and responsive interface.'
        },
        {
            title: 'DApp Ecosystem Launchpad',
            desc: 'Build a home for builders. we create the essential developer tools, SDKs, and documentation required to attract third-party developers to build decentralized applications (DApps) on your public blockchain network.'
        },
        {
            title: 'Security Auditing & Protocol Hardening',
            desc: 'Public networks are open to everyone, including attackers. We perform deep security audits of your protocol and smart contracts, implementing advanced cryptographic protections to ensure the network remains resilient against common blockchain threats.'
        },
        {
            title: 'Protocol Maintenance & Hardfork Management',
            desc: 'Decentralized networks evolve. We provide ongoing support for protocol upgrades, hardfork coordination, and network maintenance, ensuring your public blockchain stays up-to-date with the latest technological advancements.'
        }
    ];

    const adminFeatures = [
        'Network health monitoring dashboard', 'Protocol upgrade governance console', 'Token supply & minting controls', 'Incentive parameter management', 'Security incident alert system', 'Node participation statistics', 'Gas fee & congestion monitoring', 'Developer portal management', 'Ecosystem fund tracking', 'Validator performance logs', 'Network configuration tools', 'Compliance & AML integration tools', 'Cross-chain bridge management', 'Public documentation console'
    ];

    const nodeFeatures = [
        'Open-source node client software', 'P2P peer discovery engine', 'Automated block synchronization', 'Consensus participation tools', 'Transaction pool management', 'Cryptographic signing modules', 'State trie optimization', 'Light client support', 'Resource-efficient sync modes', 'Validator staking interface', 'Performance monitoring metrics', 'Encrypted networking layer', 'Snapshot & DB management', 'Fault-tolerant sync logic'
    ];

    const securityFeatures = [
        'Advanced cryptographic hashing', 'Double-spend protection logic', '51% attack resistance features', 'Secure multi-sig wallet support', 'Anti-DDoS networking layer', 'Public key infrastructure (PKI)', 'Elliptic Curve Cryptography (ECC)', 'Regular protocol-level audits', 'Real-time threat monitoring', 'Formal verification of contracts', 'Decentralized identity (DID) options', 'Zero-knowledge proof (ZKP) integrations', 'IPFS/Filecoin data redundancy', 'Community-driven security bug bounties'
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Public Blockchain Development</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        Top <span className="accent-text">Public Blockchain</span> Development Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        Launch a truly decentralized and transparent public blockchain network for the global community. Our professional public blockchain development services help you build open protocols with robust consensus, scalable architectures, and secure smart contract environments designed for real-world adoption.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Consult Protocol Experts
                        </Link>
                    </div>
                    
                    <div className="hero-stats reveal-up" style={{ justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap', display: 'flex', gap: '40px' }}>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>60+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>AI & Protocol Specialists</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>110+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Total Projects Successfully Delivered</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>10+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Custom Public Protocols</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>6+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Years of Blockchain Innovation</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* High End Development */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Public Protocol Mastery</span>
                        <h2 className="section-title">High End <span className="accent-text">Public Blockchain Development</span> by ORCLOID Expert</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Are you planning to launch a decentralized ecosystem for the world? Our public blockchain development services help businesses and communities build transparent, permissionless networks where anyone can trade, build, and interact. Whether you want to launch a new Layer 1 protocol or a specialized public sidechain, our team specializes in building secure, high-throughput networks and going live within 12–16 weeks.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '20px auto 0' }}>
                            ORCLOID develops public blockchain platforms with open architectures, decentralized consensus mechanisms (PoS, PoW, DPoS), and robust developer SDKs. We ensure that your network is truly transparent, immutable, and scalable to support millions of users. Our approach focuses on building strong economic incentives, ensuring protocol-level security, and providing the tools needed for a thriving developer ecosystem.
                        </p>
                    </div>
                    <div className="reveal-up" style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', justifyContent: 'center', marginTop: '40px' }}>
                        {['Censorship-resistant architecture', 'Decentralized consensus design', 'Global community accessibility', 'Open-source protocol standards'].map((item, i) => (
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
                        <span className="section-tag">Decentralized Services</span>
                        <h2 className="section-title">Fully Packed <span className="accent-text">Public Blockchain</span> Development Solutions</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Every public network has a different mission—some focus on payment speed, others on smart contract complexity or data storage. We provide a wide range of public blockchain services to help you build the exact type of decentralized ecosystem you envision for the global market.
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
                        <span className="section-tag">Protocol Capabilities</span>
                        <h2 className="section-title">Public Blockchain Solutions – <span className="accent-text">Key Features</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            A successful public blockchain platform needs the right balance of protocol governance, efficient client software, and advanced security. Our public blockchain development solutions include the essential features required to manage a global network, support decentralized users, and protect the protocol from potential threats.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ background: 'rgba(0, 0, 0, 0.5)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                            <div style={{ width: '60px', height: '60px', borderRadius: '16px', background: 'var(--teal-dim)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}>
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                            </div>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Governance Features</h3>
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
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Node Software Features</h3>
                            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                {nodeFeatures.map((feat, i) => (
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
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '20px' }}>Protocol Security Features</h3>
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
                        <span className="section-tag">Protocol Engine</span>
                        <h2 className="section-title">Powerful <span className="accent-text">Public Blockchain</span> Infrastructure</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We develop full public blockchain infrastructure for communities and businesses planning to launch their own decentralized world. Beyond just the protocol, we build the essential developer tools and ecosystem components required to operate a complete blockchain world.
                        </p>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', marginTop: '60px' }}>
                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Custom Consensus & Settlement Layers</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>We develop and integrate secure consensus engines that allow thousands of nodes to agree on the network state without central control.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Design of PoS, DPoS, and hybrid consensus models</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Development of millisecond-finality settlement engines</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Integration of slashing and validator reward logic</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Automated block production and broadcasting systems</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Scalable state sharding and parallel processing</span></li>
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Developer SDKs & Tooling Infrastructure</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>Our infrastructure solutions help third-party developers build on your network with ease.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Custom SDKs for JavaScript, Rust, and Go</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>JSON-RPC and GraphQL API interfaces</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Developer sandboxes and testnet environments</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Integrated documentation and tutorial portals</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Command-line tools (CLI) for network interaction</span></li>
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Ecosystem Assets & Token Standards</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>We provide the standards and assets needed to launch a complete on-chain economy.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--teal)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Implementation of native token standards (like ERC-20, ERC-721)</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Development of multi-currency treasury systems</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Smart contract templates for common DApp use cases</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Integration of decentralized naming services (DNS)</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Token supply management and burning mechanisms</span></li>
                            </ul>
                        </div>

                        <div className="reveal-up" style={{ padding: '30px', background: 'rgba(255, 255, 255,0.02)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '15px', color: 'var(--white)' }}>Network Connectivity & Bridge Infrastructure</h3>
                            <p style={{ color: 'var(--silver)', marginBottom: '15px' }}>Our bridge solutions help your public network communicate with the rest of the Web3 world.</p>
                            <ul style={{ listStyle: 'square', paddingLeft: '20px', color: 'var(--blue)', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '10px' }}>
                                <li><span style={{ color: 'var(--silver)' }}>Secure vault-based cross-chain bridges</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Relayer node ecosystems for message passing</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Oracle integration for real-world data feeds</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Multi-chain identity synchronization</span></li>
                                <li><span style={{ color: 'var(--silver)' }}>Asset wrapping and unwrapping services</span></li>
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
                        <h2 className="section-title">Benefits of Our <span className="accent-text">Public Blockchain</span> Development Services</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Launching a public blockchain offers unprecedented reach, trustless security, and global accessibility. Our development services help you build networks that maximize these benefits while ensuring long-term technical stability.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {[
                            { title: 'Global Transparency', desc: 'Every transaction on your public blockchain is visible and verifiable by anyone in the world. This radical transparency builds absolute trust between participants, eliminates the need for intermediaries, and ensures that the network is truly governed by its code.' },
                            { title: 'High Performance & Scalability', desc: 'Our public protocols are designed using modern consensus and state management techniques, allowing for fast transaction throughput and low latency. This ensures that your network can handle global adoption without compromising on speed or cost.' },
                            { title: 'Censorship Resistance', desc: 'By distributing control across thousands of independent nodes worldwide, your public blockchain remains resistant to any single point of failure or centralized control, ensuring that transactions and data remain truly permissionless forever.' },
                            { title: 'Ecosystem Growth & Adoption', desc: 'A well-designed public network with great developer tools naturally attracts builders. Our services help you create the right environment for startups and developers to build DApps, driving network value and user activity autonomously.' },
                            { title: 'Immutable Security Standards', desc: 'Public blockchains leverage the power of distributed cryptography and community validation. Our systems are built to be extremely resistant to attacks, providing a secure foundation for digital assets, identities, and smart contracts.' },
                            { title: 'Open-Source Innovation', desc: 'Building in the public domain allows the global developer community to contribute, audit, and improve the protocol. This open-source approach fast-tracks innovation and ensures that your network stays at the cutting edge of technology.' },
                            { title: 'Self-Sustaining Economy', desc: 'Through carefully designed tokenomics and incentive models, your public blockchain can become a self-funding ecosystem. This ensures that the network has the resources needed for maintenance, upgrades, and further development over time.' }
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
                        <span className="section-tag">Rapid Launch</span>
                        <h2 className="section-title">White Label <span className="accent-text">Public Blockchain Solution</span> for Quick Launch</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Many communities and businesses want to launch a decentralized network but building a protocol from the ground up can take years of research. Our white label public blockchain solution offers a field-tested shortcut for a faster entry into the Web3 market.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            At ORCLOID, we provide a modular public blockchain protocol that includes all core components: a secure consensus hub, a transparent ledger engine, and a ready-to-use block explorer. This allows you to launch your own decentralized ecosystem in a fraction of the usual time.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '30px' }}>
                            Our white label public blockchain remains fully customizable—you can define your own consensus type, token supply rules, and governance structure. This approach helps you maintain full control over the network's mission while leveraging our world-class protocol engineering. If you're looking for a reliable way to build a public blockchain platform and want to start growing your community quickly, our team can help you set up with the right technology and support.
                        </p>
                        <Link href="#contact-us" className="btn-primary">
                            Request a Protocol Demo
                        </Link>
                    </div>
                </div>
            </section>

            {/* Process */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Our Process</span>
                        <h2 className="section-title">How We Develop Your <span className="accent-text">Public Blockchain Platform?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Launching a public protocol requires rigorous planning, scientific research, and deep technical engineering. At ORCLOID, we follow a clear and disciplined process to turn your decentralized vision into a working, global public blockchain network.
                        </p>
                    </div>
                    
                    <div style={{ padding: '40px 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px' }}>
                        {[
                            { title: 'Requirement & Mission Discovery', desc: 'Every public network starts with a clear goal. We discuss your vision for the decentralized economy, identify the target users, and define the core values that will drive the protocol design.' },
                            { title: 'Consensus & Economic Modeling', desc: 'We design the heartbeat of your network. Our experts create the consensus mechanism and tokenomics model that ensure the network remains secure, fair, and economically sustainable for all participants.' },
                            { title: 'Core Protocol Engineering', desc: 'Our developers build the base protocol layers, including the P2P networking, state management, and virtual machine integration required for a high-performance open network.' },
                            { title: 'Explorer & Developer Tooling Design', desc: 'Transparency is vital. We build the user-facing tools like block explorers and developer SDKs that allow the world to interact with and build upon your public blockchain.' },
                            { title: 'Smart Contract Framework Development', desc: 'We implement the smart contract environment, ensuring compatibility with popular languages and providing secure templates that make DApp development easy for your ecosystem partners.' },
                            { title: 'Scientific & Technical Auditing', desc: 'Before a public launch, we conduct extreme testing. This includes protocol-level security audits, performance stress tests on global node simulations, and formal verification of core contracts.' },
                            { title: 'Mainnet Launch & Node Onboarding', desc: 'After a successful testnet phase, we launch the mainnet. Our team assists with initial validator onboarding, genesis block configuration, and final network synchronization to go live globally.' },
                            { title: 'Ecosystem Scaling & Support', desc: 'A public blockchain is always growing. We provide ongoing technical maintenance, protocol upgrades (via governance), and support for developer onboarding to help your ecosystem thrive.' }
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

            {/* Mobile DApps & Community */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '60px' }}>
                    <div className="reveal-up">
                        <span className="section-tag">DApp Mobility</span>
                        <h2 className="section-title">Public Blockchain <span className="accent-text">DApp Development</span> for Mobile Users</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '15px' }}>
                            Mobile access is critical for the mass adoption of any public blockchain. Most Web3 users today prefer interacting with decentralized ecosystems via their smartphones for payments, trading, and community participation.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '15px' }}>
                            Our public blockchain DApp development services help you create mobile-first decentralized applications that connect seamlessly with your protocol. These apps allow users worldwide to manage their wallets, participate in governance, and interact with smart contracts on both Android and iOS devices.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            At ORCLOID, we develop high-performance DApps with a focus on usability and security. We build intuitive interfaces that hide the complexity of blockchain technology, making it easy for mainstream users to join your decentralized world. Our goal is to provide a smooth mobile bridge that brings the power of your public blockchain to the palm of every user’s hand.
                        </p>
                        <Link href="#contact-us" className="btn-secondary">
                            Consult DApp Experts
                        </Link>
                    </div>

                    <div className="reveal-up" style={{ background: 'rgba(255, 255, 255,0.02)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                        <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '20px' }}>Governance Models of a <span className="accent-text">Public Blockchain Platform</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Successful public blockchains thrive on fair and efficient governance. By implementing the right decentralized models, you can empower your community and ensure the long-term health of the protocol.
                        </p>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '15px' }}>
                            {['On-Chain Voting', 'Validator Staking', 'Protocol Improvement Proposals (PIPs)', 'Treasury Grant Management', 'DAO Structuring', 'Validator Election Cycles', 'Soft & Hard Fork Coordination', 'Community Incentives', 'Delegated Decision Rights', 'Open Governance Forums'].map((item, i) => (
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
                        <span className="section-tag">AI Integration</span>
                        <h2 className="section-title"><span className="accent-text">AI Powered Public Blockchain</span> Development</h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Artificial intelligence is increasingly becoming a strategic layer in decentralized networks. Many communities are now looking for AI-powered public blockchains that can automate complex protocol tasks, monitor network health autonomously, and provide intelligent tools for builders.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            At ORCLOID, we develop public blockchains that integrate AI technologies such as decentralized model training, ML-based congestion management, and automated smart contract verification. We help you build "intelligent protocols" that can adapt to network demand and secure the ecosystem with more precision than traditional rule-based systems.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '30px' }}>
                            Our AI-integrated public blockchain solutions can also feature autonomous agents that participate in governance, provide real-time market insights shared across the on-chain network, and support automated trading infrastructure. If you are planning to launch a public blockchain with next-generation intelligent capabilities, our AI public blockchain development team can deliver the solution.
                        </p>
                        <Link href="#contact-us" className="btn-primary">
                            Empower Protocol with AI
                        </Link>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Community Feedback</span>
                        <h2 className="section-title">Global Impact, <span className="accent-text">Trusted by Innovators</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '50px' }}>
                        {[
                            { name: 'Marcus K., Web3 Founder', text: 'Building our own public Layer 1 with ORCLOID was a game-changing decision. They didn’t just write code; they helped us design a fair consensus model and a supply mechanic that kept our community engaged. The mainnet launch was flawless, and the explorer they built for us is now the most used tool in our ecosystem. Their understanding of open-source protocols is top-tier.' },
                            { name: 'Lin Zhao, Protocol Lead', text: 'ORCLOID’s team helped us integrate advanced AI-based congestion monitoring into our public network. The result was a significant reduction in gas fees during high traffic. Their technical expertise in Rust and consensus design helped us solve scaling issues that had stalled our progress for months.' },
                            { name: 'Dr. Arthur S., DeFi Researcher', text: 'We partnered with ORCLOID for our decentralized DApp launchpad. They built the developer SDKs and smart contract templates that allowed us to onboard over 50 projects in our first quarter. Their commitment to security and auditing gave our ecosystem participants the peace of mind they needed to build on our open network.' },
                            { name: 'S. Patel, DAO Lead', text: 'The DAO infrastructure ORCLOID built for our public blockchain governance is one of the most transparent in the space. They helped us implement complex voting logic and a treasury management dashboard that our community loves. Communication was clear throughout, and they truly understood our mission of decentralization.' }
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
                        <span className="section-tag">Our Technologies</span>
                        <h2 className="section-title">Technology Stack for <span className="accent-text">Public Blockchain</span> Development</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We use the most advanced and audited technologies to build secure, high-performance public blockchain protocols and decentralized ecosystems.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {[
                            { title: 'Core Protocol Frameworks', items: ['Substrate', 'Cosmos SDK', 'Polygon Edge', 'Solana Sealevel', 'Avalanche SDK', 'Exonum'] },
                            { title: 'Protocol Languages', items: ['Rust', 'Go (Golang)', 'C++', 'Java', 'TypeScript'] },
                            { title: 'Smart Contract Engines', items: ['EVM (Solidty)', 'WASM (Rust)', 'Move (Sui/Aptos)', 'Scilla', 'Clarity'] },
                            { title: 'Consensus Mechanisms', items: ['Tendermint (PoS)', 'Grandpa/Babe', 'HoneyBadger BFT', 'Lachesis', 'Solana PoH'] },
                            { title: 'Decentralized Storage', items: ['IPFS', 'Filecoin', 'Arweave', 'Sia', 'Storj'] },
                            { title: 'P2P Networking', items: ['libp2p', 'Protocol Buffers', 'gRPC', 'DevP2P'] },
                            { title: 'Web3 Connectivity', items: ['Ethers.js', 'Web3.js', 'Viem', 'Polkadot Cloud API', 'Solana Web3 SDK'] },
                            { title: 'Explorer & Indexing', items: ['The Graph', 'SubQuery', 'Blockscout', 'Custom Node-JS Explorers'] },
                            { title: 'Interoperability Tools', items: ['IBC Protocol', 'LayerZero', 'Axelar', 'Polkadot XCM', 'Chainlink CCIP'] }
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
                        <span className="section-tag">Expert Team</span>
                        <h2 className="section-title">Hire Dedicated <span className="accent-text">Public Blockchain Developers</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Building a protocol for the world requires engineers who live and breathe decentralization. At ORCLOID, you can hire dedicated public blockchain developers who understand the deep complexities of consensus, cryptography, and protocol scaling.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '15px' }}>
                            Our experts have experience building on Rust, Go, and across the most successful public ecosystems. Whether you need an architect to design your core protocol or a smart contract specialist for your public DApp launch, we offer flexible hiring options that match your decentralized project goals.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '30px' }}>
                            You can hire our public protocol developers on a full-time, part-time, or milestone basis. We ensure absolute transparency throughout the project, with regular progress updates and a commitment to delivering high-quality, open-source code that the developer community will love. By hiring from ORCLOID, you focus on growing your global community while we handle the deep protocol technicalities.
                        </p>
                        <Link href="#contact-us" className="btn-primary">
                            Hire Protocol Experts
                        </Link>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '900px' }}>
                    <div className="section-header reveal-up">
                        <h2 className="section-title">Why Communities Choose ORCLOID for <span className="accent-text">Public Blockchain Development?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            Building an open network is as much about trust as it is about technology. ORCLOID team works closely with founders and communities to understand their decentralized mission. Based on this, we develop public blockchain platforms that include transparent ledgers, fair consensus, and robust developer tools. With over 6+ years of blockchain experience and 110+ successfully delivered projects, we understand how to build protocols that last and ecosystems that grow.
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
                            { q: '1. What is public blockchain development?', a: 'Public blockchain development is the process of building a permissionless, decentralized protocol where anyone can join, validate, and build. Unlike private blockchains, public networks like Bitcoin or Ethereum are open projects where transparency and censorship resistance are the core values. It involves designing consensus, protocol-level smart contract engines, and peer-to-peer networking layers.' },
                            { q: '2. Is it better to build a new Layer 1 or build on an existing network?', a: 'Building a new Layer 1 protocol gives you the most freedom to design the consensus, tokenomics, and speed of the network, but it requires much more effort to build a community of nodes. Building on an existing network like Ethereum or Polygon is faster but you are bound by their protocol rules. We help you choose the right path based on your vision for your project\'s scale and decentralization.' },
                            { q: '3. How does a public blockchain remain secure without a central manager?', a: 'Public blockchains use decentralized consensus mechanisms (like PoW or PoS) and cryptographic hashing to keep the ledger secure. Thousands of independent nodes around the world verify each transaction. If one node tries to cheat, the rest of the network will reject its data. This "community honesty" is enforced by the mathematical rules of the protocol.' },
                            { q: '4. What are the legal considerations for a public blockchain?', a: 'Public blockchains often involve native tokens, which may be subject to regulations like securities laws in certain regions (like the SEC in the US). It is vital to design your tokenomics carefully and seek legal advice regarding your jurisdiction. We help you build a compliant technical framework while you manage the legal and regulatory side of your project.' },
                            { q: '5. How long does a public blockchain take to launch?', a: 'Because of the high security and decentralization requirements, a custom public protocol typically takes 6–12 months to move from research to mainnet launch. This includes multiple testnet phases, public audits, and community onboarding of the initial validator set.' }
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
                        <h2 className="section-title">Start the <span className="accent-text">Revolution</span></h2>
                        <p className="section-desc">Reach out to our protocol experts today and start building the future of open systems.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Footer />
        </>
    );
}

