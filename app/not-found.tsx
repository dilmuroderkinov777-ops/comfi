import { ArrowLabel } from "@/components/arrow-icon";
import { getLocale } from "@/server/locale";
import { translator, localizeRecord } from "@/lib/i18n";
export default async function NotFound() {
  const locale = await getLocale();
  const t = translator(locale);
  return (
    <div className="error-page">
      <span className="pill">404</span>
      <h1 className="u">{t("Sahifa topilmadi")}</h1>
      <p>{t("Havolani tekshiring yoki bosh sahifaga qayting.")}</p>
      <a href="/" className="btn">
        <ArrowLabel>{t("Bosh sahifa ↗")}</ArrowLabel>
      </a>
    </div>
  );
}
