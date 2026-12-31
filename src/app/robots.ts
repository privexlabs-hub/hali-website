import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site-config";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/check-email", "/sign-in", "/sign-up", "/reset-password"] },
    sitemap: siteConfig.url + "/sitemap.xml",
  };
}
