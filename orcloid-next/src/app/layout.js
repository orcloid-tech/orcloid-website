import { Instrument_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import { Toaster } from 'react-hot-toast';
import SmoothScroll from '@/components/SmoothScroll';
import SceneCanvas from '@/components/fx/SceneCanvas';
import Cursor from '@/components/fx/Cursor';
import 'lenis/dist/lenis.css';
import './globals.css';
import './brand.css';
import './fx.css';

// Instrument Sans for headings and body, Instrument Serif (italic) for accent words,
// JetBrains Mono for small labels and index numbers.
const sans = Instrument_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

const serif = Instrument_Serif({
  subsets: ['latin'],
  variable: '--font-serif',
  weight: '400',
  style: ['normal', 'italic'],
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  weight: ['400', '500'],
  display: 'swap',
});

// Runs before paint: applies the saved theme (no flash) and turns on entrance animations
// only when the visitor has not asked for reduced motion.
const bootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('orcloid-theme');if(t!=='dark'&&t!=='light'){t='light';}d.setAttribute('data-theme',t);if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('o-motion');if(sessionStorage.getItem('orcloid-intro')){d.classList.add('o-seen');}}}catch(e){}})();`;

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
    images: [{ url: "/brand/og-image.jpg", width: 1200, height: 630, alt: "Orcloid Technologies" }],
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
    <html lang="en" data-theme="light" suppressHydrationWarning className={`${sans.variable} ${serif.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`html.o-motion [data-reveal],html.o-motion [data-split],html.o-motion [data-clip]{visibility:visible!important;opacity:1!important}`}</style>
        </noscript>
      </head>
      <body>
        <SmoothScroll />
        <SceneCanvas />
        <Cursor />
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
