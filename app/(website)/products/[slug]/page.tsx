import { ArrowLabel } from "@/components/arrow-icon";
import { getLocale } from "@/server/locale";
import { translator, localizeRecord } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { PageHeading } from "@/components/ui";
import { ProductGallery } from "@/components/product-gallery";
import { ProductCard } from "@/components/product-card";
import { metadata, StructuredData, breadcrumb } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
async function get(slug: string) {
  const record = await db.product.findFirst({
    where: { slug, isActive: true, brand: { isActive: true } },
    include: {
      brand: true,
      category: true,
      variants: true,
      images: { orderBy: { sortOrder: "asc" } },
      specification: true,
      relatedProducts: {
        where: { isActive: true, brand: { isActive: true } },
        include: { brand: true },
      },
    },
  });
  return localizeRecord(record, await getLocale());
}
export async function generateMetadata({ params }: Props) {
  const p = await get((await params).slug);
  return p
    ? metadata(
        p.seoTitle || p.name,
        p.seoDescription || p.shortDescription,
        `/products/${p.slug}`,
        p.featuredImage,
      )
    : {};
}
export default async function Product({ params }: Props) {
  const locale = await getLocale();
  const t = translator(locale);
  const p = await get((await params).slug);
  if (!p) notFound();
  const related = p.relatedProducts.length
    ? p.relatedProducts
    : await db.product.findMany({
        where: {
          brandId: p.brandId,
          id: { not: p.id },
          isActive: true,
          brand: { isActive: true },
        },
        include: { brand: true },
        take: 4,
      });
  const spec = p.specification;
  const images = [
    { imageUrl: p.featuredImage, altText: p.imageAlt },
    ...p.images.filter((i) => i.imageUrl !== p.featuredImage),
  ];
  const labels: Record<string, string> = {
    ingredients: "Tarkib",
    storageConditions: "Saqlash sharoiti",
    countryOfOrigin: "Ishlab chiqarilgan mamlakat",
    packagingType: "Qadoq turi",
    cartonQuantity: "Qutidagi miqdor",
    cartonDimensions: "Quti o‘lchami",
    grossWeight: "Brutto og‘irlik",
  };
  const specRows = spec
    ? Object.entries(labels)
        .map(([key, label]) => ({
          label: t(label),
          value: spec[key as keyof typeof spec],
        }))
        .filter((v) => typeof v.value === "string" && v.value)
    : [];
  return (
    <>
      <section className="inner-page">
        <div className="wrap">
          <nav className="breadcrumbs" aria-label={t("Sahifa yo‘li")}>
            <a href="/products">{t("Katalog")}</a>
            <span>/</span>
            <a href={`/brands/${p.brand.slug}`}>{p.brand.name}</a>
            <span>/</span>
            <span>{p.name}</span>
          </nav>
          <div className="detail-grid">
            <ProductGallery images={images} />
            <div>
              <PageHeading title={p.name} body={p.shortDescription} />
              <p className="prose">{p.description}</p>
              <a
                href={`/partners?product=${encodeURIComponent(p.name)}`}
                className="btn"
              >
                <ArrowLabel>{t("Distribyutorlik so‘rovi ↗")}</ArrowLabel>
              </a>
              {p.specificationFile && (
                <a
                  className="btn b2 download"
                  href={p.specificationFile}
                  download
                >
                  <ArrowLabel>{t("Mahsulot hujjati ↓")}</ArrowLabel>
                </a>
              )}
            </div>
          </div>
          <div className="spec-grid">
            <div className="spec-panel">
              <h2 className="u">{t("Mahsulot tafsilotlari")}</h2>
              {specRows.length ||
              (spec?.additional &&
                typeof spec.additional === "object" &&
                Object.keys(spec.additional).length) ? (
                <dl>
                  {specRows.map(({ label, value }) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{String(value)}</dd>
                    </div>
                  ))}
                  {spec &&
                    typeof spec.additional === "object" &&
                    spec.additional &&
                    !Array.isArray(spec.additional) &&
                    Object.entries(spec.additional).map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{String(v)}</dd>
                      </div>
                    ))}
                </dl>
              ) : (
                <p>{t("Ma’lumot hali kiritilmagan.")}</p>
              )}
            </div>
          </div>
          {p.variants.length > 0 && (
            <div className="table-wrap">
              <table>
                <caption>{t("Variantlar va qadoqlash")}</caption>
                <thead>
                  <tr>
                    <th>{t("Og‘irlik")}</th>
                    <th>{t("Qadoq")}</th>
                    <th>{t("Saqlash muddati")}</th>
                  </tr>
                </thead>
                <tbody>
                  {p.variants.map((v) => (
                    <tr key={v.id}>
                      <td>
                        {v.weight} {t(v.weightUnit)}
                      </td>
                      <td>{t(v.packageType)}</td>
                      <td>{t(v.shelfLife || "—")}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>
      {related.length > 0 && (
        <section>
          <div className="wrap">
            <h2 className="u section-title">{t("Yana kashf eting")}</h2>
            <div className="product-grid">
              {related.map((r) => (
                <ProductCard product={r} key={r.id} />
              ))}
            </div>
          </div>
        </section>
      )}
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: p.name,
          description: p.shortDescription,
          image: p.featuredImage,
          brand: { "@type": "Brand", name: p.brand.name },
          category: p.category.name,
        }}
      />
      <StructuredData
        data={breadcrumb([
          { name: t("Bosh sahifa"), path: "/" },
          { name: t("Katalog"), path: "/products" },
          { name: p.name, path: `/products/${p.slug}` },
        ])}
      />
    </>
  );
}
