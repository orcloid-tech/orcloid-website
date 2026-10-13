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
    "AI Company India",
    "Blockchain Development Company",
    "Web3 Development",
  ],
  openGraph: {
    title: "AI Development Company Delivering Intelligent Business Solutions",
    description:
      "ORCLOID is a trusted AI development company delivering AI solutions for fintech and enterprises to streamline workflows and boost efficiency.",
    url: "https://orcloid.com",
    siteName: "Orcloid Technologies",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/orcloid-icon.png",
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
              sameAs: [
                "https://www.linkedin.com/company/orcloid",
                "https://x.com/orcloid",
                "https://www.instagram.com/orcloid"
              ]
            }),
          }}
        />
      </body>
    </html>
  );
}
