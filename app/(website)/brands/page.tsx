import { ArrowIcon } from "@/components/arrow-icon";
import { getLocale } from "@/server/locale";
import { translator, localizeRecord } from "@/lib/i18n";
import { db } from "@/lib/db";
import { PageHeading, Photo, Empty } from "@/components/ui";
import { metadata } from "@/lib/seo";
export const generateMetadata = () =>
  metadata(
    "Bizning brendlar",
    "COMFI FOODS brendlar oilasi bilan tanishing.",
    "/brands",
  );
export default async function Brands() {
  const locale = await getLocale();
  const t = translator(locale);
  const brands = localizeRecord(
    await db.brand.findMany({
      where: { isActive: true },
      orderBy: { sortOrder: "asc" },
    }),
    locale,
  );
  return (
    <section className="inner-page">
      <div className="wrap">
        <PageHeading
          title={t("Har bir brend — o‘ziga xos olam")}
          body={t(
            "Brend hikoyalarini kashf eting va mahsulotlar bilan tanishing.",
          )}
        />
        {brands.length ? (
          <div className="brand-grid">
            {brands.map((b) => (
              <a
                className="brand-card"
                key={b.id}
                href={`/brands/${b.slug}`}
              >
                <div className="brand-image">
                  <Photo src={b.heroImage} alt={b.imageAlt} />
                  <span className="go" aria-hidden="true">
                    <ArrowIcon />
                  </span>
                </div>
                <div>
                  <h2 className="u">{b.name}</h2>
                  <p>{b.shortDescription}</p>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <Empty
            linkLabel={t("Biz bilan bog‘laning")}
            message={t("Ma’lumot topilmadi.")}
          />
        )}
      </div>
    </section>
  );
}
