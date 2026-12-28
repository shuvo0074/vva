import type { MetadataRoute } from "next";
import { DIVISIONS } from "@/data/divisions";
import { ARTICLES } from "@/data/general";
import { SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { ALL_WORK } from "@/data/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/services",
    ...DIVISIONS.map((d) => `/services/${d.id}`),
    ...SERVICES.map((s) => `/services/${s.slug}`),
    "/industries",
    "/work",
    ...ALL_WORK.map((p) => `/work/${p.slug}`),
    "/how-we-work",
    "/pricing",
    "/about",
    "/insights",
    ...ARTICLES.map((a) => `/insights/${a.slug}`),
    "/contact",
    "/book",
    "/start",
    ...DIVISIONS.map((d) => `/start/${d.id}`),
    "/privacy",
    "/cookies",
    "/terms",
  ].map((path) => ({ url: SITE.url + path }));
}
