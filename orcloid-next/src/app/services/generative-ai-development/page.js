import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MouseGlow from '@/components/MouseGlow';
import ScrollReveal from '@/components/ScrollReveal';
import ContactForm from '@/components/ContactForm';
import StatsBar from '@/components/StatsBar';
import Link from 'next/link';
import Script from 'next/script';

export const metadata = {
    title: 'Generative AI Development Services',
    description: 'ORCLOID offers custom Generative AI development services to streamline operations, automate tasks, improve efficiency, and help your business grow faster with advanced AI solutions.',
    keywords: 'generative ai development, generative ai development services, generative ai development company',
};

export default function GenerativeAiDevelopment() {
    const modernWorkflowsList = [
        'Faster Output Creation',
        'Consistent Style',
        'Reduce Manual Works',
        'Better Decisions Making'
    ];

    const services = [
        {
            title: 'Generative AI Consulting',
            desc: 'We begin by understanding your business model, challenges, and goals, and then guide you in selecting the right generative AI approach that fits your needs. Our team explains the available technologies, use cases, and implementation steps in a simple and clear manner, so you can make informed decisions without confusion.'
        },
        {
            title: 'Industry-Specific AI Model Development',
            desc: 'We build AI models based on your industry needs by training them with your business data so the outputs are relevant, accurate, and useful for your use case. This makes the AI more aligned with your real business scenarios.'
        },
        {
            title: 'Custom AI Solutions',
            desc: 'We develop AI tools based on your exact requirements to improve decision-making, reduce manual effort, and support business growth. This helps each solution match your workflow and business goals.'
        },
        {
            title: 'Generative AI Integration',
            desc: 'We integrate generative AI solutions into your existing software, platforms, or workflows to ensure smooth adoption without disrupting your current operations. Our approach focuses on compatibility, data flow, and system performance so that the AI works as a natural extension of your setup.'
        },
        {
            title: 'AI Model Fine-Tuning',
            desc: 'We refine pre-trained AI models using your data to improve accuracy and performance for your specific tasks. This gives you more precise and reliable outputs over time.'
        },
        {
            title: 'AI Support and Maintenance',
            desc: 'We monitor and maintain your AI systems to keep them running properly by fixing issues, updating models, and improving performance over time. This keeps your AI systems stable and up to date.'
        }
    ];

    const futureSolutions = [
        {
            title: 'Data Collection',
            desc: 'High-quality and well-structured data is used to train generative AI models so they can understand patterns, context, and variations effectively. This leads to accurate, consistent, and meaningful outputs that businesses can rely on.'
        },
        {
            title: 'Generative Adversarial Networks (GANs)',
            desc: 'GANs use two models working together, where one generates content and the other evaluates it to improve the results over time. This process helps create realistic images, videos, and other digital content.'
        },
        {
            title: 'Natural Language Processing (NLP)',
            desc: 'NLP allows AI systems to understand, interpret, and generate human language in a natural way. This makes it possible to build chatbots, content generators, and translation tools that communicate clearly with users.'
        },
        {
            title: 'Video and Animation Development',
            desc: 'Generative AI can create videos and animations by learning from existing visual data and generating new sequences. This reduces the time, cost, and effort required for producing high-quality visual content.'
        },
        {
            title: 'Text to Image Synthesis',
            desc: 'This technology enables AI to convert written descriptions into detailed and creative images. This helps users quickly turn ideas into visuals for design, marketing, and other creative purposes.'
        },
        {
            title: 'Image Generation and Synthesis',
            desc: 'AI models can generate new images by learning patterns from existing visuals and applying them to create unique outputs. This supports faster content creation in areas like design, advertising, and digital media.'
        },
        {
            title: 'Speech and Voice Generation',
            desc: 'Generative AI can produce human-like speech with natural tone, clarity, and expression. This is useful for voice assistants, customer support systems, and audio content creation.'
        },
        {
            title: 'Personalized Content Creation',
            desc: 'AI can generate content based on user preferences, behavior, and needs to deliver more relevant experiences. This helps businesses connect better with their audience and improve overall engagement.'
        }
    ];

    const benefits = [
        { title: 'Enhanced Creativity', desc: 'Our generative AI solutions help you create new ideas, designs, and materials based on your specific requirements. By analyzing patterns and inputs, the system can generate multiple variations, giving your team more options to work with. This allows your business to speed up the creative process while exploring fresh and relevant ideas.' },
        { title: 'Time and Cost Efficiency', desc: 'Generative AI reduces the need for manual work by automating repetitive and time-consuming tasks such as writing, designing, and data handling. This lowers the effort required from teams and minimizes resource usage. As a result, businesses can save both time and operational costs while focusing on core activities.' },
        { title: 'Customized Experiences', desc: 'AI systems can understand user preferences, behavior, and interaction patterns to create tailored outputs. This includes personalized messages, recommendations, and user-focused solutions. This helps businesses connect better with their audience and deliver experiences that feel more relevant and engaging.' },
        { title: 'Scalability', desc: 'Our AI solutions are built to handle growing data, users, and business needs without affecting performance. As your business expands, the system can manage increased workloads with ease. This supports smooth growth without requiring major changes to your existing setup.' },
        { title: 'Improved Decision-Making', desc: 'Generative AI analyzes large volumes of data to identify patterns, trends, and useful insights. These insights help businesses understand situations clearly and act with better clarity. This supports faster and more informed decision-making across different business functions.' },
        { title: 'Faster Content Creation', desc: 'Generative AI can produce written material, visuals, and other digital assets within a short time. It reduces the dependency on manual creation and speeds up the overall process. This helps businesses maintain a steady flow of high-quality output without delays.' },
        { title: 'Better Productivity', desc: 'By handling routine and repetitive tasks, AI allows teams to focus on important and strategic work. Employees can spend more time on planning, analysis, and innovation. This improves overall productivity and helps teams achieve better results with less effort.' },
        { title: 'Consistent Output Quality', desc: 'AI models follow trained patterns and rules to produce outputs that maintain a consistent standard. This reduces errors and variations in the final results. This helps businesses maintain uniform quality across all materials and outputs over time.' }
    ];

    const processSteps = [
        {
            number: '01',
            title: 'Requirement Analysis',
            desc: 'We begin by analyzing your business objectives, user needs, and technical requirements in detail. This includes identifying key use cases such as text generation, image synthesis, automation, or conversational AI, along with expected outputs, performance goals, and constraints. We also define success metrics, data availability, and system dependencies. This step helps in creating a clear roadmap and selecting the right architecture for development.'
        },
        {
            number: '02',
            title: 'Data Collection and Preparation',
            desc: 'We gather data from internal systems, third-party sources, or publicly available datasets relevant to your use case. The data is then cleaned, labeled, and structured through preprocessing techniques such as tokenization, normalization, deduplication, and noise removal. For sensitive data, we apply anonymization and validation methods. Proper data preparation improves model learning, reduces bias, and enhances output quality.'
        },
        {
            number: '03',
            title: 'Model Selection',
            desc: 'Based on the use case, we select suitable model architectures such as transformer-based models for text, diffusion models for image generation, or GANs for realistic media creation. We evaluate factors like model size, latency, training cost, and deployment requirements before finalizing the approach. Choosing the right model helps balance performance, accuracy, and efficiency.'
        },
        {
            number: '04',
            title: 'Model Development',
            desc: 'In this stage, we train the selected model using prepared datasets. Training involves optimizing model parameters through backpropagation, loss functions, and gradient descent techniques. We configure hyperparameters such as learning rate, batch size, and epochs to achieve optimal performance. This stage builds the core intelligence required for generating meaningful and context-aware outputs.'
        },
        {
            number: '05',
            title: 'Model Fine-Tuning',
            desc: 'We fine-tune pre-trained models using domain-specific data to improve relevance and accuracy. Techniques such as transfer learning, prompt tuning, and reinforcement learning with human feedback (RLHF) are applied where needed. Continuous evaluation is performed using validation datasets. This step helps the model adapt better to your specific business context.'
        },
        {
            number: '06',
            title: 'Integration',
            desc: 'We integrate the trained model into your existing applications, systems, or APIs. This includes backend integration, API development, and connecting the model with user interfaces or business workflows. We also handle data pipelines and real-time processing requirements. This allows the AI solution to function as part of your current ecosystem.'
        },
        {
            number: '07',
            title: 'Testing and Validation',
            desc: 'We perform extensive testing to evaluate model performance, including accuracy, latency, scalability, and output quality. Techniques such as A/B testing, stress testing, and edge-case validation are used to identify issues. This step helps deliver a stable, reliable, and production-ready solution.'
        },
        {
            number: '08',
            title: 'Deployment and Support',
            desc: 'We deploy the AI model using cloud or on-premise infrastructure based on your needs. Deployment may include containerization using Docker, orchestration with Kubernetes, and monitoring through logging and performance tracking tools. Post-deployment, we provide continuous support, updates, and model retraining when required. This keeps the system efficient, secure, and adaptable to future changes.'
        }
    ];

    const models = [
        { title: 'Generative Adversarial Networks (GANs)', desc: 'GANs use two neural networks where one generates data and the other evaluates it. This setup improves output quality over time and is widely used for creating realistic images, videos, and synthetic data.' },
        { title: 'Transformer Models (e.g., GPT, BERT)', desc: 'Transformer models are designed to understand and generate human language by processing context and relationships within data. They are used for tasks like content generation, chat systems, summarization, and language understanding.' },
        { title: 'Variational Autoencoders (VAEs)', desc: 'VAEs learn patterns from data and generate new samples by encoding and decoding information. They are useful for image generation, data compression, and producing structured outputs.' },
        { title: 'Recurrent Neural Networks (RNNs)', desc: 'RNNs process sequential data by maintaining context across inputs. They are commonly used in text generation, speech processing, and time-series prediction tasks.' },
        { title: 'Diffusion Models', desc: 'Diffusion models generate data by gradually refining noise into meaningful outputs. They are known for producing high-quality images and are widely used in modern image generation systems.' },
        { title: 'Convolutional Neural Networks (CNNs) for Image Generation', desc: 'CNNs are designed to process visual data by capturing spatial patterns in images. They are used in image generation, enhancement, and recognition tasks.' },
        { title: 'Text-to-Image Models (e.g., DALL·E)', desc: 'These models convert text descriptions into detailed images by understanding the relationship between language and visuals. They are useful for design, marketing, and creative content generation.' },
        { title: 'Neural Radiance Fields (NeRFs) for 3D Generation', desc: 'NeRFs create 3D scenes by learning how light interacts with objects in a space. They are used for realistic 3D rendering, virtual environments, and simulations.' },
        { title: 'Speech Synthesis Models (e.g., WaveNet)', desc: 'These models generate natural-sounding speech by learning voice patterns and audio signals. They are used in voice assistants, audio content, and communication systems.' },
        { title: 'Multimodal Models (e.g., CLIP)', desc: 'Multimodal models process multiple types of data such as text and images together. They help in tasks like image understanding, search, and content matching across formats.' }
    ];

    const techStack = [
        { category: 'Deep Learning Frameworks', tools: 'TensorFlow, PyTorch, Keras, JAX, MXNet' },
        { category: 'Model Architectures', tools: 'Transformers, GANs, VAEs, Diffusion Models, RNNs, CNNs' },
        { category: 'Modules & Toolkits', tools: 'Hugging Face Transformers, OpenAI SDK, LangChain, LlamaIndex, DeepSpeed' },
        { category: 'Libraries', tools: 'NumPy, Pandas, Scikit-learn, OpenCV, SciPy' },
        { category: 'Data Processing & Pipelines', tools: 'Apache Spark, Apache Kafka, Airflow, Hadoop, Databricks' },
        { category: 'APIs & Integration Layers', tools: 'REST APIs, GraphQL, FastAPI, Flask, gRPC' },
        { category: 'Cloud & Infrastructure', tools: 'AWS, Google Cloud Platform (GCP), Microsoft Azure, IBM Cloud' },
        { category: 'Containerization & Deployment', tools: 'Docker, Kubernetes, Helm, CI/CD (GitHub Actions, GitLab CI)' },
        { category: 'Monitoring & Performance Tracking', tools: 'Prometheus, Grafana, MLflow, Weights & Biases, TensorBoard' },
        { category: 'Security & Data Privacy', tools: 'OAuth, JWT, SSL/TLS, Data Encryption (AES, RSA), IAM (Identity Access Management)' }
    ];

    return (
        <>
            <ScrollReveal />
            <MouseGlow />
            <Navbar />

            {/* Hero Section */}
            <section className="hero" style={{ minHeight: '80vh', paddingBottom: '60px' }}>
                <div className="container" style={{ textAlign: 'center', marginTop: '80px' }}>
                    <div className="hero-badge reveal-up">Smart AI. Real Impact.</div>
                    <h1 className="hero-title reveal-up" style={{ margin: '0 auto', maxWidth: '900px' }}>
                        <span className="accent-text">Generative AI</span> Development Services
                    </h1>
                    <p className="hero-subtitle reveal-up" style={{ margin: '24px auto', maxWidth: '850px' }}>
                        From strategy consulting and planning to full-scale implementation, our end-to-end Generative AI development services are designed to support business growth at every stage. We build and deploy intelligent solutions powered by advanced foundation models such as GPT, Llama, PaLM, Mistral, Claude, and Gemini to enhance operational performance.
                    </p>
                    <div className="hero-buttons reveal-up" style={{ justifyContent: 'center' }}>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Talk To Our Expert
                        </Link>
                    </div>
                </div>
            </section>

            <StatsBar />

            {/* Modern Workflows Section */}
            <section style={{ padding: '80px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="reveal-up" style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
                        <h2 className="section-title">Generative AI Development For <span className="accent-text">Modern Workflows</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '30px' }}>
                            Generative AI Development focuses on building AI systems that can create new content instead of just analyzing data. Unlike traditional AI, which handles fixed tasks like classification or prediction, generative AI produces original outputs such as text, images, audio, and synthetic data. It uses advanced models like GANs, VAEs, and large language models to learn patterns and generate realistic results.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '40px' }}>
                            ORCLOID provides Generative AI Development services that help businesses automate content creation and improve efficiency. By using modern neural network models, ORCLOID delivers solutions for generating text, visuals, and other digital assets based on specific business needs. These systems simplify workflows and support faster content production across different industries.
                        </p>

                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '40px' }}>
                            {modernWorkflowsList.map((item, i) => (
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
            <section id="services" style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <h2 className="section-title">Generative AI Development <span className="accent-text">Services</span></h2>
                        <p className="section-desc" style={{ maxWidth: '900px', margin: '0 auto' }}>
                            At ORCLOID, we provide Generative AI Development services that help businesses create original content, reduce manual work, and improve day-to-day operations with practical AI solutions. Here's a detailed look at what we offer.
                        </p>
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

            {/* Future of Generative AI Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <h2 className="section-title">Future of <span className="accent-text">Generative AI Solutions</span></h2>
                        <p className="section-desc" style={{ maxWidth: '900px', margin: '0 auto' }}>
                            Generative AI is changing how businesses create content, make decisions, and manage operations. As the technology continues to grow, it is becoming more accurate, practical, and widely used across different industries. Here are the key areas shaping its future.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginTop: '60px' }}>
                        {futureSolutions.map((sol, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '30px', background: 'var(--glass-bg)', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.25rem', color: 'var(--teal)', marginBottom: '15px' }}>{sol.title}</h3>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.6', fontSize: '0.95rem', margin: 0 }}>{sol.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <h2 className="section-title">Benefits of Our <span className="accent-text">Generative AI Development</span></h2>
                        <p className="section-desc" style={{ maxWidth: '800px', margin: '0 auto' }}>
                            Explore how generative AI can support your business with practical and result-focused solutions. Here are the key benefits.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '60px' }}>
                        {benefits.map((ben, i) => (
                            <div key={i} className="service-card reveal-up" style={{ padding: '35px', background: 'var(--glass-bg)', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
                                <div style={{ marginBottom: '20px', display: 'flex', alignItems: 'center' }}>
                                    <div style={{ width: '40px', height: '40px', background: 'var(--teal-dim)', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginRight: '15px' }}>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--teal)" strokeWidth="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                                    </div>
                                    <h3 style={{ fontSize: '1.2rem', color: 'var(--white)', margin: 0 }}>{ben.title}</h3>
                                </div>
                                <p style={{ color: 'var(--silver)', lineHeight: '1.6', margin: 0 }}>{ben.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <h2 className="section-title">Our Generative AI <span className="accent-text">Development Process</span></h2>
                        <p className="section-desc" style={{ maxWidth: '900px', margin: '0 auto' }}>
                            We follow a structured and technically sound approach to build generative AI solutions that align with real business use cases and deliver reliable outputs at scale.
                        </p>
                    </div>
                    <div style={{ position: 'relative', marginTop: '60px' }}>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
                            {processSteps.map((step, i) => (
                                <div key={i} className="reveal-up" style={{ position: 'relative', padding: '30px', background: 'var(--glass-bg)', borderRadius: '20px', border: '1px solid var(--glass-border)' }}>
                                    <span style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--teal)', opacity: 0.2, position: 'absolute', top: '10px', left: '20px' }}>{step.number}</span>
                                    <div style={{ position: 'relative', zIndex: 1, marginTop: '20px' }}>
                                        <h3 style={{ fontSize: '1.25rem', color: 'var(--white)', marginBottom: '15px' }}>{step.title}</h3>
                                        <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6', margin: 0 }}>{step.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Models Excellence Section */}
            <section style={{ padding: '100px 0' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <h2 className="section-title">Excellence in Developing <span className="accent-text">Generative AI Models</span></h2>
                        <p className="section-desc" style={{ maxWidth: '900px', margin: '0 auto' }}>
                            At ORCLOID, we build advanced generative AI models using proven architectures and modern techniques to create practical and high-performing solutions. Our focus is on developing Gen AI that handles real business needs with accuracy and efficiency.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '25px', marginTop: '60px' }}>
                        {models.map((mod, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '25px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)' }}>
                                <h3 style={{ fontSize: '1.15rem', color: 'var(--teal)', marginBottom: '12px' }}>{mod.title}</h3>
                                <p style={{ color: 'var(--silver)', fontSize: '0.95rem', lineHeight: '1.6', margin: 0 }}>{mod.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Technology Stack Section */}
            <section style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div className="section-header reveal-up" style={{ textAlign: 'center' }}>
                        <h2 className="section-title">Our Generative AI Development <span className="accent-text">Technology Stack</span></h2>
                        <p className="section-desc" style={{ maxWidth: '900px', margin: '0 auto' }}>
                            Our technology stack is carefully selected to build generative AI solutions that meet real business needs. We combine modern frameworks, advanced models, and efficient tools to support different use cases, from content generation to automation and data processing.
                        </p>
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '20px', marginTop: '60px' }}>
                        {techStack.map((tech, i) => (
                            <div key={i} className="reveal-up" style={{ padding: '20px 30px', background: 'var(--glass-bg)', borderRadius: '16px', border: '1px solid var(--glass-border)', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                                <h4 style={{ color: 'var(--white)', fontSize: '1.1rem', marginBottom: '8px' }}>{tech.category}</h4>
                                <p style={{ color: 'var(--teal)', margin: 0, fontWeight: 500 }}>{tech.tools}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section style={{ padding: '100px 0' }}>
                <div className="container" style={{ textAlign: 'center', maxWidth: '1000px' }}>
                    <div className="section-header reveal-up">
                        <span className="section-tag">Generative AI Smart Move</span>
                        <h2 className="section-title">What Makes ORCLOID a Trusted <span className="accent-text">Generative AI Development Company?</span></h2>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '20px' }}>
                            ORCLOID delivers practical and business-focused generative AI solutions that help organizations adopt AI with clarity and purpose. We work with companies across industries to build systems that support automation, content creation, and improved workflows.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '20px' }}>
                            Our team brings strong technical knowledge in modern generative AI models and tools, allowing us to develop solutions that match real business requirements. From understanding your goals to building and deploying AI systems, we focus on creating solutions that fit your processes and deliver measurable results.
                        </p>
                        <p className="section-desc" style={{ maxWidth: '100%', marginBottom: '50px' }}>
                            We help businesses reduce manual effort, improve content generation, and make better use of their data through AI-driven systems. With a clear approach and continuous support, ORCLOID helps organizations adopt generative AI in a way that is practical, efficient, and aligned with their growth plans.
                        </p>
                        <Link href="#contact-us" className="btn-primary btn-large">
                            Talk To Our Expert
                        </Link>
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section id="contact-us" style={{ padding: '100px 0', background: 'var(--bg-card)' }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '80px', alignItems: 'center' }}>
                        <div className="reveal-up">
                            <span className="section-tag">Contact Us</span>
                            <h2 className="section-title">Ready to <span className="accent-text">Innovate?</span></h2>
                            <p className="section-desc">Reach out today to discuss how our custom generative AI solutions can revolutionize your content creation and data strategies.</p>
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
                id="faq-schema-generative-ai"
                type="application/ld+json"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        "mainEntity": [
                            {
                                "@type": "Question",
                                "name": "What is generative AI development?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Generative AI development involves building applications powered by AI models that can create text, images, code, audio, or video. This includes LLM-based chatbots, content generation tools, AI copilots, image synthesis pipelines, and multimodal AI systems."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Which generative AI models does ORCLOID work with?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "We work with leading models including OpenAI GPT series, Anthropic Claude, Google Gemini, Meta LLaMA, Mistral, and open-source models. We help you select the right model for your use case based on cost, latency, capability, and data privacy requirements."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "Can you build a custom AI chatbot for my business?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "Yes. We build production-ready AI chatbots grounded in your business knowledge using RAG (Retrieval-Augmented Generation), fine-tuning, or a combination of both — integrated with your website, CRM, or internal tools."
                                }
                            },
                            {
                                "@type": "Question",
                                "name": "How do you handle data privacy in generative AI projects?",
                                "acceptedAnswer": {
                                    "@type": "Answer",
                                    "text": "We offer on-premise or private cloud deployment options for sensitive use cases, work with enterprise API agreements that exclude training data usage, and can implement self-hosted open-source models to keep all data within your infrastructure."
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
