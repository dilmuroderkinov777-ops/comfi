import { ArrowLabel } from "@/components/arrow-icon";
import { getLocale } from "@/server/locale";
import { translator, localizeRecord } from "@/lib/i18n";
import { db } from "@/lib/db";
import { newsWhere } from "@/server/catalogue";
import { PageHeading, Photo, Empty } from "@/components/ui";
import { metadata } from "@/lib/seo";
export const generateMetadata = () =>
  metadata("Yangiliklar", "COMFI FOODS yangiliklari.", "/news");
export default async function News() {
  const locale = await getLocale();
  const t = translator(locale);
  const news = localizeRecord(
    await db.news.findMany({
      where: newsWhere(),
      orderBy: { publishedAt: "desc" },
    }),
    locale,
  );
  return (
    <section className="inner-page">
      <div className="wrap">
        <PageHeading
          eyebrow={t("COMFI kundaligi")}
          title={t("Yangiliklar va voqealar")}
        />
        {news.length ? (
          <div className="news-grid">
            {news.map((n) => (
              <a href={`/news/${n.slug}`} className="news-card" key={n.id}>
                <Photo src={n.featuredImage} alt={n.imageAlt} />
                <div>
                  <time dateTime={n.publishedAt?.toISOString()}>
                    {n.publishedAt?.toLocaleDateString(locale, {
                      timeZone: "Asia/Tashkent",
                    })}
                  </time>
                  <h2 className="u">{n.title}</h2>
                  <p>{n.excerpt}</p>
                  <span><ArrowLabel>{t("O‘qish ↗")}</ArrowLabel></span>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <Empty
            linkLabel={t("Biz bilan bog‘laning")}
            message={t("Yangiliklar hali e’lon qilinmagan.")}
          />
        )}
      </div>
    </section>
  );
}
