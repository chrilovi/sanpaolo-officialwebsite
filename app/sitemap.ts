import type { MetadataRoute } from "next";
import { giocate } from "@/lib/dati";
import { SITO } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const oggi = new Date();
  const ultima = giocate.at(-1)?.data ? new Date(giocate.at(-1)!.data) : oggi;
  const pagine: MetadataRoute.Sitemap = [
    { url: SITO, lastModified: ultima, changeFrequency: "weekly", priority: 1 },
    { url: `${SITO}/calendario`, lastModified: ultima, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITO}/classifica`, lastModified: ultima, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITO}/rosa`, lastModified: oggi, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITO}/foto`, lastModified: ultima, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITO}/partner`, lastModified: oggi, changeFrequency: "monthly", priority: 0.6 },
  ];
  const partite: MetadataRoute.Sitemap = giocate.map((p) => ({
    url: `${SITO}/partite/${p.slug}`,
    lastModified: new Date(p.data),
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  return [...pagine, ...partite];
}
