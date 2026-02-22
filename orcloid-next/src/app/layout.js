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
  title: 'ORCLOID — Engineering Intelligence | Blockchain Development Company',
  description: 'ORCLOID is a globally trusted blockchain development company offering dApps, smart contracts, DeFi, NFTs, and enterprise blockchain solutions.',
  keywords: 'ORCLOID, Blockchain Development, Smart Contracts, dApps, DeFi, NFT, Web3, AI, Crypto',
  icons: {
    icon: '/orcloid-logo.png',
    shortcut: '/orcloid-logo.png',
    apple: '/orcloid-logo.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${outfit.variable} ${spaceGrotesk.variable}`}>
      <body>{children}</body>
    </html>
  );
}
