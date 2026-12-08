import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  // vecchi indirizzi della pagina Partite
  async redirects() {
    return [
      { source: "/partite", has: [{ type: "query", key: "vista", value: "classifica" }], destination: "/classifica", permanent: true },
      { source: "/partite", destination: "/calendario", permanent: true },
    ];
  },
};

export default nextConfig;
