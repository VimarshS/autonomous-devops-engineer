/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/v1/auth/:path*',
        destination: `${process.env.NEXT_PUBLIC_API_URL}/api/v1/auth/:path*`,
      },
    ];
  },
};

export default nextConfig;