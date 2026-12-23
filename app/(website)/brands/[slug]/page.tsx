import { ArrowLabel } from "@/components/arrow-icon";
import { getLocale } from "@/server/locale";
import { translator, localizeRecord } from "@/lib/i18n";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { db } from "@/lib/db";
import { PageHeading, Photo, Empty } from "@/components/ui";
import { ProductCard } from "@/components/product-card";
import { metadata, StructuredData, breadcrumb } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
const otherBrandsTitle = "Boshqa brendlar";
const otherBrandsSummary = "Keks va biskvitlar assortimenti.";

async function get(slug: string) {
  return localizeRecord(
    await db.brand.findFirst({ where: { slug, isActive: true } }),
    await getLocale(),
  );
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    b = await get(slug);
  if (!b) return {};
  if (slug === "comfi")
    return metadata(otherBrandsTitle, otherBrandsSummary, `/brands/${slug}`);
  return metadata(
    b.seoTitle || b.name,
    b.seoDescription || b.shortDescription,
    `/brands/${slug}`,
    b.heroImage,
  );
}
export default async function BrandDetail({ params }: Props) {
  const locale = await getLocale();
  const t = translator(locale);
  const { slug } = await params,
    b = await get(slug);
  if (!b) notFound();
  const isOtherBrands = b.slug === "comfi";
  const name = isOtherBrands ? t(otherBrandsTitle) : b.name;
  const products = await db.product.findMany({
    where: { brandId: b.id, isActive: true },
    include: { brand: true },
    orderBy: { sortOrder: "asc" },
  });
  const lifestyle = Array.isArray(b.lifestyleImages)
    ? b.lifestyleImages.filter(
        (v): v is { url: string; alt: string } =>
          !!v &&
          typeof v === "object" &&
          !Array.isArray(v) &&
          typeof v.url === "string" &&
          typeof v.alt === "string",
      )
    : [];
  return (
    <div
      style={
        {
          "--brand": b.brandColor,
          "--brand-soft": b.secondaryColor,
        } as CSSProperties
      }
    >
      <section className="inner-page">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label={t("Sahifa yo‘li")}>
            <a href="/brands">{t("Brendlar")}</a>
            <span>/</span>
            <span>{name}</span>
          </nav>
          <div className="detail-grid">
            <div>
              {!isOtherBrands && b.logo && (
                <Photo
                  src={b.logo}
                  alt={`${b.name} logosi`}
                  className="brand-logo"
                />
              )}
              <PageHeading
                eyebrow={isOtherBrands ? undefined : t("COMFI FOODS brendi")}
                title={name}
                body={
                  isOtherBrands ? t(otherBrandsSummary) : b.shortDescription
                }
              />
              {!isOtherBrands && <p className="prose">{b.description}</p>}
              <div className="cta">
                <a className="btn" href={`/products?brand=${b.slug}`}>
                  <ArrowLabel>{t("Mahsulotlar ↗")}</ArrowLabel>
                </a>
                {b.websiteUrl && (
                  <a
                    className="btn b2"
                    href={b.websiteUrl}
                    rel="noopener"
                    target="_blank"
                  >
                    <ArrowLabel>{t("Brend sayti ↗")}</ArrowLabel>
                  </a>
                )}
                {b.instagramUrl && (
                  <a
                    href={b.instagramUrl}
                    className="btn b2"
                    target="_blank"
                    rel="noopener"
                  >
                    <ArrowLabel>{t("Instagram ↗")}</ArrowLabel>
                  </a>
                )}
              </div>
            </div>
            {isOtherBrands ? (
              <div
                className="detail-image other-brands-visual u"
                aria-hidden="true"
              >
                {name}
              </div>
            ) : (
              <Photo
                src={b.heroImage}
                alt={b.imageAlt}
                className="detail-image"
                priority
              />
            )}
          </div>
          {lifestyle.length > 0 && (
            <div className="lifestyle-grid">
              {lifestyle.map((img) => (
                <Photo key={img.url} src={img.url} alt={img.alt} />
              ))}
            </div>
          )}
        </div>
      </section>
      <section>
        <div className="wrap">
          <h2 className="u section-title">
            {isOtherBrands
              ? t("Boshqa brendlar mahsulotlari")
              : t("{name} mahsulotlari", { name })}
          </h2>
          {products.length ? (
            <div className="product-grid">
              {products.map((p) => (
                <ProductCard product={p} key={p.id} />
              ))}
            </div>
          ) : (
            <Empty
              linkLabel={t("Biz bilan bog‘laning")}
              message={t("Bu brend mahsulotlari hali qo‘shilmagan.")}
            />
          )}
        </div>
      </section>
      <StructuredData
        data={breadcrumb([
          { name: t("Bosh sahifa"), path: "/" },
          { name: t("Brendlar"), path: "/brands" },
          { name, path: `/brands/${b.slug}` },
        ])}
      />
    </div>
  );
}
