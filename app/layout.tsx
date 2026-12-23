import type { Metadata } from "next";
import "./globals.css";
import "./cyrillic-fonts.css";
import { getLocale } from "@/server/locale";
import { LocaleProvider } from "@/components/locale-provider";
import { siteUrl } from "@/lib/seo";
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "COMFI FOODS — brendlar va mahsulotlar",
    template: "%s | COMFI FOODS",
  },
  description: "COMFI FOODS brendlar oilasi, mahsulotlar va hamkorlik.",
  robots: { index: false, follow: false },
};
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = await getLocale();
  return (
    <html lang={locale}>
      <body>
        <LocaleProvider locale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
