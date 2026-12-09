import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 85] },
  // vecchi indirizzi della pagina Partite
  async redirects() {
    return [
      // il vecchio indirizzo di Vercel porta al dominio del club (così Google indicizza un solo sito)
      { source: "/:path*", has: [{ type: "host", value: "sanpaolo-officialwebsite.vercel.app" }], destination: "https://asdatleticosanpaolo.it/:path*", permanent: true },
      { source: "/squadra", destination: "/rosa", permanent: true },
      { source: "/partite", has: [{ type: "query", key: "vista", value: "classifica" }], destination: "/classifica", permanent: true },
      { source: "/partite", destination: "/calendario", permanent: true },
    ];
  },
};

export default nextConfig;
