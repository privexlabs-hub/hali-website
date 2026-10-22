import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

const PATHS = ["/", "/legal/privacy", "/legal/cookies", "/legal/terms", "/legal/dpa", "/sign-in", "/sign-up"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((p) => ({ url: siteConfig.url + p }));
}
