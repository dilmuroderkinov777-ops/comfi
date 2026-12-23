import { notFound } from "next/navigation";
import { adminPage } from "@/lib/auth";
import { isAdminSection, isEditablePageKey } from "@/lib/admin-sections";
import { getRecord } from "@/server/admin";
import { db } from "@/lib/db";
import { EntityEditor } from "@/components/admin/editor";
export default async function EditPage({
  params,
}: {
  params: Promise<{ section: string; id: string }>;
}) {
  const { section, id } = await params;
  if (!isAdminSection(section)) notFound();
  await adminPage(section);
  const isNew = id === "new";
  if (isNew && ["media", "partners", "pages", "settings"].includes(section))
    notFound();
  const [record, brands, categories, products, media] = await Promise.all([
    isNew
      ? Promise.resolve({
          isActive: true,
          isDemo: false,
          sortOrder: 0,
          brandColor: "#FF5B14",
          secondaryColor: "#FFF4EA",
          status: "NEW",
          role: "EDITOR",
          key: section === "settings" ? "settings" : "",
          data: {},
          variants: [],
          images: [],
          specification: { additional: {} },
          nutrition: { additional: {} },
          relatedIds: [],
          lifestyleImages: [],
          password: "",
        })
      : getRecord(section, id),
    db.brand.findMany({
      select: { id: true, name: true },
      orderBy: { sortOrder: "asc" },
    }),
    db.category.findMany({
      select: { id: true, name: true },
      orderBy: { sortOrder: "asc" },
    }),
    db.product.findMany({
      select: { id: true, name: true },
      orderBy: { name: "asc" },
    }),
    db.media.findMany({
      select: { url: true, altText: true },
      orderBy: { createdAt: "desc" },
    }),
  ]);
  if (!record) notFound();
  if (
    section === "pages" &&
    (!("key" in record) || !isEditablePageKey(record.key))
  )
    notFound();
  const assets = [
    { url: "/images/comfi-logo.png", altText: "Asl COMFI logosi" },
    ...Array.from({ length: 10 }, (_, i) => ({
      url: `/images/product-${i}.jpg`,
      altText: `Dizayndagi tasvir ${i + 1}`,
    })),
    ...media,
  ];
  return (
    <EntityEditor
      section={section}
      id={isNew ? null : id}
      initial={JSON.parse(JSON.stringify(record)) as Record<string, unknown>}
      brands={brands}
      categories={categories}
      products={products}
      media={assets}
    />
  );
}
