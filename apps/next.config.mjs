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
    return [{ source: '/true-cost-index', destination: '/', permanent: true }];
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
