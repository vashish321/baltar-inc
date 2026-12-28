import { MOVED, PAST_WORK, WEB_DESIGN } from './lib/toronto-media-moved.mjs';

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
      {
        protocol: 'http',
        hostname: '**',
      },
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
      ['/fashion/le-mode-co', '/le-mode-co'],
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
    ].map(([source, destination]) => ({ source, destination, statusCode: 301 }));
  },
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'https://baltar-inc-1.onrender.com/api/:path*',
      },
    ];
  },
};

export default nextConfig;
