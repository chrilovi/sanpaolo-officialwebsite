import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ASD Atletico San Paolo",
    short_name: "San Paolo",
    description: "Sito ufficiale dell’ASD Atletico San Paolo di Solarino (SR)",
    start_url: "/",
    display: "standalone",
    background_color: "#04123A",
    theme_color: "#04123A",
    lang: "it",
    icons: [
      { src: "/icona-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icona-512.png", sizes: "512x512", type: "image/png" },
      { src: "/img/stemmi/san-paolo.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
