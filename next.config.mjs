/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // o Dockerfile pede o servidor enxuto (standalone); fora dele, `npm start` segue normal
  output: process.env.NEXT_OUTPUT === "standalone" ? "standalone" : undefined,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
};

export default nextConfig;
