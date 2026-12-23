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
      ['/true-cost-index', '/'],
      // Savour & Sip was cut down to three pages.
      ['/savour-and-sip/about', '/savour-and-sip'],
      ['/savour-and-sip/services', '/savour-and-sip/events'],
      ['/savour-and-sip/pricing', '/savour-and-sip/events'],
      // Frontend Media is now part of Toronto Media.
      ['/frontend-web-design/portfolio', '/toronto-media-inc/past-work'],
      ['/frontend-web-design/services', '/toronto-media-inc/services'],
      ['/frontend-web-design/pricing', '/toronto-media-inc/services'],
      ['/frontend-web-design/faq', '/toronto-media-inc/services'],
      ['/frontend-web-design/:path*', '/toronto-media-inc'],
      ['/frontend-web-design-contact-us', '/toronto-media-inc'],
      ['/frontend-web-design-comingsoon', '/toronto-media-inc'],
    ].map(([source, destination]) => ({ source, destination, permanent: true }));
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
