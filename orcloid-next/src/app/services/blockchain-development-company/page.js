import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'Blockchain Development Company | ORCLOID',
    description: 'ORCLOID is a leading full stack blockchain development services including private, public, smart contracts, dApps, and token creation for startups and enterprises.',
    keywords: 'blockchain development, blockchain development company',
    alternates: {
        canonical: '/services/blockchain-development-company',
    },
};

export default function BlockchainDevelopment() {
    const services = [
        {
            title: 'Public Blockchain Development',
            desc: 'ORCLOID develops public blockchain networks that support transparent and permissionless ecosystems. These open networks enable peer-to-peer transactions, data transparency, and secure digital interactions across blockchain platforms.'
        },
        {
            title: 'Private Blockchain Development',
            desc: 'We build permissioned private blockchain networks designed for enterprise environments. Our solutions provide controlled access, strong data security, and efficient management for internal business operations.'
        },
        {
            title: 'Blockchain Consulting Services',
            desc: 'Our blockchain consulting services help businesses evaluate blockchain opportunities and define the right development strategy. ORCLOID assists in selecting suitable platforms, frameworks, and practical blockchain use cases.'
        },
        {
            title: 'Enterprise Blockchain Development',
            desc: 'ORCLOID develops enterprise blockchain that improve business workflows through secure data sharing and process automation, supporting complex organizational infrastructures.'
        },
        {
            title: 'Customized Blockchain Development',
            desc: 'We create customized blockchain applications designed to support specific business processes. ORCLOID converts blockchain concepts into functional solutions that integrate with modern digital systems.'
        },
        {
            title: 'POC Blockchain Development',
            desc: 'Our team builds Proof of Concept (POC) blockchain models to validate project feasibility. This helps businesses test functionality, evaluate performance, and understand real-world implementation possibilities.'
        },
        {
            title: 'Blockchain Game Development',
            desc: 'ORCLOID develops blockchain-powered gaming platforms featuring NFT integration, tokenized assets, and play-to-earn mechanics, supporting secure ownership and interactive gaming ecosystems.'
        },
        {
            title: 'Blockchain dApp Development',
            desc: 'We develop decentralized applications (dApps) that run on blockchain networks with integrated smart contracts and secure backend architecture, ensuring efficient performance and smooth user interaction.'
        },
        {
            title: 'Smart Contract Development',
            desc: 'Our developers design and deploy smart contracts that automate digital agreements on blockchain networks, reducing manual processes while maintaining security and accuracy.'
        },
        {
            title: 'Layer 1 Blockchain Development',
            desc: 'ORCLOID develops Layer 1 blockchain networks with custom protocols, consensus mechanisms, and native token infrastructure to support decentralized ecosystems and blockchain-based applications.'
        },
        {
            title: 'Layer 2 Blockchain Development',
            desc: 'We build Layer 2 blockchain solutions that improve transaction speed and reduce congestion on existing blockchain networks.'
        },
        {
            title: 'Rollups as a Service',
            desc: 'ORCLOID provides Rollups solutions to improve blockchain scalability and reduce transaction costs. We integrate Optimistic Rollups and Zero-Knowledge Rollups to support high-performance blockchain infrastructure.'
        },
        {
            title: 'AI Powered Blockchain Development',
            desc: 'ORCLOID develops AI-powered blockchain systems that combine artificial intelligence with blockchain networks to support automated decision-making, intelligent data processing, and advanced decentralized applications.'
        },
        {
            title: 'ZK Proof Development',
            desc: 'We develop Zero-Knowledge (ZK) proof solutions that enable secure data verification without exposing sensitive information. ORCLOID implements ZK-SNARKs and ZK-STARKs to support privacy-focused blockchain applications.'
        },
        {
            title: 'Cross-Chain Bridge Development',
            desc: 'ORCLOID builds cross-chain bridge solutions that enable secure asset transfers and communication between different blockchain networks, supporting interoperability across multiple blockchain ecosystems.'
        }
    ];

    const coreFeatures = [
        { title: '1. Decentralization', desc: 'Blockchain operates without a central authority, distributing control across multiple nodes in the network. Each participant has access to shared data, reducing dependency on a single system. This approach improves reliability and minimizes the risk of system failures.' },
        { title: '2. Transparency', desc: 'All transactions are recorded on a shared ledger that is visible to network participants. This allows users to verify activities in real time without relying on intermediaries. Transparency helps build trust and ensures accountability within the system.' },
        { title: '3. Immutability', desc: 'Data recorded on the blockchain cannot be altered or deleted once confirmed. Each block is securely linked using cryptographic hashes, making tampering extremely difficult. This ensures long-term data integrity and reliability.' },
        { title: '4. Security', desc: 'Blockchain uses advanced cryptographic techniques to secure data and transactions. Every transaction must be validated before being added to the network. This strong security framework protects against fraud and unauthorized access.' },
        { title: '5. Smart Contracts', desc: 'Smart contracts are self-executing programs stored on the blockchain. They automatically execute actions when predefined conditions are met. This reduces the need for intermediaries and increases efficiency in processes.' },
        { title: '6. Distributed Ledger Technology (DLT)', desc: 'Blockchain uses distributed ledger technology to store data across multiple nodes. Each participant maintains a synchronized copy of the ledger. This ensures consistency, accuracy, and resilience across the network.' },
        { title: '7. Consensus Mechanisms', desc: 'Consensus mechanisms are protocols used to validate transactions across the network. Methods like Proof of Work and Proof of Stake help maintain agreement among nodes. This ensures that only valid transactions are recorded.' },
        { title: '8. Traceability', desc: 'Every transaction is recorded with a timestamp and unique identifier. This makes it easy to track the history of assets or data across the blockchain. Traceability is especially useful in supply chain and auditing systems.' },
        { title: '9. Tokenization', desc: 'Blockchain allows physical and digital assets to be converted into digital tokens. These tokens represent ownership and can be easily traded or transferred. Tokenization simplifies asset management and improves liquidity.' },
        { title: '10. High Availability', desc: 'Blockchain networks are designed to operate continuously without downtime. Data is distributed across multiple nodes, ensuring reliability. Even if some nodes fail, the network remains active and accessible.' },
        { title: '11. Interoperability', desc: 'Interoperability enables different blockchain networks to communicate with each other. This allows seamless data exchange across multiple platforms. It expands functionality and supports broader use cases.' },
        { title: '12. Scalability Solutions', desc: 'Scalability solutions help blockchains manage high volumes of transactions efficiently. Technologies like Layer 2 solutions reduce network congestion. This improves transaction speed and overall performance.' },
        { title: '13. Privacy & Permission Control', desc: 'Blockchain systems can be designed with permission-based access controls. Only authorized users can access or modify specific data. This ensures data privacy while maintaining necessary transparency.' },
        { title: '14. Faster Transactions', desc: 'Blockchain eliminates intermediaries, allowing transactions to be processed more quickly. Automated validation reduces delays compared to traditional systems. This enables faster and more efficient operations.' },
        { title: '15. Cost Efficiency', desc: 'By removing intermediaries and automating processes, blockchain reduces operational costs. Businesses can save on transaction fees and administrative expenses. This makes it a cost-effective technology solution.' }
    ];

    const digitalEraSolutions = [
        { title: 'Cryptocurrency Exchange Solutions', desc: 'Thinking of starting your own crypto exchange? We help you build a platform that actually works the way traders expect. Whether it’s spot, margin, or P2P trading, we focus on making the experience smooth, fast, and easy to manage. From real-time trading to liquidity setup and compliance, everything is built with practical use in mind.' },
        { title: 'Crypto Payment Gateway Integration', desc: 'Accepting crypto payments shouldn’t be complicated. We connect your website or app with reliable payment systems so you can start receiving digital currencies without hassle. It’s a simple way to open your business to a global audience and give users more flexibility in how they pay.' },
        { title: 'Token Creation & Management', desc: 'If you’re planning to launch your own token, we make the process straightforward. Whether it’s for utility, access, or digital assets, we help you create and manage it without confusion. You get full control, and we make sure everything runs the way it should.' },
        { title: 'Smart Contract Development & Auditing', desc: 'Smart contracts are powerful, but they need to be done right. We develop contracts that perform exactly as intended and review them carefully before they go live. The goal is simple avoid issues later by getting it right from the start.' },
        { title: 'Crypto Wallet Development', desc: 'A good wallet should feel easy, not complicated. We build crypto wallets that let users store, send, and receive assets without confusion. Whether it’s mobile, web, or desktop, we keep the experience simple while keeping security in place.' },
        { title: 'Decentralized Application (dApp) Development', desc: 'Got an idea for a blockchain app? We help you turn it into something real. Our dApps are built to be easy to use while still taking advantage of what blockchain offers. No unnecessary complexity, just something that works well for your users.' },
        { title: 'Web3 Development Services', desc: 'Web3 is changing how users interact online, and we help you be part of it. We build applications that give users more control over their data and assets. It’s all about creating experiences that feel new, but still easy to use.' },
        { title: 'NFT Marketplace Development', desc: 'Want to launch your own NFT platform? We help you set it up so users can easily buy, sell, and explore digital assets. From the design to the backend, everything is built to keep things simple and functional for both you and your users.' }
    ];

    const techStack = [
        { title: 'Blockchain Platforms', items: ['Ethereum', 'Hyperledger Fabric', 'Binance Smart Chain (BSC)', 'Polygon', 'Solana', 'Avalanche'] },
        { title: 'Smart Contract Languages', items: ['Solidity', 'Vyper', 'Rust', 'Go (Golang)'] },
        { title: 'Programming Languages', items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'Go (Golang)', 'C++'] },
        { title: 'Frameworks & Tools', items: ['Hardhat', 'Truffle', 'Ganache', 'Web3.js', 'Ethers.js', 'OpenZeppelin'] },
        { title: 'Databases', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Firebase', 'Redis'] },
        { title: 'Wallet Integrations', items: ['MetaMask', 'WalletConnect', 'Coinbase Wallet', 'Trust Wallet'] },
        { title: 'Cloud & DevOps', items: ['AWS', 'Google Cloud Platform (GCP)', 'Microsoft Azure', 'Docker', 'Kubernetes', 'Jenkins'] }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Proven Results</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px', fontSize: 'clamp(2.5rem, 4vw, 3.5rem)' }}>
                        <span className="accent-text">Blockchain Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '800px' }}>
                        We offer secure blockchain solutions that help businesses adopt decentralized technology with confidence. Our expertise includes Layer 2 solutions and ZK technologies, along with smart contract development and enterprise blockchain integration. We focus on delivering AI powered blockchain for performance, security, and long-term growth.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Get Quote
                        </Link>
                    </div>
                    
                    <div className="hero-stats reveal-up" style={{ justifyContent: 'center', marginTop: '60px', flexWrap: 'wrap', display: 'flex', gap: '40px' }}>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>60+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>AI Specialists</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>110+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Total Projects Successfully Delivered</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>10+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Custom AI Applications</p>
                        </div>
                        <div className="stat" style={{ padding: '0 10px' }}>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--teal)', fontFamily: 'var(--font-display)', marginBottom: '5px' }}>6+</h3>
                            <p style={{ color: 'var(--silver)', fontWeight: '500' }}>Years of Industry Experience</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trusted Blockchain Development Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ maxWidth: '900px', textAlign: 'center' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Your Trusted</span>
                        <h2 className="section-title"><span className="accent-text">Blockchain Development</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto' }}>
                            As a leading Blockchain Development Company in India, ORCLOID helps businesses explore the real capabilities of blockchain networks by building secure and high-performance products. From Web3 to NFTs and DeFi applications, our team develops blockchain solutions designed for practical business use. We focus on creating transparent and efficient products that help organizations adopt modern digital infrastructure.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '20px auto 30px' }}>
                            Our end-to-end blockchain development services cover consulting, architecture design, development, testing, deployment, and optimization. With experience across networks like Ethereum, Hyperledger, Binance Smart Chain, and Polygon, we select the most suitable technology for each project. From token development and dApp creation to cross-chain interoperability, ORCLOID helps ecosystems designed for real-world adoption and long-term growth.
                        </p>
                        <Link href="#contact-us" className="btn-secondary">
                            Get Free Consultation
                        </Link>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Offerings</span>
                        <h2 className="section-title">Our <span className="accent-text">Blockchain Development Services</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '50px' }}>
                        {services.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '30px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px', color: 'var(--white)' }}>{svc.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6' }}>{svc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Core Features */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Advantages</span>
                        <h2 className="section-title">Core Features of <span className="accent-text">Blockchain Development</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '50px' }}>
                        {coreFeatures.map((feat, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '24px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.15rem', marginBottom: '12px', color: 'var(--teal)' }}>{feat.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6' }}>{feat.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Digital Era Solutions */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Digital Era</span>
                        <h2 className="section-title">Blockchain Development Solution for the <span className="accent-text">Digital Era</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            We build blockchain solutions that help businesses adapt, operate securely, and move ahead in the digital space. Our focus is on delivering practical solutions that create real value. With strong attention to security, performance, and dedicated support, every project is handled with care and clarity.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {digitalEraSolutions.map((sol, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '30px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.25rem', marginBottom: '15px', color: 'var(--white)' }}>{sol.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6' }}>{sol.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Workflow</span>
                        <h2 className="section-title">Our <span className="accent-text">Blockchain Development Process</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Building a blockchain project is not just about coding  it’s about doing things in the right order. A clear process helps avoid confusion, saves time, and keeps everything on track. Here’s how we usually approach it step by step:
                        </p>
                    </div>
                    
                    <div style={{ padding: '40px 0', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                        {[
                            { title: 'Step 1: Project Understanding & Planning', desc: 'Every project starts with a conversation. We take time to understand what you’re trying to build, why it matters, and what you expect from it. Based on that, we outline the scope, decide the direction, and prepare a plan that makes sense for your goals.' },
                            { title: 'Step 2: Choosing the Right Platform', desc: 'Not every blockchain fits every idea. We help you pick the right platform based on your use case whether it’s public or private, simple or complex. The goal here is to make sure the base you build on is solid and suitable for the long run.' },
                            { title: 'Step 3: Building the Core Setup', desc: 'Once the basics are clear, we start putting the foundation in place. This includes smart contracts, backend, APIs, and everything needed to make the platform work. Think of this as building the engine behind your project.' },
                            { title: 'Step 4: Adding Features & Custom Logic', desc: 'Now we shape the platform around your needs. Features like user access, payment flows, and specific business rules are added at this stage. It’s where your idea starts to feel like a real, working product.' },
                            { title: 'Step 5: Testing & Contract Review', desc: 'Before anything goes live, we test everything properly. From performance to functionality, we check how the system behaves. Smart contracts are also reviewed carefully to avoid issues later.' },
                            { title: 'Step 6: Launch & Continuous Support', desc: 'After testing, your project goes live. But that’s not the end, we stay with you for updates, improvements, and any new features you may need. This helps your platform grow without disruptions.' }
                        ].map((step, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '15px', color: 'var(--teal)' }}>{step.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6' }}>{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Business Value */}
            <section className="process-section" style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Value Proposition</span>
                        <h2 className="section-title">Business Value of Bringing <span className="accent-text">Blockchain</span> into Your Operations</h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Blockchain isn’t just another technology upgrade it changes how businesses handle trust, data, and transactions in everyday operations. It gives you more control, reduces dependency on third parties, and makes processes easier to manage. When used the right way, it helps businesses operate with more clarity, accountability, and flexibility. Here are some practical advantages you can gain by adopting blockchain solutions.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px', marginTop: '50px' }}>
                        {['1. Better Data Security', '2. Improved Transparency', '3. Reduced Operational Costs', '4. Faster Transactions', '5. Accurate Record Keeping', '6. Stronger Trust Between Parties', '7. Automation with Smart Contracts', '8. More Control Over Data'].map((val, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '20px', background: 'var(--glass-bg)', borderRadius: '12px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', gap: '15px' }}>
                                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: 'var(--teal)' }}></div>
                                <h4 style={{ color: 'var(--white)', fontSize: '1.05rem', margin: 0 }}>{val}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Testimonials</span>
                        <h2 className="section-title">Let See What Our <span className="accent-text">Client’s Saying About Us</span></h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginTop: '50px', justifyContent: 'center' }}>
                        {[
                            { name: 'Butler, Dubai, UAE', text: 'We worked with ORCLOID on our Web3 exchange, and the overall experience was very positive. Since I’m based in Dubai, it was important to find a team that understands both blockchain and compliance requirements. They delivered a platform that feels secure and easy to use. Communication was clear throughout, and their inputs during the project were genuinely helpful.' },
                            { name: 'Kim, Brazil', text: 'Our token project was handled with good attention from start to finish. The process was straightforward, and everything was delivered as planned. The team stayed on track and made sure things moved without delays. We’re satisfied with the outcome and open to working together again.' }
                        ].map((item, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <div style={{ display: 'flex', gap: '5px', color: '#eab308', marginBottom: '20px' }}>
                                    {[1,2,3,4,5].map(star => <svg key={star} width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>)}
                                </div>
                                <p style={{ color: 'var(--silver)', fontSize: '1rem', fontStyle: 'italic', marginBottom: '25px', lineHeight: '1.7' }}>"{item.text}"</p>
                                <h4 style={{ color: 'var(--teal)', fontSize: '1.1rem' }}>{item.name}</h4>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Tech Stack */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Technologies</span>
                        <h2 className="section-title">Technology Stack for <span className="accent-text">Blockchain Development</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            A reliable blockchain product is shaped by the choices made behind the scenes. It’s not just about picking tools, it's about combining the right technologies in a way that supports how your platform will actually be used. We focus on building a stack that keeps things stable, adaptable, and ready to handle real-world demands.
                        </p>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {techStack.map((category, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '24px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.2rem', marginBottom: '16px', color: 'var(--teal)' }}>{category.title}</h3>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {category.items.map((tech, j) => (
                                        <span key={j} style={{ padding: '6px 12px', background: 'var(--teal-dim)', border: '1px solid var(--glass-border)', borderRadius: '6px', fontSize: '0.85rem', color: 'var(--silver)' }}>{tech}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '900px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Why Orcloid</span>
                        <h2 className="section-title">Why Do Businesses Choose ORCLOID for <span className="accent-text">Blockchain Development?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '20px' }}>
                            At ORCLOID, we don’t treat projects like one-time tasks, we look at them as products that need to work in real-world conditions. From the start, we focus on understanding what you’re trying to build and how it should perform in the long run. Every decision we make is based on practicality, clarity, and making the end product easy to manage and use.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', margin: '0 auto', marginBottom: '40px' }}>
                            What sets us apart is how we stay involved beyond just development. We don’t disappear after delivery we continue to support, improve, and adapt your platform as your business grows. Our approach is straightforward, transparent, and focused on getting things done the right way. Businesses work with us because we take responsibility, respond quickly, and keep things moving without unnecessary complexity.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Talk To Our Expert
                        </Link>
                    </div>
                </div>
            </section>

            {/* Contact Us Form */}
            <section id="contact-us" style={{ padding: '80px 0' }}>
                <div className="container" style={{ maxWidth: '600px', margin: '0 auto' }}>
                    <div className="section-header reveal-up" style={{ textAlign: 'center', marginBottom: '40px' }}>
                        <h2 className="section-title">Let's <span className="accent-text">Talk</span></h2>
                        <p className="section-desc">Reach out to us to start discussing your project.</p>
                    </div>
                    <ContactForm />
                </div>
            </section>

            <Script
                id="faq-schema"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "What blockchain platforms does ORCLOID develop on?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "We develop on Ethereum, Hyperledger Fabric, Polygon, Binance Smart Chain, Solana, Avalanche, and can build custom Layer 1 or Layer 2 blockchains from scratch depending on your project requirements."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How much does blockchain development cost?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Blockchain development costs vary widely — a simple smart contract deployment may start at a few thousand dollars, while a full enterprise blockchain network with custom consensus, wallet integrations, and API layers can range from $50,000 to $500,000+. Contact us for a tailored estimate."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "What is the difference between private and public blockchain development?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Public blockchains are permissionless and fully decentralised (e.g. Ethereum). Private blockchains restrict access to authorised participants, offering higher throughput, lower costs, and data privacy — making them ideal for enterprise use cases like supply chain, finance, and healthcare."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Can ORCLOID integrate blockchain with existing systems?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Yes. We specialise in blockchain integration with legacy ERP, CRM, and banking systems via REST APIs, webhooks, and custom middleware — ensuring your blockchain solution works seamlessly alongside existing infrastructure."
                                }
                            }
                        ]
                    })
                }}
            />
            <Footer />
        </>
    );
}
