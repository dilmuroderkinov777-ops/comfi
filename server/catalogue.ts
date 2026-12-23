import { Prisma } from "@/generated/prisma/client";
import { db } from "@/lib/db";
export type Query = Record<string, string | string[] | undefined>;
export function value(q: Query, key: string) {
  const v = q[key];
  return typeof v === "string" ? v : "";
}
export function catalogueWhere(q: Query): Prisma.ProductWhereInput {
  return {
    isActive: true,
    brand: { isActive: true },
    ...(value(q, "brand")
      ? { brand: { isActive: true, slug: value(q, "brand") } }
      : {}),
  };
}
export const publicProductInclude = {
  brand: true,
  category: true,
  variants: true,
} satisfies Prisma.ProductInclude;
export async function catalogue(q: Query) {
  const where = catalogueWhere(q),
    page = Math.max(1, Math.min(10000, Number.parseInt(value(q, "page")) || 1));
  const [products, total] = await Promise.all([
    db.product.findMany({
      where,
      include: publicProductInclude,
      orderBy: [{ sortOrder: "asc" }, { id: "asc" }],
      take: 12,
      skip: (page - 1) * 12,
    }),
    db.product.count({ where }),
  ]);
  return { products, total, page, pages: Math.ceil(total / 12) };
}
export async function filterOptions() {
  const brands = await db.brand.findMany({
    where: { isActive: true },
    orderBy: { sortOrder: "asc" },
  });
  return { brands };
}
export async function content(key: string) {
  return db.siteContent.findUnique({ where: { key } });
}
export const newsWhere = (): Prisma.NewsWhereInput => ({
  status: "PUBLISHED",
  publishedAt: { lte: new Date() },
});



