import { getLocale } from "@/server/locale";
import { translator, localizeRecord } from "@/lib/i18n";
import { content } from "@/server/catalogue";
import { PageHeading } from "@/components/ui";
import { InquiryForm } from "@/components/inquiry-form";
import { metadata } from "@/lib/seo";
export const generateMetadata = () =>
  metadata(
    "Hamkorlik",
    "COMFI FOODS distribyutorlik va hamkorlik so‘rovi.",
    "/partners",
  );
export default async function Partners() {
  const locale = await getLocale();
  const t = translator(locale);
  const c = localizeRecord(await content("partners"), locale);
  return (
    <section className="inner-page">
      <div className="wrap">
        <div className="bb">
          <div>
            <PageHeading
              title={c?.title || t("Birga rivojlanamiz")}
              body={c?.body}
            />
            <ul>
              {[
                "Distribyutor va importyorlar",
                "Savdo tarmoqlari va do‘konlar",
                "Ulgurji hamkorlar",
              ].map((label) => (
                <li key={label}>
                  <span aria-hidden="true">✓</span>
                  {t(label)}
                </li>
              ))}
            </ul>
          </div>
          <InquiryForm kind="partner" />
        </div>
      </div>
    </section>
  );
}
