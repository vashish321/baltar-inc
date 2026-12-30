import { MOVED, PAST_WORK, WEB_DESIGN } from './lib/toronto-media-moved.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  // Lets the redirects below match an address with or without a final slash in one step. The last redirect tidies all other slashes.
  skipTrailingSlashRedirect: true,
  // The homepage links need to know when this is a preview (see lib/toronto-media-moved.mjs).
  env: {
    NEXT_PUBLIC_VERCEL_ENV: process.env.VERCEL_ENV ?? '',
    // Saved in Vercel as WEB3FORMS_KEY. The browser needs it, and Web3Forms means it to be public (see lib/web3forms.js).
    NEXT_PUBLIC_WEB3FORMS_KEY: process.env.WEB3FORMS_KEY ?? '',
  },
  images: {
    remotePatterns: [
      // Only hosts the pages really use. A wildcard lets anyone resize their own pictures on this site's allowance.
      { protocol: 'https', hostname: 'images.unsplash.com' },
    ],
  },
  async redirects() {
    return [
      ...MOVED,
      ['/true-cost-index', '/'],
      // Old addresses Google still has on file.
      ['/technologies/toronto-media-inc/pricing', WEB_DESIGN],
      ['/technologies/toronto-media-inc/portfolio', PAST_WORK],
      ['/technologies/toronto-media-inc/contact', WEB_DESIGN],
      ['/technologies/toronto-media-inc', WEB_DESIGN],
      ['/consulting/baltar-engineering', '/baltar-engineering'],
      ['/fashion/vr', '/vr'],
      ['/sip-and-savour', '/savour-and-sip'],
      // Savour & Sip was cut down to three pages.
      ['/savour-and-sip/about', '/savour-and-sip'],
      ['/savour-and-sip/services', '/savour-and-sip/events'],
      ['/savour-and-sip/pricing', '/savour-and-sip/events'],
      // Frontend Media became part of Toronto Media, now Workloop.
      ['/frontend-web-design/portfolio', PAST_WORK],
      ['/frontend-web-design/services', WEB_DESIGN],
      ['/frontend-web-design/pricing', WEB_DESIGN],
      ['/frontend-web-design/faq', WEB_DESIGN],
      ['/frontend-web-design/:path*', WEB_DESIGN],
      ['/frontend-web-design-contact-us', WEB_DESIGN],
      ['/frontend-web-design-comingsoon', WEB_DESIGN],
    ]
      .flatMap(([source, destination]) => [source, ...(source.includes(':') ? [] : [`${source}/`])].map((from) => ({
        source: from, destination, statusCode: 301,
      })))
      .concat({ source: '/:path+/', destination: '/:path+', permanent: true });
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
          // Report-only CSP first so inline Next.js scripts, Web3Forms, Unsplash, and Pexels stay unbroken while violations are observed.
          {
            key: 'Content-Security-Policy-Report-Only',
            value:
              "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob: https://images.unsplash.com; media-src 'self' https://videos.pexels.com; connect-src 'self' https://api.web3forms.com https://baltar-inc-1.onrender.com; frame-ancestors 'self'; base-uri 'self'; form-action 'self' https://api.web3forms.com mailto:",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
