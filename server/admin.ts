import { Prisma } from "@/generated/prisma/client";
import type { Section } from "@/lib/validation";
import {
  brandSchema,
  productSchema,
  categorySchema,
  newsSchema,
  contentSchema,
  userSchema,
  inquiryStatusSchema,
  mediaSchema,
} from "@/lib/validation";
import { database, db } from "@/lib/db";
import { HttpError } from "@/lib/http";
import { randomUUID } from "node:crypto";
function withTranslations<T extends { translations: unknown }>(
  data: T,
  id: string | null,
  input: unknown,
) {
  const supplied =
    input && typeof input === "object" && "translations" in input;
  return {
    ...data,
    translations: id && !supplied ? undefined : data.translations,
  };
}
export async function listRecords(section: Section, q = "", status = "") {
  const contains = { contains: q.slice(0, 180) };
  switch (section) {
    case "brands":
      return db.brand.findMany({
        where: { name: contains },
        orderBy: { sortOrder: "asc" },
      });
    case "categories":
      return db.category.findMany({
        where: { name: contains },
        orderBy: { sortOrder: "asc" },
      });
    case "products":
      return db.product.findMany({
        where: { name: contains },
        include: { brand: true, category: true },
        orderBy: { updatedAt: "desc" },
      });
    case "news":
      return db.news.findMany({
        where: {
          title: contains,
          ...(["DRAFT", "PUBLISHED", "ARCHIVED"].includes(status)
            ? { status: status as "DRAFT" | "PUBLISHED" | "ARCHIVED" }
            : {}),
        },
        orderBy: { updatedAt: "desc" },
      });
    case "pages":
    case "settings":
      return db.siteContent.findMany({
        where: {
          key: section === "settings" ? "settings" : { not: "settings" },
          title: contains,
        },
        orderBy: { key: "asc" },
      });
    case "users":
      return db.user.findMany({
        where: { OR: [{ name: contains }, { email: contains }] },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          isActive: true,
          createdAt: true,
        },
      });
    case "media":
      return db.media.findMany({
        where: { OR: [{ filename: contains }, { altText: contains }] },
        orderBy: { createdAt: "desc" },
      });
    case "contacts":
      return db.contactInquiry.findMany({
        where: {
          OR: [{ name: contains }, { email: contains }, { message: contains }],
          ...(["NEW", "CONTACTED", "CLOSED"].includes(status)
            ? { status: status as "NEW" | "CONTACTED" | "CLOSED" }
            : {}),
        },
        orderBy: { createdAt: "desc" },
      });
    case "partners":
      return db.partnerInquiry.findMany({
        where: {
          OR: [
            { companyName: contains },
            { email: contains },
            { message: contains },
          ],
          ...(["NEW", "CONTACTED", "CLOSED"].includes(status)
            ? { status: status as "NEW" | "CONTACTED" | "CLOSED" }
            : {}),
        },
        orderBy: { createdAt: "desc" },
      });
  }
}
export async function getRecord(section: Section, id: string) {
  switch (section) {
    case "brands":
      return db.brand.findUnique({ where: { id } });
    case "categories":
      return db.category.findUnique({ where: { id } });
    case "products": {
      const p = await db.product.findUnique({
        where: { id },
        include: {
          variants: true,
          images: { orderBy: { sortOrder: "asc" } },
          specification: true,
          nutrition: true,
          relatedProducts: { select: { id: true } },
        },
      });
      return p
        ? { ...p, relatedIds: p.relatedProducts.map((r) => r.id) }
        : null;
    }
    case "news":
      return db.news.findUnique({ where: { id } });
    case "pages":
    case "settings":
      return db.siteContent.findFirst({
        where: {
          id,
          key: section === "settings" ? "settings" : { not: "settings" },
        },
      });
    case "users":
      return db.user.findUnique({
        where: { id },
        select: {
          id: true,
          name: true,
          email: true,
          role: true,
          isActive: true,
        },
      });
    case "media":
      return db.media.findUnique({ where: { id } });
    case "partners":
      return db.partnerInquiry.findUnique({ where: { id } });
    case "contacts":
      return db.contactInquiry.findUnique({ where: { id } });
  }
}
export async function saveRecord(
  section: Section,
  id: string | null,
  input: unknown,
  actorId: string,
) {
  switch (section) {
    case "brands": {
      const data = withTranslations(brandSchema.parse(input), id, input);
      return id
        ? db.brand.update({ where: { id }, data })
        : db.brand.create({ data });
    }
    case "categories": {
      const data = withTranslations(categorySchema.parse(input), id, input);
      return id
        ? db.category.update({ where: { id }, data })
        : db.category.create({ data });
    }
    case "products": {
      const {
        variants,
        images,
        specification,
        nutrition,
        relatedIds,
        ...base
      } = withTranslations(productSchema.parse(input), id, input);
      if (id && relatedIds.includes(id))
        throw new HttpError(400, "Mahsulot o‘ziga bog‘lanmaydi");
      const productId = id ?? randomUUID();
      const now = new Date().toISOString();
      const values = Object.entries({ ...base, updatedAt: now })
        .filter(([, value]) => value !== undefined);
      const statements = [];
      const bind = (value: unknown): string | number | null => {
        if (value === null) return null;
        if (typeof value === "string" || typeof value === "number") return value;
        if (typeof value === "boolean") return Number(value);
        return JSON.stringify(value);
      };
      const insert = (table: string, data: Record<string, unknown>, upsert = false) => {
        const entries = Object.entries(data).filter(([, value]) => value !== undefined);
        const columns = entries.map(([key]) => '"' + key + '"').join(", ");
        const parameters = entries.map(() => "?").join(", ");
        const update = entries.slice(1).map(([key]) => '"' + key + '"=excluded."' + key + '"').join(", ");
        const conflict = upsert ? " ON CONFLICT(productId) DO UPDATE SET " + update : "";
        return database.prepare('INSERT INTO "' + table + '" (' + columns + ') VALUES (' + parameters + ')' + conflict)
          .bind(...entries.map(([, value]) => bind(value)));
      };
      if (id) {
        if (!(await db.product.findUnique({ where: { id }, select: { id: true } })))
          throw new HttpError(404, "Ma’lumot topilmadi");
        const assignments = values.map(([key]) => '"' + key + '"=?').join(", ");
        statements.push(database.prepare('UPDATE "Product" SET ' + assignments + ' WHERE id=?')
          .bind(...values.map(([, value]) => bind(value)), productId));
        for (const table of ["ProductVariant", "ProductImage"])
          statements.push(database.prepare('DELETE FROM "' + table + '" WHERE productId=?').bind(productId));
        statements.push(database.prepare('DELETE FROM "_RelatedProducts" WHERE A=?').bind(productId));
      } else {
        statements.push(insert("Product", { id: productId, ...Object.fromEntries(values), createdAt: now }));
      }
      for (const variant of variants) statements.push(insert("ProductVariant", { id: randomUUID(), productId, ...variant }));
      for (const image of images) statements.push(insert("ProductImage", { id: randomUUID(), productId, ...image }));
      statements.push(insert("ProductSpecification", { productId, ...specification }, true));
      statements.push(insert("NutritionFact", { productId, ...nutrition }, true));
      for (const relatedId of new Set(relatedIds))
        statements.push(insert("_RelatedProducts", { A: productId, B: relatedId }));
      try {
        await database.batch(statements);
      } catch (error) {
        if (error instanceof Error && /UNIQUE constraint/i.test(error.message))
          throw new HttpError(409, "Slug yoki SKU allaqachon mavjud");
        if (error instanceof Error && /FOREIGN KEY constraint/i.test(error.message))
          throw new HttpError(409, "Bog‘langan ma’lumot topilmadi");
        throw error;
      }
      return db.product.findUniqueOrThrow({ where: { id: productId } });
    }
    case "news": {
      const v = withTranslations(newsSchema.parse(input), id, input);
      const data = {
        ...v,
        publishedAt: v.publishedAt ? new Date(v.publishedAt) : null,
      };
      return id
        ? db.news.update({ where: { id }, data })
        : db.news.create({ data });
    }
    case "pages":
    case "settings": {
      const v = withTranslations(contentSchema.parse(input), id, input);
      if ((section === "settings") !== (v.key === "settings"))
        throw new HttpError(400, "Kontent kaliti ushbu bo‘limga mos emas");
      const data = { ...v, data: v.data as Prisma.InputJsonObject };
      if (id && !(await getRecord(section, id)))
        throw new HttpError(404, "Ma’lumot topilmadi");
      return id
        ? db.siteContent.update({ where: { id }, data })
        : db.siteContent.create({ data });
    }
    case "users": {
      const { password, ...data } = userSchema.parse(input);
      void password;
      if (id === actorId && (!data.isActive || data.role !== "SUPER_ADMIN"))
        throw new HttpError(400, "O‘z huquqingizni tushirib bo‘lmaydi");
      if (id) {
        const current = await db.user.findUniqueOrThrow({ where: { id } });
        if (current.role === "SUPER_ADMIN" && current.isActive && (!data.isActive || data.role !== "SUPER_ADMIN") &&
            await db.user.count({ where: { role: "SUPER_ADMIN", isActive: true } }) <= 1)
          throw new HttpError(409, "Oxirgi SUPER_ADMIN saqlanishi kerak");
      }
      const select = { id: true, name: true, email: true, role: true, isActive: true } as const;
      return id
        ? db.user.update({ where: { id }, data, select })
        : db.user.create({ data: { ...data, passwordHash: "" }, select });
    }
    case "partners":
      if (!id) throw new HttpError(400, "Faqat murojaat holatini tahrirlang");
      return db.partnerInquiry.update({
        where: { id },
        data: inquiryStatusSchema.parse(input),
      });
    case "contacts":
      if (!id) throw new HttpError(400, "Faqat murojaat holatini tahrirlang");
      return db.contactInquiry.update({
        where: { id },
        data: inquiryStatusSchema.parse(input),
      });
    case "media":
      if (!id) throw new HttpError(400, "Fayl yuklashdan foydalaning");
      return db.media.update({ where: { id }, data: mediaSchema.parse(input) });
  }
}
export async function deleteRecord(
  section: Section,
  id: string,
  actorId: string,
) {
  switch (section) {
    case "brands":
      return db.brand.delete({ where: { id } });
    case "products":
      return db.product.delete({ where: { id } });
    case "categories":
      return db.category.delete({ where: { id } });
    case "news":
      return db.news.delete({ where: { id } });
    case "pages":
    case "settings":
      throw new HttpError(
        400,
        "Sayt kontentini tahrirlash mumkin, o‘chirish mumkin emas",
      );
    case "users":
      if (id === actorId)
        throw new HttpError(400, "O‘z hisobingizni o‘chirib bo‘lmaydi");
      {
        const target = await db.user.findUniqueOrThrow({ where: { id } });
        if (target.role === "SUPER_ADMIN" && target.isActive &&
            await db.user.count({ where: { role: "SUPER_ADMIN", isActive: true } }) <= 1)
          throw new HttpError(409, "Oxirgi SUPER_ADMIN saqlanishi kerak");
        await db.user.delete({ where: { id } });
        return { id };
      }
    case "contacts":
      return db.contactInquiry.delete({ where: { id } });
    case "partners":
      return db.partnerInquiry.delete({ where: { id } });
    case "media":
      throw new HttpError(
        400,
        "Fayllar ishlatilayotgan sahifalarga zarar bermaslik uchun saqlanadi",
      );
  }
}




