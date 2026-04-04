import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'Computer Vision Development Company | Real-Time Vision AI | ORCLOID',
    description: 'ORCLOID builds production-grade computer vision systems that detect objects, classify images, track movement, and monitor environments in real time — for manufacturing, retail, security, and more.',
    keywords: 'computer vision development, computer vision company, object detection, image recognition, video analytics, CV development',
    alternates: {
        canonical: '/services/computer-vision-development',
    },
};

export default function ComputerVisionDevelopment() {
    const services = [
        {
            title: 'Object Detection & Tracking',
            desc: 'We build real-time object detection and multi-object tracking systems using state-of-the-art models such as YOLO, DETR, and EfficientDet — for surveillance, logistics, and autonomous applications.'
        },
        {
            title: 'Image Classification',
            desc: 'We develop high-accuracy image classification pipelines that categorise visual inputs at scale, enabling automated sorting, cataloguing, and decision-making across industries.'
        },
        {
            title: 'Facial Recognition',
            desc: 'We engineer secure facial recognition systems for identity verification, access control, and attendance management, built with privacy and compliance as a first-class concern.'
        },
        {
            title: 'Video Analytics',
            desc: 'We create intelligent video analytics platforms that extract meaningful insights from camera feeds in real time — from crowd counting and dwell-time analysis to behavioural anomaly detection.'
        },
        {
            title: 'Quality Control Vision',
            desc: 'We deploy automated visual inspection systems on manufacturing lines to detect defects, measure tolerances, and enforce quality standards with sub-millimetre precision.'
        },
        {
            title: 'OCR & Document Processing',
            desc: 'We build optical character recognition and intelligent document processing pipelines that extract structured data from invoices, forms, ID documents, and handwritten records.'
        },
        {
            title: 'Pose Estimation',
            desc: 'We implement human and object pose estimation systems for applications in sports analytics, ergonomic monitoring, robotics guidance, and augmented reality experiences.'
        },
        {
            title: 'Anomaly Detection',
            desc: 'We train computer vision models to identify unusual patterns, unexpected objects, or out-of-spec conditions in visual data streams — enabling proactive intervention before failures occur.'
        }
    ];

    const industries = [
        {
            title: 'Manufacturing QC',
            desc: 'Automated visual inspection on production lines to catch defects early and reduce waste, rework, and recalls.'
        },
        {
            title: 'Retail Analytics',
            desc: 'Shopper behaviour tracking, shelf availability monitoring, and footfall analytics to optimise store layouts and inventory.'
        },
        {
            title: 'Security & Surveillance',
            desc: 'Intelligent camera systems that detect intrusions, loitering, and unauthorised access in real time without constant human monitoring.'
        },
        {
            title: 'Healthcare Imaging',
            desc: 'AI-assisted diagnostic imaging solutions that help clinicians identify anomalies in X-rays, MRIs, and pathology slides.'
        },
        {
            title: 'Autonomous Systems',
            desc: 'Perception modules for autonomous vehicles, drones, and industrial robots that interpret their visual environment safely and reliably.'
        },
        {
            title: 'Agriculture & Environment',
            desc: 'Crop health monitoring, pest detection, yield estimation, and environmental surveillance using drone and satellite imagery.'
        }
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Requirements & Data Audit',
            desc: 'We begin by understanding your use case in depth, auditing existing data assets, and defining accuracy targets, latency requirements, and deployment constraints.'
        },
        {
            number: '02',
            title: 'Model Architecture Design',
            desc: 'We select or design the optimal model architecture — balancing accuracy, inference speed, and hardware constraints — whether edge device, on-premise server, or cloud GPU.'
        },
        {
            number: '03',
            title: 'Dataset Collection & Labelling',
            desc: 'We source, capture, and annotate training data with precision, using bounding boxes, segmentation masks, keypoints, or classification labels as required by your task.'
        },
        {
            number: '04',
            title: 'Model Training & Validation',
            desc: 'We train and rigorously validate models against held-out test sets, iterating on data augmentation, hyperparameters, and architecture until accuracy targets are met.'
        },
        {
            number: '05',
            title: 'Integration & Deployment',
            desc: 'We integrate the vision system into your existing infrastructure — camera networks, PLCs, web platforms, or mobile apps — and optimise inference for production throughput.'
        },
        {
            number: '06',
            title: 'Monitoring & Retraining',
            desc: 'We establish ongoing monitoring pipelines that flag model drift, collect edge-case samples, and trigger retraining cycles to keep accuracy high as real-world conditions evolve.'
        }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Vision AI</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">Computer Vision Development</span> Company
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        We build real-time computer vision systems that see, understand, and act — for manufacturing quality control, retail analytics, autonomous vehicles, and intelligent surveillance.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Build a Computer Vision System
                        </Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            {/* Stats Strip */}
            <section style={{ padding: '60px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '30px', textAlign: 'center' }}>
                        {[
                            { value: '50+', label: 'CV Models Deployed' },
                            { value: '99.2%', label: 'Detection Accuracy' },
                            { value: '10+', label: 'Industries Served' },
                            { value: 'Real-Time', label: 'Processing' },
                        ].map((stat, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px 20px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '16px' }}>
                                <div style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)', fontWeight: 900, color: 'var(--teal)', marginBottom: '8px' }}>{stat.value}</div>
                                <div style={{ color: 'var(--silver)', fontSize: '0.95rem' }}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Intro Section */}
            <section style={{ padding: '80px 0' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <span className="section-tag">Vision That Delivers</span>
                        <h2 className="section-title">Computer Vision for <span className="accent-text">Real-World Operations</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Computer vision has moved far beyond academic research — it is now the backbone of modern quality control lines, smart retail stores, autonomous logistics, and intelligent security systems. The ability to interpret visual data at machine speed and scale unlocks efficiency and insight that human inspection alone cannot match.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID specialises in building production-grade computer vision systems that go from raw camera feed to actionable decision in milliseconds. Whether you need to inspect ten thousand components per hour on a factory line or track customer behaviour across a retail estate, our engineering team designs, trains, and deploys vision AI that performs reliably under real operating conditions.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {['Sub-second inference', 'Edge & cloud ready', 'Custom training data', 'Continuous retraining'].map((item, i) => (
                                <div key={i} style={{ padding: '15px', background: 'var(--glass-bg)', border: '1px solid var(--glass-border)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px', justifyContent: 'center' }}>
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    <span style={{ fontWeight: 600, color: 'var(--teal)' }}>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">CV Expertise</span>
                        <h2 className="section-title">Computer Vision <span className="accent-text">Solutions</span> We Build</h2>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {services.map((svc, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '40px', background: 'var(--glass-bg)', borderRadius: '24px', border: '1px solid var(--glass-border)', position: 'relative', overflow: 'hidden' }}>
                                <div style={{ position: 'absolute', top: 0, right: 0, padding: '20px', opacity: 0.1 }}>
                                    <svg width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="1"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
                                </div>
                                <h3 style={{ fontSize: '1.4rem', color: 'var(--white)', marginBottom: '15px' }}>{svc.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.7' }}>{svc.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industries Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Industries & Use Cases</span>
                        <h2 className="section-title">Where We Deploy <span className="accent-text">Computer Vision</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Our vision AI systems are trusted across high-stakes industries where accuracy, speed, and reliability are non-negotiable.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '60px' }}>
                        {industries.map((ind, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '25px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)', transition: 'transform 0.3s ease' }}>
                                <h4 style={{ color: 'var(--teal)', marginBottom: '10px' }}>{ind.title}</h4>
                                <p style={{ color: 'var(--silver)', fontSize: '0.9rem', marginBottom: 0 }}>{ind.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{
                        background: 'linear-gradient(135deg, var(--bg-surface) 0%, #0c1a2e 100%)',
                        padding: 'clamp(40px, 6vw, 60px)',
                        borderRadius: '32px',
                        textAlign: 'center',
                        border: '1px solid var(--glass-border)',
                        boxShadow: '0 20px 40px rgba(0,0,0,0.3)'
                    }}>
                        <h2 className="section-title" style={{ marginBottom: '20px' }}>Ready to Make Your Operations <span className="accent-text">See Clearly?</span></h2>
                        <p className="hero-subtitle" style={{ margin: '0 auto 40px' }}>Production-grade vision AI built for your industry and deployed at your pace.</p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Build a Computer Vision System
                        </Link>
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <span className="section-tag">Step-by-Step</span>
                        <h2 className="section-title">Our Computer Vision <span className="accent-text">Development Process</span></h2>
                    </div>
                    <div style={{ position: 'relative', marginTop: '60px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                            {processSteps.map((step, i) => (
                                <div key={i} className="reveal-up" style={{ position: 'relative', padding: '30px', background: 'var(--glass-bg)', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
                                    <span style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--teal)', opacity: 0.2, position: 'absolute', top: '10px', left: '20px' }}>{step.number}</span>
                                    <div style={{ position: 'relative', zIndex: 1, marginTop: '20px' }}>
                                        <h3 style={{ fontSize: '1.25rem', color: 'var(--white)', marginBottom: '15px' }}>{step.title}</h3>
                                        <p style={{ color: 'var(--silver)', fontSize: '0.95rem' }}>{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '1000px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">The Orcloid Advantage</span>
                        <h2 className="section-title">Why Partner with us for <span className="accent-text">Computer Vision?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            ORCLOID brings together deep expertise in machine learning, hardware-aware model optimisation, and industrial deployment to deliver computer vision systems that actually perform in production. We do not just hand you a model — we design the full pipeline from camera to decision.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            Our team has built and deployed vision systems across some of the most demanding environments in manufacturing, retail, and security. If you need a computer vision partner who understands both the science and the operational reality, ORCLOID is your team.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Talk to Our Vision AI Experts
                        </Link>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section id="contact-us" style={{ padding: '100px 0' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '80px', alignItems: 'center' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Contact Us</span>
                            <h2 className="section-title">Discuss Your <span className="accent-text">Computer Vision Project</span></h2>
                            <p className="section-desc">Tell us about your use case and we will outline a practical path from concept to production-ready vision system.</p>
                            <div style={{ marginTop: '40px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--teal-dim)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                    </div>
                                    <span style={{ color: 'var(--white)' }}>Let's have a call</span>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--teal-dim)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                    </div>
                                    <span style={{ color: 'var(--white)' }}>hello@orcloid.com</span>
                                </div>
                            </div>
                        </div>
                        <div className="reveal-up">
                            <div style={{ background: 'var(--bg-surface)', padding: '40px', borderRadius: '24px', border: '1px solid var(--glass-border)' }}>
                                <ContactForm />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Script
                id="faq-schema-computer-vision"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "What is computer vision development?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Computer vision development is the process of building AI systems that can interpret and understand visual data — such as images and video — to perform tasks like object detection, classification, tracking, and anomaly detection. These systems enable machines to make decisions based on what they see, replacing or augmenting human visual inspection in industrial, retail, security, and healthcare applications."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "What industries use computer vision?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Computer vision is used across a wide range of industries including manufacturing (automated quality control and defect detection), retail (shopper analytics and shelf monitoring), healthcare (medical imaging and diagnostics assistance), security and surveillance (intrusion detection and facial recognition), agriculture (crop health monitoring and yield estimation), and automotive (autonomous vehicle perception systems)."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How accurate are your computer vision models?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Accuracy depends heavily on the quality and volume of training data, the complexity of the task, and the variability in real-world conditions. With well-curated training datasets and proper validation pipelines, we typically achieve 95–99%+ accuracy on focused tasks such as defect detection or object classification. We set realistic targets with clients at the outset and iterate until those targets are met before production deployment."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How long does a computer vision project take?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "A focused MVP — for example, a single-class defect detector or a people-counting system — can typically be delivered in 6 to 12 weeks, including data collection, model training, and integration. A full production system with multiple detection classes, edge deployment, monitoring, and retraining infrastructure generally takes 3 to 6 months depending on scope and data availability."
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
