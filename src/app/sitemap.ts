import type { MetadataRoute } from "next";
import { caseStudies, industries, services, site } from "@/lib/content";
import { articles } from "@/lib/insights";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = ["", "/services", "/work", "/products/securetag", "/industries", "/about", "/careers", "/insights", "/contact", "/privacy", "/terms"];
  const paths = [
    ...staticPaths,
    ...services.map((s) => `/services/${s.slug}`),
    ...caseStudies.map((c) => `/work/${c.slug}`),
    ...industries.map((i) => `/industries/${i.slug}`),
    ...articles.map((a) => `/insights/${a.slug}`),
  ];
  return paths.map((p) => ({
    url: `${site.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.split("/").length > 2 ? 0.6 : 0.8,
  }));
}
