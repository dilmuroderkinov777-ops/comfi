import { getLocale } from "@/server/locale";
import { translator, localizeRecord } from "@/lib/i18n";
import { content } from "@/server/catalogue";
import { PageHeading, Icon } from "@/components/ui";
import { metadata } from "@/lib/seo";
export const generateMetadata = () =>
  metadata(
    "Ishlab chiqarish va sifat",
    "COMFI FOODS ishlab chiqarish va sifat nazorati.",
    "/manufacturing",
  );
export default async function Manufacturing() {
  const locale = await getLocale();
  const t = translator(locale);
  const c = localizeRecord(await content("manufacturing"), locale);
  const data = c?.data;
  const statistics =
    data &&
    typeof data === "object" &&
    !Array.isArray(data) &&
    Array.isArray(data.statistics)
      ? data.statistics.filter(
          (s): s is { value: string; label: string; verified: boolean } =>
            !!s &&
            typeof s === "object" &&
            !Array.isArray(s) &&
            typeof s.value === "string" &&
            typeof s.label === "string" &&
            s.verified === true,
        )
      : [];
  return (
    <section className="inner-page">
      <div className="wrap">
        <PageHeading
          eyebrow={t("Ishlab chiqarish va sifat")}
          title={c?.title || t("Sifat har bir bosqichda")}
          body={c?.body}
        />
        {statistics.length > 0 && (
          <div className="sg">
            {statistics.map((s) => (
              <div className="sc" key={s.label}>
                <b>{s.value}</b>
                <h2>{s.label}</h2>
              </div>
            ))}
          </div>
        )}
        <div className="qs manufacturing-cards">
          {[
            [
              "factory",
              "Ishlab chiqarish jarayonlari",
              "Texnologik liniyalar va ishlab chiqarish imkoniyatlari haqidagi tasdiqlangan ma’lumotlar shu bo‘limga qo‘shiladi.",
            ],
            [
              "workspace_premium",
              "Sifat nazorati va hujjatlar",
              "Sertifikatlar faqat tekshirilgan hujjatlar asosida e’lon qilinadi. Hozircha tasdiqlangan sertifikatlar joylanmagan.",
            ],
            [
              "inventory_2",
              "Qadoqlash va saqlash",
              "Mahsulotga xos qadoqlash va saqlash shartlari katalogdagi mahsulot sahifalarida ko‘rsatiladi.",
            ],
          ].map(([icon, title, body]) => (
            <div className="q" key={title}>
              <Icon name={icon} />
              <div>
                <h2 className="u">{t(title)}</h2>
                <p>{t(body)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
