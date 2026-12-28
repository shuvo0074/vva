import type { Metadata } from "next";
import { SITE } from "@/data/site";

const OG = { url: "/og.png", width: 1200, height: 630, alt: "Visionaries Virtual Aid: we run the work and build the software" };

export function pageMeta(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: SITE.name, type: "website", locale: "en_US", images: [OG] },
    twitter: { card: "summary_large_image", title, description, images: [OG.url] },
  };
}

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, n) => ({ "@type": "ListItem", position: n + 1, name: i.name, item: SITE.url + i.path })),
  };
}
