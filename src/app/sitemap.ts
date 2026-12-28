import type { MetadataRoute } from "next";
import { SERVICES } from "@/data/services";
import { SITE } from "@/data/site";
import { WORK } from "@/data/work";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/services",
    ...SERVICES.map((s) => `/services/${s.slug}`),
    "/work",
    ...WORK.map((p) => `/work/${p.slug}`),
    "/about",
    "/contact",
  ].map((path) => ({ url: SITE.url + path }));
}
