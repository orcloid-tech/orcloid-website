import { Outfit, Space_Grotesk } from 'next/font/google';
import Script from 'next/script';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-display',
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
});

export const metadata = {
  metadataBase: new URL("https://orcloid.com"),
  title: {
    default: "Orcloid Technologies | AI & Blockchain Company",
    template: "%s | Orcloid Technologies",
  },
  description:
    "Orcloid Technologies is an AI-powered blockchain and Web3 development company based in India delivering scalable digital solutions.",
  keywords: [
    "Orcloid",
    "Orcloid Technologies",
    "AI Company India",
    "Blockchain Development Company",
    "Web3 Development",
  ],
  openGraph: {
    title: "Orcloid Technologies",
    description:
      "AI & Blockchain Solutions Company based in India.",
    url: "https://orcloid.com",
    siteName: "Orcloid Technologies",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="light" className={`${outfit.variable} ${spaceGrotesk.variable}`}>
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
              logo: "https://orcloid.com/logo.png",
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
