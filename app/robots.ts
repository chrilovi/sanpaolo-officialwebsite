import type { MetadataRoute } from "next";
import { SITO } from "@/lib/seo";

// tutto il sito è pubblico, anche per i motori di ricerca basati su AI
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/api/"] }],
    sitemap: `${SITO}/sitemap.xml`,
    host: SITO,
  };
}
