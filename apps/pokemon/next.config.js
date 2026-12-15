const BERRIES_URL = process.env.BERRIES_URL ?? "http://localhost:3001";

/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      {
        source: "/berries",
        destination: `${BERRIES_URL}/berries`,
      },
      {
        source: "/berries/:path+",
        destination: `${BERRIES_URL}/berries/:path+`,
      },
    ];
  },
};

export default nextConfig;
