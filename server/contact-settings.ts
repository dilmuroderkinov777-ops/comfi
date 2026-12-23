import { db } from "@/lib/db";
import { approvedFooter } from "@/features/company/footer-content";
import {
  contactSettingsSchema,
  isSocialLink,
  type ContactSettings,
} from "@/features/company/contact-settings";

export async function getContactSettings(): Promise<ContactSettings> {
  const records = await db.siteContent.findMany({
    where: { key: { in: ["settings", "footer-contacts"] } },
    select: { key: true, data: true },
  });
  const saved = records.find((record) => record.key === "footer-contacts")
    ?.data as Record<string, unknown> | undefined;
  const legacy = records.find((record) => record.key === "settings")?.data as
    Record<string, unknown> | undefined;
  const field = (key: string) => {
    const value = typeof saved?.[key] === "string" ? saved[key] : legacy?.[key];
    return typeof value === "string" ? value.trim() : "";
  };
  const social = (key: string) => (isSocialLink(field(key)) ? field(key) : "");
  return {
    address: field("address") || approvedFooter.address,
    phone: field("phone") || approvedFooter.phone,
    email: field("email") || approvedFooter.email,
    instagram: social("instagram"),
    telegram: social("telegram"),
    facebook: social("facebook"),
    youtube: social("youtube"),
    whatsapp: social("whatsapp"),
  };
}

export async function saveContactSettings(input: unknown) {
  const data = contactSettingsSchema.parse(input);
  await db.siteContent.upsert({
    where: { key: "footer-contacts" },
    create: {
      key: "footer-contacts",
      title: "Kontaktlar",
      body: "Aloqa ma’lumotlari va ijtimoiy tarmoqlar",
      data,
    },
    update: { data },
  });
  return data;
}
