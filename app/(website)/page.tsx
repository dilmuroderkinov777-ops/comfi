import { ArrowLabel } from "@/components/arrow-icon";
import { getLocale } from "@/server/locale";
import { translator, localizeRecord } from "@/lib/i18n";
import Image from "next/image";
import { db } from "@/lib/db";
import {
  HeroStage,
  BrandAccordion,
  ProductCarousel,
} from "@/components/home-interactions";
import { ProductCard } from "@/components/product-card";
import { Photo, Icon, Highlight } from "@/components/ui";
import { CompanyStatistics } from "@/components/company-statistics";
import {
  parseStatistics,
  statisticsContent,
} from "@/features/company/statistics";
import { InquiryForm } from "@/components/inquiry-form";
import { StructuredData, siteUrl } from "@/lib/seo";
export default async function Home() {
  const locale = await getLocale();
  const t = translator(locale);
  const [brandRecords, productRecords, sectionRecords, showcaseRecords] =
    await Promise.all([
      db.brand.findMany({
        where: { isActive: true },
        orderBy: { sortOrder: "asc" },
      }),
      db.product.findMany({
        where: { isActive: true, isFeatured: true, brand: { isActive: true } },
        include: { brand: true },
        take: 8,
        orderBy: { sortOrder: "asc" },
      }),
      db.siteContent.findMany(),
      db.product.findMany({
        where: {
          isActive: true,
          isFeatured: true,
          featuredImage: { not: "" },
          brand: { isActive: true },
        },
        select: {
          id: true,
          name: true,
          slug: true,
          featuredImage: true,
          imageAlt: true,
          translations: true,
        },
        take: 10,
        orderBy: { sortOrder: "asc" },
      }),
    ]);
  const brands = localizeRecord(brandRecords, locale);
  const products = localizeRecord(productRecords, locale);
  const sections = localizeRecord(sectionRecords, locale);
  const showcaseProducts = localizeRecord(showcaseRecords, locale);
  const get = (key: string) => sections.find((s) => s.key === key);
  const hero = get("hero"),
    holdingStatistics = get("holding-statistics"),
    partners = get("partners");
  return (
    <>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "COMFI FOODS",
          url: siteUrl(),
          logo: new URL("/images/comfi-logo.png", siteUrl()).toString(),
        }}
      />
      <div className="hero">
        <div className="wrap">
          <div className="hg">
            <div>
              <h1 className="u">
                <Highlight
                  text={
                    hero?.title ||
                    t("Siz tanigan brendlar va yoqtirgan ta'mlar oilasi.")
                  }
                  word={[t("brendlar"), t("ta'mlar")]}
                />
              </h1>
              <p>
                {hero?.body ||
                  t(
                    "COMFI FOODS - turli yo‘nalishdagi oziq-ovqat mahsulotlari ishlab chiqaruvchi ko'p tarmoqli kompaniya.",
                  )}
              </p>
              <div className="cta">
                <a className="btn" href="/products">
                  {t("Katalogni ko‘rish")}
                  <Icon name="arrow_forward" />
                </a>
              </div>
            </div>
            <HeroStage products={showcaseProducts} />
          </div>
        </div>
        {showcaseProducts.length > 0 && (
          <div className="mq" aria-label={t("Mahsulotlar tasvirlari")}>
            <div className="track">
              {[...showcaseProducts, ...showcaseProducts].map((p, i) => (
                <a
                  href={`/products/${p.slug}`}
                  className="tl"
                  aria-label={p.name}
                  key={`${p.id}-${i}`}
                  tabIndex={i >= showcaseProducts.length ? -1 : 0}
                  aria-hidden={i >= showcaseProducts.length}
                >
                  <Photo src={p.featuredImage} alt={p.imageAlt || p.name} />
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
      <section className="brands-section">
        <div className="wrap">
          <div className="head">
            <div>
              <h2 className="u">
                <Highlight
                  text={t("Bizning brendlar")}
                  word={locale === "ru" ? "бренды" : t("brendlar")}
                />
              </h2>
            </div>
            <a className="btn b2" href="/brands">
              <ArrowLabel>{t("Barcha brendlar ↗")}</ArrowLabel>
            </a>
          </div>
          <BrandAccordion brands={brands} />
        </div>
      </section>
      <section id="about" className="manufacturing-section statistics-section">
        <div className="wrap">
          <div className="head">
            <div>
              <h2 className="u">
                <Highlight
                  text={holdingStatistics?.title || t(statisticsContent.title)}
                  word={t("statistika")}
                />
              </h2>
            </div>
          </div>
          <div className="statistics-cards">
            <Image
              src="/images/comfi-seal.svg"
              alt={t("COMFI logotipi")}
              width={180}
              height={180}
              className="statistics-seal"
              unoptimized
            />
            <CompanyStatistics
              statistics={localizeRecord(
                parseStatistics(holdingStatistics?.data),
                locale,
              )}
            />
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <ProductCarousel>
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </ProductCarousel>
          <div className="center">
            <a href="/products" className="btn b2">
              <ArrowLabel>{t("Katalogdagi barcha mahsulotlar ↗")}</ArrowLabel>
            </a>
          </div>
        </div>
      </section>
      <section>
        <div className="wrap">
          <div className="bb">
            <div>
              <h2 className="u">{partners?.title}</h2>
              <p>{partners?.body}</p>
              <ul>
                {[
                  "Distribyutorlik imkoniyatlari",
                  "Mahsulot assortimenti",
                  "Hamkorlik shartlari",
                ].map((label) => (
                  <li key={label}>
                    <Icon name="check" />
                    {t(label)}
                  </li>
                ))}
              </ul>
            </div>
            <InquiryForm kind="partner" />
          </div>
        </div>
      </section>
    </>
  );
}
