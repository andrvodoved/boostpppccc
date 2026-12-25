import type { Metadata } from "next";
import type { PageData } from "@/content/types";
import { SITE, absoluteUrl, pagePath } from "./site";

export function buildPageMetadata(page: PageData): Metadata {
  const url = absoluteUrl(pagePath(page.slug));
  const image = absoluteUrl(page.image ? `/images/${page.image}.jpg` : SITE.defaultOg);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    robots: page.noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: page.isTrust ? "website" : "article",
      url,
      title: page.title,
      description: page.description,
      siteName: SITE.siteName,
      locale: SITE.locale,
      images: [{ url: image, width: 1280, height: 720, alt: page.h1 }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [image],
    },
  };
}

export function buildStaticMetadata(opts: {
  path: string;
  title: string;
  description: string;
  image?: string;
}): Metadata {
  const url = absoluteUrl(opts.path);
  const image = absoluteUrl(opts.image ?? SITE.defaultOg);
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: opts.title,
      description: opts.description,
      siteName: SITE.siteName,
      locale: SITE.locale,
      images: [{ url: image, width: 1280, height: 720, alt: opts.title }],
    },
    twitter: { card: "summary_large_image", title: opts.title, description: opts.description, images: [image] },
  };
}
