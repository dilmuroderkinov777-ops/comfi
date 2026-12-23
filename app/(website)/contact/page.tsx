import { getLocale } from "@/server/locale";
import { translator, localizeRecord } from "@/lib/i18n";
import { getContactSettings } from "@/server/contact-settings";
import { metadata } from "@/lib/seo";
export const generateMetadata = () =>
  metadata(
    "Kontaktlar",
    "COMFI FOODS telefon raqami, manzili va emaili.",
    "/contact",
  );
export default async function Contact() {
  const locale = await getLocale();
  const t = translator(locale);
  const { phone, email, address } = await getContactSettings();
  return (
    <section className="inner-page">
      <div className="wrap">
        <div className="page-heading">
          <h1 className="u">{t("Kontaktlar")}</h1>
        </div>
        <div className="contact-details">
          <div>
            <h2>{t("Telefon")}</h2>
            <a href={`tel:${phone.replace(/[^+\d]/g, "")}`}>{phone}</a>
          </div>
          <div>
            <h2>{t("Manzil")}</h2>
            <p>{t(address)}</p>
          </div>
          <div>
            <h2>{t("Email")}</h2>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
