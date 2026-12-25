import type { MetadataRoute } from "next";
import { ALL_PAGES } from "@/content";
import { SITE, absoluteUrl, pagePath } from "@/lib/site";

// Статическая генерация нужна для output: 'export' (GitHub Pages).
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(SITE.contentUpdated);
  const home = { url: absoluteUrl("/"), lastModified, changeFrequency: "weekly" as const, priority: 1 };
  const hubs = ["/stati/", "/igry/"].map((p) => ({
    url: absoluteUrl(p),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  const pages = ALL_PAGES.filter((p) => !p.noindex).map((p) => ({
    url: absoluteUrl(pagePath(p.slug)),
    lastModified: new Date(p.updated ?? SITE.contentUpdated),
    changeFrequency: (p.isTrust ? "yearly" : "monthly") as "yearly" | "monthly",
    priority: p.isTrust ? 0.3 : p.group === "extra" ? 0.6 : 0.7,
  }));
  return [home, ...hubs, ...pages];
}
