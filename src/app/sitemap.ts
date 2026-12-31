import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";
import { categories, getPublishedPrompts } from "@/lib/prompts";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPaths = [
    "/",
    "/prompts",
    "/categories",
    "/search",
    "/about",
    "/contact",
    "/privacy-policy",
    "/terms",
    "/disclaimer",
    "/cookie-policy",
  ];
  const promptPaths = getPublishedPrompts().map((p) => `/prompts/${p.slug}`);
  const categoryPaths = categories.map((c) => `/categories/${c.slug}`);
  return [...staticPaths, ...categoryPaths, ...promptPaths].map((p) => ({ url: siteConfig.url + p }));
}
