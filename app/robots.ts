import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
export const dynamic = "force-dynamic";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: process.env.DEMO_MODE === "true" ? undefined : "/",
      disallow:
        process.env.DEMO_MODE === "true" ? "/" : ["/admin", "/api", "/media"],
    },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
