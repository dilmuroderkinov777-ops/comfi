import { ArrowIcon } from "@/components/arrow-icon";
import { getLocale } from "@/server/locale";
import { translator, localizeRecord } from "@/lib/i18n";
import { db } from "@/lib/db";
import { footerNavigation } from "@/lib/navigation";
import { getContactSettings } from "@/server/contact-settings";
import { isSocialLink } from "@/features/company/contact-settings";
import {
  approvedFooter,
  footerBrandNames,
  footerSocialIcons,
} from "@/features/company/footer-content";

export async function Footer() {
  const locale = await getLocale();
  const t = translator(locale);
  const [brands, contacts] = await Promise.all([
    db.brand.findMany({
      where: { isActive: true },
      select: { name: true, slug: true },
    }),
    getContactSettings(),
  ]);
  const { address, phone, email } = contacts;
  const activeSocials = footerSocialIcons
    .map((icon) => ({
      ...icon,
      href: contacts[icon.key as keyof typeof contacts],
    }))
    .filter((icon) => isSocialLink(icon.href));
  const mapUrl = approvedFooter.mapUrl;
  const mapLink = approvedFooter.mapLink;
  return (
    <footer id="contact">
      <div className="wrap">
        <div className="fg">
          <div className="map">
            <iframe
              src={mapUrl}
              title={t("COMFI FOODS manzili")}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <a href={mapLink} target="_blank" rel="noopener noreferrer">
              {t("Open in Maps")}
              <ArrowIcon />
            </a>
          </div>
          <div className="fc">
            <div>
              <h3>{t("SAHIFALAR")}</h3>
              <ul>
                {footerNavigation.map(([href, label]) => (
                  <li key={href}>
                    {href.includes("#") ? (
                      <a href={href}>{t(label)}</a>
                    ) : (
                      <a href={href}>{t(label)}</a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>{t("BRENDLAR")}</h3>
              <ul>
                {footerBrandNames.map((name) => {
                  const brand = brands.find(
                    (brand) => brand.name.toLowerCase() === name.toLowerCase(),
                  );
                  return (
                    <li key={name}>
                      {brand ? (
                        <a href={`/brands/${brand.slug}`}>{name}</a>
                      ) : (
                        name
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div>
              <h3>{t("KONTAKTLAR")}</h3>
              <p>{t(address)}</p>
              <a className="ph" href={`tel:${phone.replace(/[^+\d]/g, "")}`}>
                {phone}
              </a>
              <a
                href={`mailto:${email}`}
                style={{ fontSize: 14, color: "var(--mut)" }}
              >
                {email}
              </a>
              {activeSocials.length > 0 && (
                <div className="so">
                  {activeSocials.map((icon) => (
                    <a
                      href={icon.href}
                      key={icon.key}
                      aria-label={icon.name}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d={icon.path} />
                      </svg>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="fb">
          © {new Date().getFullYear()} “COMFI FOODS”.{" "}
          {t("Barcha huquqlar himoyalangan.")}
        </div>
      </div>
    </footer>
  );
}
