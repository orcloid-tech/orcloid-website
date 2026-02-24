import { Outfit, Space_Grotesk } from 'next/font/google';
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
  title: 'ORCLOID — Engineering Intelligence | Blockchain & AI Development Company',
  description: 'ORCLOID (Orcloid Technologies) is a globally trusted blockchain and AI development company offering dApps, smart contracts, enterprise blockchain, and AI product development solutions.',
  keywords: 'ORCLOID, Orcloid, Orcloid Technologies, Blockchain Development, AI Development, AI Products, Artificial Intelligence, Smart Contracts, dApps, DeFi, NFT, Web3, Crypto, Web3 Development, Enterprise Blockchain, Machine Learning',
  authors: [{ name: 'Orcloid Technologies' }],
  creator: 'Orcloid Technologies',
  publisher: 'Orcloid Technologies',
  openGraph: {
    title: 'ORCLOID — Engineering Intelligence',
    description: 'Globally trusted developer of blockchain applications and AI products, offering enterprise solutions, dApps, smart contracts, and custom AI development.',
    url: 'https://orcloid.com',
    siteName: 'ORCLOID',
    images: [
      {
        url: '/orcloid-logo.png',
        width: 1200,
        height: 630,
        alt: 'ORCLOID - Engineering Intelligence',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ORCLOID — Engineering Intelligence',
    description: 'Globally trusted developer of blockchain applications and AI products, offering enterprise solutions, dApps, smart contracts, and custom AI development.',
    creator: '@orcloid',
    images: ['/orcloid-logo.png'],
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
