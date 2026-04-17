export default function sitemap() {
    const baseUrl = "https://orcloid.com";
    const now = new Date();

    const services = [
        'ai-agent-development-company',
        'generative-ai-development',
        'llm-development',
        'rag-development',
        'blockchain-development-company',
        'private-blockchain-development',
        'public-blockchain-development',
        'layer-1-blockchain-development',
        'layer-2-blockchain-development',
        'cryptocurrency-exchange-development-company',
        'p2p-exchange-development',
        'centralized-exchange-development',
        'decentralized-exchange-development',
        'otc-exchange-development',
        'crypto-wallet-development',
        'centralized-wallet-development',
        'multicurrency-wallet-development',
        'defi-wallet-development',
        'mpc-wallet-development',
        'crypto-trading-bot-development',
        'crypto-arbitrage-bot-development',
        'dca-bot-development',
        'arbitrage-bot-development',
        'crypto-payment-gateway-development',
        'defi-development',
        'dex-aggregator-development',
        'defi-lending-platform-development',
        'defi-staking-development',
        'defi-yield-farming-development',
        'computer-vision-development',
        'ai-assistants-chatbot-development',
        'enterprise-ai-development',
        'ai-integration',
        'adaptive-ai-development',
        'ai-consulting',
        'ai-app-development',
        'ai-ml-strategy-consulting',
    ];

    const solutions = [
        'white-label-crypto-exchange',
        'derivative-exchange',
        'margin-exchange',
        'perpetual-exchange',
        'algo-trading',
        'binary-option-trading',
        'neo-bank-app',
    ];

    const blogPosts = [
        'the-future-of-ai-development',
        'why-businesses-need-custom-blockchain',
        'defi-explained-for-businesses',
        'crypto-exchange-development-guide',
        'smart-contract-security-best-practices',
        'algo-trading-strategies-crypto',
        'web3-wallet-types-comparison',
        'llm-enterprise-applications',
        'blockchain-supply-chain',
        'neo-bank-vs-traditional-bank',
        'generative-ai-product-development',
        'rag-vs-fine-tuning',
    ];

    const staticPages = [
        { path: '', priority: 1.0, changeFrequency: 'weekly' },
        { path: '/about-us', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/contact-us', priority: 0.8, changeFrequency: 'monthly' },
        { path: '/services', priority: 0.9, changeFrequency: 'monthly' },
        { path: '/blog', priority: 0.7, changeFrequency: 'weekly' },
        { path: '/careers', priority: 0.5, changeFrequency: 'monthly' },
        { path: '/privacy-policy', priority: 0.3, changeFrequency: 'yearly' },
        { path: '/terms-and-conditions', priority: 0.3, changeFrequency: 'yearly' },
    ];

    return [
        ...staticPages.map(({ path, priority, changeFrequency }) => ({
            url: `${baseUrl}${path}`,
            lastModified: now,
            changeFrequency,
            priority,
        })),
        ...services.map((slug) => ({
            url: `${baseUrl}/services/${slug}`,
            lastModified: now,
            changeFrequency: 'monthly',
            priority: 0.9,
        })),
        ...solutions.map((slug) => ({
            url: `${baseUrl}/solutions/${slug}`,
            lastModified: now,
            changeFrequency: 'monthly',
            priority: 0.85,
        })),
        ...blogPosts.map((slug) => ({
            url: `${baseUrl}/blog/${slug}`,
            lastModified: now,
            changeFrequency: 'yearly',
            priority: 0.6,
        })),
    ];
}
