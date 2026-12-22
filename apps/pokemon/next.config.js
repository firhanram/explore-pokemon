const BERRIES_URL = process.env.BERRIES_URL ?? "http://localhost:3001";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  cacheComponents: true,
  images: {
    remotePatterns: [
      new URL(
        "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/**",
      ),
    ],
  },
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
