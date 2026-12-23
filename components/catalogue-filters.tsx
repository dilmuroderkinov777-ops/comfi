"use client";
import { useTranslations } from "@/components/locale-provider";

export function CatalogueFilters({
  brands,
  activeBrand,
}: {
  brands: { name: string; slug: string }[];
  activeBrand: string;
}) {
  const t = useTranslations();
  function filter(brand: string) {
    const next = new URLSearchParams();
    if (brand) next.set("brand", brand);
    window.location.assign(next.size ? `/products?${next}` : "/products");
  }
  return (
    <div className="catalogue-filters">
      <div
        id="filter-brand"
        className="brand-filter-buttons"
        role="group"
        aria-label={t("Brend bo‘yicha tanlash")}
      >
        {[{ name: t("Barchasi"), slug: "" }, ...brands].map((brand) => (
          <button
            key={brand.slug}
            type="button"
            aria-pressed={activeBrand === brand.slug}
            onClick={() => filter(brand.slug)}
          >
            {brand.name}
          </button>
        ))}
      </div>
    </div>
  );
}
