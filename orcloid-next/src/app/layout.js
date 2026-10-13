import { Plus_Jakarta_Sans, Inter } from 'next/font/google';
import Script from 'next/script';
import { Toaster } from 'react-hot-toast';
import './globals.css';

// Headings: Plus Jakarta Sans. Body text: Inter. Everything reads these two CSS variables.
const display = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const body = Inter({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL("https://orcloid.com"),
  title: {
    default: "AI Development Company Delivering Intelligent Business Solutions",
    template: "%s | Orcloid Technologies",
  },
  description:
    "ORCLOID is a trusted AI development company delivering AI solutions for fintech and enterprises to streamline workflows and boost efficiency.",
  keywords: [
    "Orcloid",
    "Orcloid Technologies",
    "AI Development Company",
    "AI Agent Development",
    "Blockchain Development Company",
    "Crypto Exchange Development",
    "DeFi Development",
    "LLM Development",
    "Web3 Development",
    "Generative AI Development",
    "Smart Contract Development",
    "Neo Bank Development",
    "Algo Trading Software",
    "AI Company India",
  ],
  openGraph: {
    title: "AI Development Company Delivering Intelligent Business Solutions",
    description:
      "ORCLOID is a trusted AI development company delivering AI solutions for fintech and enterprises to streamline workflows and boost efficiency.",
    url: "https://orcloid.com",
    siteName: "Orcloid Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Orcloid Technologies – AI Development Company",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Development Company Delivering Intelligent Business Solutions",
    description:
      "ORCLOID is a trusted AI development company delivering AI solutions for fintech and enterprises to streamline workflows and boost efficiency.",
    images: ["/og-image.png"],
  },
  verification: {
    google: "y0EyE9BRwwHJwujaba2LTZ1aq2Q5W72WWw0XTBNzjMQ",
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/orcloid-icon.png",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" className={`${display.variable} ${body.variable}`}>
      <body>
        {/* Google Analytics */}
        <Script
          strategy="afterInteractive"
          src={`https://www.googletagmanager.com/gtag/js?id=${process.env.NEXT_PUBLIC_GA_ID}`}
        />
        <Script
          id="google-analytics"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${process.env.NEXT_PUBLIC_GA_ID}', {
                page_path: window.location.pathname,
              });
            `,
          }}
        />
        <Toaster position="bottom-right" toastOptions={{ style: { background: 'var(--bg-surface)', color: 'var(--white)', border: '1px solid var(--glass-border)' } }} />
        {children}
        <Script
          id="organization-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Orcloid Technologies",
              url: "https://orcloid.com",
              logo: "https://orcloid.com/orcloid-emblem.png",
              description: "ORCLOID is a technology company specialising in AI development, blockchain development, crypto exchange solutions, DeFi protocols, and fintech products.",
              contactPoint: {
                "@type": "ContactPoint",
                email: "hello@orcloid.com",
                contactType: "customer service",
                availableLanguage: "English"
              },
              sameAs: [
                "https://www.linkedin.com/company/orcloid",
                "https://x.com/orcloid",
                "https://www.instagram.com/orcloid"
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "Technology Development Services",
                itemListElement: [
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "AI Agent Development", url: "https://orcloid.com/services/ai-agent-development-company" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Blockchain Development", url: "https://orcloid.com/services/blockchain-development-company" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Crypto Exchange Development", url: "https://orcloid.com/services/cryptocurrency-exchange-development-company" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "DeFi Development", url: "https://orcloid.com/services/defi-development" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "LLM Development", url: "https://orcloid.com/services/llm-development" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Generative AI Development", url: "https://orcloid.com/services/generative-ai-development" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "White Label Crypto Exchange", url: "https://orcloid.com/solutions/white-label-crypto-exchange" } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Neo Bank App Development", url: "https://orcloid.com/solutions/neo-bank-app" } }
                ]
              }
            }),
          }}
        />
        <Script
          id="website-schema"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "Orcloid Technologies",
              url: "https://orcloid.com",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://orcloid.com/blog?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            }),
          }}
        />
      </body>
    </html>
  );
}
