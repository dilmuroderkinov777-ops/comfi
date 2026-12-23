import type { Section } from "@/lib/validation";
export const labels: Record<Section | "contact-settings", string> = {
  "contact-settings": "Kontaktlar",
  brands: "Brendlar",
  products: "Mahsulotlar",
  categories: "Kategoriyalar",
  news: "Yangiliklar",
  pages: "Sahifalar",
  media: "Media kutubxonasi",
  partners: "Hamkorlik so‘rovlari",
  contacts: "Murojaatlar",
  users: "Foydalanuvchilar",
  settings: "Sozlamalar",
};
export type Field = {
  key: string;
  label: string;
  type?:
    | "text"
    | "textarea"
    | "checkbox"
    | "number"
    | "select"
    | "asset"
    | "password"
    | "email"
    | "color"
    | "date";
  options?: { value: string; label: string }[];
  required?: boolean;
};
const f = (
  key: string,
  label: string,
  type: Field["type"] = "text",
  required = false,
): Field => ({ key, label, type, required });
const common = [
  f("name", "Nomi", "text", true),
  f("slug", "URL nomi (slug)", "text", true),
  f("shortDescription", "Qisqa tavsif", "textarea", true),
  f("description", "Batafsil tavsif", "textarea", true),
];
const seo = [
  f("seoTitle", "SEO sarlavha"),
  f("seoDescription", "SEO tavsif", "textarea"),
];
const flags = [
  f("sortOrder", "Tartib", "number"),
  f("isActive", "Faol", "checkbox"),
  f("isDemo", "Demo ma’lumot", "checkbox"),
];
export const fields: Record<Section, Field[]> = {
  brands: [
    f("logo", "Logotip rasmi", "asset", true),
    f("name", "Nomi", "text", true),
    f("slug", "Slug", "text", true),
    f("description", "Tavsif", "textarea", true),
    ...seo,
  ],
  products: [
    ...common,
    f("brandId", "Brend", "select", true),
    f("categoryId", "Kategoriya", "select", true),
    f("featuredImage", "Asosiy rasm", "asset", true),
    f("imageAlt", "Rasm tavsifi (alt)", "text", true),
    f("flavor", "Ta’m"),
    f("specificationFile", "PDF hujjati", "asset"),
    f("isFeatured", "Bosh sahifada ko‘rsatish", "checkbox"),
    ...flags,
    ...seo,
  ],
  categories: [
    f("name", "Nomi", "text", true),
    f("slug", "URL nomi (slug)", "text", true),
    f("sortOrder", "Tartib", "number"),
    f("isDemo", "Demo ma’lumot", "checkbox"),
  ],
  news: [
    f("title", "Sarlavha", "text", true),
    f("slug", "URL nomi (slug)", "text", true),
    f("excerpt", "Qisqa mazmun", "textarea", true),
    f("content", "Maqola matni", "textarea", true),
    f("featuredImage", "Asosiy rasm", "asset", true),
    f("imageAlt", "Rasm tavsifi", "text", true),
    {
      key: "status",
      label: "Holat",
      type: "select",
      options: [
        { value: "DRAFT", label: "Qoralama" },
        { value: "PUBLISHED", label: "Nashr qilingan" },
        { value: "ARCHIVED", label: "Arxiv" },
      ],
    },
    f("publishedAt", "Nashr sanasi (Toshkent)", "date"),
    f("isDemo", "Demo ma’lumot", "checkbox"),
    ...seo,
  ],
  pages: [
    f("title", "Sarlavha", "text", true),
    f("body", "Matn", "textarea", true),
    f("isDemo", "Demo ma’lumot", "checkbox"),
  ],
  settings: [
    f("title", "Kompaniya nomi", "text", true),
    f("body", "Kompaniya qisqa tavsifi", "textarea", true),
    f("isDemo", "Demo ma’lumot", "checkbox"),
  ],
  users: [
    f("name", "Ism", "text", true),
    f("email", "Email", "email", true),
    {
      key: "role",
      label: "Rol",
      type: "select",
      options: [
        { value: "EDITOR", label: "Muharrir" },
        { value: "ADMIN", label: "Administrator" },
        { value: "SUPER_ADMIN", label: "Bosh administrator" },
      ],
    },
    f("isActive", "Faol", "checkbox"),
  ],
  partners: [
    {
      key: "status",
      label: "Murojaat holati",
      type: "select",
      options: [
        { value: "NEW", label: "Yangi" },
        { value: "CONTACTED", label: "Bog‘lanilgan" },
        { value: "CLOSED", label: "Yopilgan" },
      ],
    },
  ],
  contacts: [
    {
      key: "status",
      label: "Murojaat holati",
      type: "select",
      options: [
        { value: "NEW", label: "Yangi" },
        { value: "CONTACTED", label: "Bog‘lanilgan" },
        { value: "CLOSED", label: "Yopilgan" },
      ],
    },
  ],
  media: [f("altText", "Fayl tavsifi (alt)", "text", true)],
};
