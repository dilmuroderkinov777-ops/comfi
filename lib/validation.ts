import { z } from "zod";
import { statisticSchema } from "../features/company/statistics";
const text = (max = 500) => z.string().trim().max(max);
const required = (max = 500) => text(max).min(1, "Bu maydonni to‘ldiring");
const slug = required(120).regex(
  /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
  "Faqat kichik lotin harflari, raqam va tire",
);
const url = text(1000).refine(
  (v) => !v || /^https:\/\/[^\s]+$/.test(v),
  "HTTPS havola kiriting",
);
const asset = text(1000).refine(
  (v) =>
    !v ||
    /^\/(images|media)\/[a-zA-Z0-9_.-]+$/.test(v) ||
    (process.env.S3_PUBLIC_URL &&
      v.startsWith(process.env.S3_PUBLIC_URL.replace(/\/$/, "") + "/")),
  "Media kutubxonasidan fayl tanlang",
);
const order = z.coerce.number().int().min(0).max(100000).default(0);
const imageAsset = asset.refine(
  (v) => !v || /\.(png|jpe?g|webp)$/i.test(v),
  "JPEG, PNG yoki WebP rasm tanlang",
);
const documentAsset = asset.refine(
  (v) => !v || /\.pdf$/i.test(v),
  "PDF hujjat tanlang",
);
const seo = {
  seoTitle: text(160).default(""),
  seoDescription: text(320).default(""),
};
const flags = {
  isActive: z.boolean().default(true),
  isDemo: z.boolean().default(false),
  sortOrder: order,
};
const translatedFields = z.object({
  data: z
    .object({
      statistics: z
        .array(
          z.object({
            unit: text(30).optional(),
            label: text(180).optional(),
            description: text(1000).optional(),
          }),
        )
        .max(30),
    })
    .optional(),
  name: text(180).optional(),
  title: text(180).optional(),
  shortDescription: text(500).optional(),
  description: text(20000).optional(),
  body: text(20000).optional(),
  imageAlt: text(300).optional(),
  seoTitle: text(160).optional(),
  seoDescription: text(320).optional(),
  excerpt: text(600).optional(),
  content: text(50000).optional(),
});
const translations = z
  .object({
    ru: translatedFields.optional(),
    en: translatedFields.optional(),
  })
  .default({});
export const brandSchema = z.object({
  translations,
  name: required(120),
  slug,
  logo: imageAsset.default(""),
  shortDescription: required(),
  description: required(20000),
  heroImage: imageAsset.min(1),
  imageAlt: required(300),
  brandColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  secondaryColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
  websiteUrl: url.default(""),
  instagramUrl: url.default(""),
  lifestyleImages: z
    .array(z.object({ url: imageAsset.min(1), alt: required(300) }))
    .max(12)
    .default([]),
  ...flags,
  ...seo,
});
export const categorySchema = z.object({
  translations,
  name: required(100),
  slug,
  sortOrder: order,
  isDemo: z.boolean().default(false),
});
export const variantSchema = z.object({
  sku: required(80),
  weight: z.coerce.number().positive().max(1000000),
  weightUnit: z.enum(["g", "kg", "ml", "l"]),
  packageType: required(100),
  shelfLife: text(100),
  barcode: text(80).default(""),
});
export const specificationSchema = z.object({
  ingredients: text(5000).default(""),
  storageConditions: text(1000).default(""),
  countryOfOrigin: text(100).default(""),
  packagingType: text(200).default(""),
  cartonQuantity: text(100).default(""),
  cartonDimensions: text(100).default(""),
  grossWeight: text(100).default(""),
  additional: z.record(z.string().max(100), z.string().max(1000)).default({}),
});
const nutrient = z.number().min(0).max(100000).nullable().optional();
export const nutritionSchema = z.object({
  energy: nutrient,
  protein: nutrient,
  fat: nutrient,
  saturatedFat: nutrient,
  carbohydrates: nutrient,
  sugars: nutrient,
  sodium: nutrient,
  additional: z.record(z.string().max(100), z.string().max(1000)).default({}),
});
export const productSchema = z.object({
  translations,
  name: required(180),
  slug,
  brandId: required(100),
  categoryId: required(100),
  shortDescription: required(),
  description: required(20000),
  featuredImage: imageAsset.min(1),
  imageAlt: required(300),
  flavor: text(120).default(""),
  specificationFile: documentAsset.default(""),
  isFeatured: z.boolean().default(false),
  ...flags,
  ...seo,
  images: z
    .array(
      z.object({
        imageUrl: imageAsset.min(1),
        altText: required(300),
        sortOrder: order,
      }),
    )
    .max(20)
    .default([]),
  variants: z.array(variantSchema).max(30).default([]),
  specification: specificationSchema.default({
    ingredients: "",
    storageConditions: "",
    countryOfOrigin: "",
    packagingType: "",
    cartonQuantity: "",
    cartonDimensions: "",
    grossWeight: "",
    additional: {},
  }),
  nutrition: nutritionSchema.default({ additional: {} }),
  relatedIds: z.array(required(100)).max(20).default([]),
});
export const newsSchema = z
  .object({
    translations,
    title: required(180),
    slug,
    excerpt: required(600),
    content: required(50000),
    featuredImage: imageAsset.min(1),
    imageAlt: required(300),
    publishedAt: z.string().datetime().nullable().default(null),
    status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
    isDemo: z.boolean().default(false),
    ...seo,
  })
  .superRefine((v, ctx) => {
    if (v.status === "PUBLISHED" && !v.publishedAt)
      ctx.addIssue({
        code: "custom",
        path: ["publishedAt"],
        message: "Nashr sanasini kiriting",
      });
  });
