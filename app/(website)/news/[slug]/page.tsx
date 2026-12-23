import { ArrowLabel } from "@/components/arrow-icon";
import { getLocale } from "@/server/locale";
import { translator, localizeRecord } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { newsWhere } from "@/server/catalogue";
import { PageHeading, Photo } from "@/components/ui";
import { metadata, StructuredData, siteUrl, breadcrumb } from "@/lib/seo";
type Props = { params: Promise<{ slug: string }> };
async function get(slug: string) {
  return localizeRecord(
    await db.news.findFirst({ where: { ...newsWhere(), slug } }),
    await getLocale(),
  );
}
export async function generateMetadata({ params }: Props) {
  const n = await get((await params).slug);
  return n
    ? metadata(
        n.seoTitle || n.title,
        n.seoDescription || n.excerpt,
        `/news/${n.slug}`,
        n.featuredImage,
      )
    : {};
}
export default async function Article({ params }: Props) {
  const locale = await getLocale();
  const t = translator(locale);
  const n = await get((await params).slug);
  if (!n) notFound();
  return (
    <article className="inner-page">
      <div className="wrap article">
        <a className="back-link" href="/news">
          <ArrowLabel>{t("← Yangiliklar")}</ArrowLabel>
        </a>
        <PageHeading
          eyebrow={t("COMFI FOODS yangiliklari")}
          title={n.title}
          body={n.excerpt}
        />
        <time dateTime={n.publishedAt?.toISOString()}>
          {n.publishedAt?.toLocaleDateString(locale, {
            timeZone: "Asia/Tashkent",
          })}
        </time>
        <Photo
          src={n.featuredImage}
          alt={n.imageAlt}
          className="article-image"
          priority
        />
        <div className="prose">
          {n.content.split("\n").map((p, i) => (p ? <p key={i}>{p}</p> : null))}
        </div>
      </div>
      <StructuredData
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: n.title,
          description: n.excerpt,
          image: new URL(n.featuredImage, siteUrl()).toString(),
          datePublished: n.publishedAt?.toISOString(),
          dateModified: n.updatedAt.toISOString(),
          publisher: { "@type": "Organization", name: "COMFI FOODS" },
        }}
      />
      <StructuredData
        data={breadcrumb([
          { name: "Bosh sahifa", path: "/" },
          { name: "Yangiliklar", path: "/news" },
          { name: n.title, path: `/news/${n.slug}` },
        ])}
      />
    </article>
  );
}
