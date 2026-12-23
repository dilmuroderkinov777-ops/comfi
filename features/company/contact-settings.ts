import { z } from "zod";

export const socialFields = [
  {
    key: "instagram",
    label: "Instagram",
    placeholder: "https://www.instagram.com/...",
  },
  { key: "telegram", label: "Telegram", placeholder: "https://t.me/..." },
  {
    key: "facebook",
    label: "Facebook",
    placeholder: "https://www.facebook.com/...",
  },
  {
    key: "youtube",
    label: "YouTube",
    placeholder: "https://www.youtube.com/...",
  },
  { key: "whatsapp", label: "WhatsApp", placeholder: "https://wa.me/..." },
] as const;

export function isSocialLink(value: unknown): value is string {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const url = new URL(value.trim());
    return (
      url.protocol === "https:" &&
      !!url.hostname &&
      !url.username &&
      !url.password
    );
  } catch {
    return false;
  }
}

const socialLink = z
  .string()
  .trim()
  .max(1000)
  .refine(
    (value) => !value || isSocialLink(value),
    "To‘liq HTTPS havola kiriting yoki maydonni bo‘sh qoldiring",
  )
  .default("");

export const contactSettingsSchema = z.object({
  address: z.string().trim().min(1, "Manzilni kiriting").max(1000),
  phone: z
    .string()
    .trim()
    .max(40)
    .refine(
      (value) =>
        /^[+\d\s().-]+$/.test(value) &&
        value.replace(/\D/g, "").length >= 7 &&
        value.replace(/\D/g, "").length <= 15,
      "Telefon raqamni tekshiring",
    ),
  email: z.email("Email manzilni tekshiring").trim().max(254),
  instagram: socialLink,
  telegram: socialLink,
  facebook: socialLink,
  youtube: socialLink,
  whatsapp: socialLink,
});

export type ContactSettings = z.infer<typeof contactSettingsSchema>;
