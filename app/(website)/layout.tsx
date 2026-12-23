import { Header } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { db } from "@/lib/db";
import { metadata } from "@/lib/seo";
import { getLocale } from "@/server/locale";
import { translator } from "@/lib/i18n";
export const dynamic = "force-dynamic";
export async function generateMetadata() {
  const settings = await db.siteContent.findUnique({
    where: { key: "settings" },
  });
  const data = (settings?.data || {}) as Record<string, unknown>;
  const title =
    typeof data.seoTitle === "string" && data.seoTitle
      ? data.seoTitle
      : "COMFI FOODS — brendlar va mahsulotlar";
  const description =
    typeof data.seoDescription === "string" && data.seoDescription
      ? data.seoDescription
      : "COMFI FOODS brendlari va mahsulot katalogi.";
  return {
    ...(await metadata(title, description, "/", "/images/comfi-logo.png")),
    title: {
      default: translator(await getLocale())(title),
      template: "%s | COMFI FOODS",
    },
  };
}
export default async function WebsiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  const t = translator(locale);
  return (
    <>
      <a className="skip-link" href="#main">
        {t("Asosiy mazmunga o‘tish")}
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
