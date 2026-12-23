import type { MetadataRoute } from "next";
import { db } from "@/lib/db";
import { siteUrl } from "@/lib/seo";
export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [brands, products, news] = await Promise.all([
    db.brand.findMany({
      where: { isActive: true },
      select: { slug: true, updatedAt: true },
    }),
    db.product.findMany({
      where: { isActive: true, brand: { isActive: true } },
      select: { slug: true, updatedAt: true },
    }),
    db.news.findMany({
      where: { status: "PUBLISHED", publishedAt: { lte: new Date() } },
      select: { slug: true, updatedAt: true },
    }),
  ]);
  return [
    ...[
      "",
      "/brands",
      "/products",
      "/manufacturing",
      "/partners",
      "/news",
      "/contact",
    ].map((p) => ({
      url: `${siteUrl()}${p}`,
      changeFrequency: "weekly" as const,
    })),
    ...[
      ["brands", brands],
      ["products", products],
      ["news", news],
    ].flatMap(([type, items]) =>
      (items as typeof brands).map((v) => ({
        url: `${siteUrl()}/${type}/${v.slug}`,
        lastModified: v.updatedAt,
      })),
    ),
  ];
}
