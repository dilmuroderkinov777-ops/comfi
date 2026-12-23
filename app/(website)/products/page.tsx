import { ArrowLabel } from "@/components/arrow-icon";
import { getLocale } from "@/server/locale";
import { translator, localizeRecord, productCount } from "@/lib/i18n";
import { Suspense } from "react";
import {
  catalogue,
  filterOptions,
  value,
  type Query,
} from "@/server/catalogue";
import { PageHeading, Empty } from "@/components/ui";
import { ProductCard } from "@/components/product-card";
import { CatalogueFilters } from "@/components/catalogue-filters";
import { metadata } from "@/lib/seo";
export const generateMetadata = () =>
  metadata(
    "Mahsulot katalogi",
    "COMFI FOODS mahsulotlarini brendi bo‘yicha toping.",
    "/products",
  );
export default async function Products({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const locale = await getLocale();
  const t = translator(locale);
  const q = await searchParams,
    [result, options] = await Promise.all([catalogue(q), filterOptions()]);
  function href(page: number) {
    const params = new URLSearchParams();
    if (value(q, "brand")) params.set("brand", value(q, "brand"));
    params.set("page", String(page));
    return `/products?${params}`;
  }
  return (
    <section className="inner-page">
      <div className="wrap">
        <PageHeading
          eyebrow={t("COMFI katalogi")}
          title={t("O‘zingiz yoqtirgan lazzatni toping")}
          body={t(
            "Brendlar va mahsulotlarni kashf eting. Hamkorlik uchun bizga murojaat qiling.",
          )}
        />
        <Suspense>
          <CatalogueFilters {...options} activeBrand={value(q, "brand")} />
        </Suspense>
        <div className="catalogue-summary" aria-live="polite">
          <p>{productCount(result.total, locale)}</p>
          <span>
            {result.total > 0
              ? t("{page} / {pages} sahifa", {
                  page: result.page,
                  pages: result.pages,
                })
              : ""}
          </span>
        </div>
        {result.products.length ? (
          <div className="product-grid">
            {result.products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <Empty
            linkLabel={t("Biz bilan bog‘laning")}
            message={t("Ushbu filtrlarga mos mahsulot topilmadi.")}
          />
        )}
        {result.pages > 1 && (
          <nav className="pagination" aria-label={t("Katalog sahifalari")}>
            {result.page > 1 && (
              <a href={href(result.page - 1)}><ArrowLabel>{t("← Oldingi")}</ArrowLabel></a>
            )}
            <span aria-current="page">{result.page}</span>
            {result.page < result.pages && (
              <a href={href(result.page + 1)}><ArrowLabel>{t("Keyingi →")}</ArrowLabel></a>
            )}
          </nav>
        )}
      </div>
    </section>
  );
}
