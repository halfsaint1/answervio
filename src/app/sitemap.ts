import type { MetadataRoute } from "next";
import { SITE_URL } from "@/content/site";
import { trades } from "@/content/trades";
import { publishedArticles } from "@/content/resources";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: "/", priority: 1 },
    { path: "/how-it-works", priority: 0.9 },
    { path: "/features", priority: 0.9 },
    { path: "/solutions", priority: 0.8 },
    ...trades.map((t) => ({ path: `/solutions/${t.slug}`, priority: 0.8 })),
    { path: "/pricing", priority: 0.7 },
    { path: "/faq", priority: 0.7 },
    { path: "/contact", priority: 0.6 },
    { path: "/resources", priority: 0.5 },
    ...publishedArticles.map((a) => ({ path: `/resources/${a.slug}`, priority: 0.5 })),
    { path: "/privacy", priority: 0.2 },
    { path: "/terms", priority: 0.2 },
    { path: "/cookies", priority: 0.2 },
  ];
  return pages.map((p) => ({ url: `${SITE_URL}${p.path === "/" ? "" : p.path}`, priority: p.priority }));
}