const settingsDataSchema = z.object({
  phone: text(40).optional(),
  email: z.union([z.literal(""), z.email().max(254)]).optional(),
  address: text(1000).optional(),
  instagram: url.optional(),
  telegram: url.optional(),
  footerText: text(500).optional(),
  seoTitle: text(160).optional(),
  seoDescription: text(320).optional(),
});
export const contentSchema = z
  .object({
    translations,
    key: slug,
    title: required(180),
    body: required(20000),
    data: z.record(z.string().max(100), z.json()).default({}),
    isDemo: z.boolean().default(false),
  })
  .superRefine((v, ctx) => {
    if (v.key === "holding-statistics") {
      const result = z
        .object({ statistics: z.array(statisticSchema).max(30) })
        .safeParse(v.data);
      if (!result.success)
        for (const issue of result.error.issues)
          ctx.addIssue({
            code: "custom",
            path: ["data", ...issue.path],
            message: issue.message,
          });
    }
    if (v.key === "settings") {
      const result = settingsDataSchema.safeParse(v.data);
      if (!result.success)
        for (const issue of result.error.issues)
          ctx.addIssue({
            code: "custom",
            path: ["data", ...issue.path],
            message: issue.message,
          });
    }
  });
export const userSchema = z.object({
  name: required(120),
  email: z
    .email()
    .max(254)
    .transform((v) => v.toLowerCase()),
  role: z.enum(["SUPER_ADMIN", "ADMIN", "EDITOR"]),
  isActive: z.boolean(),
  password: z.union([z.literal(""), z.string().min(12).max(128)]).default(""),
});
const publicBase = {
  email: z.email("Email manzilni tekshiring").max(254),
  message: required(5000).min(10, "Kamida 10 belgi yozing"),
  trap: z.string().max(0, "So‘rov qabul qilinmadi").default(""),
};
export const contactSchema = z.object({
  name: required(120),
  phone: text(40).default(""),
  subject: required(180),
  ...publicBase,
});
export const partnerSchema = z.object({
  companyName: required(180),
  phone: required(40).refine(
    (value) =>
      /^[+\d\s().-]+$/.test(value) &&
      value.replace(/\D/g, "").length >= 7 &&
      value.replace(/\D/g, "").length <= 15,
    "Telefon raqamni tekshiring",
  ),
  region: required(100),
  trap: publicBase.trap,
});
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .max(254)
    .toLowerCase()
    .transform((value) => (value === "admin" ? "admin@comfi.local" : value))
    .pipe(z.email("Login yoki emailni tekshiring")),
  password: z.string().min(1).max(128),
});
export const inquiryStatusSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "CLOSED"]),
});
export const mediaSchema = z.object({ altText: required(300) });
export const sections = [
  "brands",
  "products",
  "categories",
  "news",
  "pages",
  "media",
  "partners",
  "contacts",
  "users",
  "settings",
] as const;
export type Section = (typeof sections)[number];
export function isSection(value: string): value is Section {
  return (sections as readonly string[]).includes(value);
}
