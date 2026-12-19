import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { publishedArticles } from "@/content/resources";
import { comparisons } from "@/content/comparisons";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/how-it-works", priority: 0.9 },
    { path: "/features", priority: 0.9 },
    { path: "/pricing", priority: 0.9 },
    ...comparisons.map((c) => ({ path: `/compare/${c.slug}`, priority: 0.8 })),
    { path: "/faq", priority: 0.7 },
    { path: "/resources", priority: 0.7 },
    ...publishedArticles.map((a) => ({ path: `/resources/${a.slug}`, priority: 0.7 })),
    { path: "/contact", priority: 0.6 },
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
    { path: "/cookies", priority: 0.2 },
  ];
  const lastModified = new Date();
  return pages.map((p) => ({ url: `${SITE_URL}${p.path === "/" ? "" : p.path}`, lastModified, priority: p.priority }));
}
