import type { Metadata } from "next";
import { getLocale } from "@/server/locale";
import { translator } from "@/lib/i18n";
import { env } from "cloudflare:workers";
export const siteUrl = () =>
  env.SITE_URL || "https://comfi-foods-review.dilmurod-cg.chatgpt.site";
export async function metadata(
  title: string,
  description: string,
  path: string,
  image?: string,
): Promise<Metadata> {
  const locale = await getLocale();
  const t = translator(locale);
  title = t(title);
  description = t(description);
  const url = new URL(path, siteUrl()).toString();
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: "COMFI FOODS",
      locale: { uz: "uz_UZ", ru: "ru_RU", en: "en_US" }[locale],
      type: "website",
      ...(image
        ? {
            images: [{ url: new URL(image, siteUrl()).toString(), alt: title }],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [new URL(image, siteUrl()).toString()] } : {}),
    },
  };
}
export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function breadcrumb(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: v.name,
      item: new URL(v.path, siteUrl()).toString(),
    })),
  };
}
