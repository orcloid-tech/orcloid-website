const isProd = process.env.NODE_ENV === 'production';

// Content-Security-Policy.
// The site only loads Google Analytics from outside; fonts are self-hosted by next/font.
// 'unsafe-inline' is needed because Next.js, styled-jsx and the analytics snippet inject inline code.
// The development server needs 'unsafe-eval' and websockets for hot reload, so the strict
// policy is applied to the production build only.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://www.google-analytics.com https://www.googletagmanager.com",
  "font-src 'self' data:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://stats.g.doubleclick.net",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  'upgrade-insecure-requests',
].join('; ');

const securityHeaders = [
  // force HTTPS for a year, including subdomains
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  // stop other sites from putting this site in a frame (clickjacking)
  { key: 'X-Frame-Options', value: 'DENY' },
  // stop browsers from guessing file types
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // send only the site name, not the full address, when linking to other sites
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  // switch off browser features the site does not use
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  },
  ...(isProd ? [{ key: 'Content-Security-Policy', value: csp }] : []),
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  // do not advertise the framework in every response
  poweredByHeader: false,

  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
