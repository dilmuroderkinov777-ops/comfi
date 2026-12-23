import { notFound } from "next/navigation";
import { adminPage } from "@/lib/auth";
import { isAdminSection, isEditablePageKey } from "@/lib/admin-sections";
import { listRecords } from "@/server/admin";
import { labels } from "@/components/admin/config";
import { MediaUpload } from "@/components/admin/media-upload";
export default async function Listing({
  params,
  searchParams,
}: {
  params: Promise<{ section: string }>;
  searchParams: Promise<{ q?: string; status?: string; saved?: string }>;
}) {
  const { section } = await params;
  if (!isAdminSection(section)) notFound();
  await adminPage(section);
  const query = await searchParams;
  const allRecords = await listRecords(
    section,
    query.q || "",
    query.status || "",
  );
  const records =
    section === "pages"
      ? allRecords.filter(
          (record) => "key" in record && isEditablePageKey(record.key),
        )
      : allRecords;
  const editable = !["media", "partners", "pages", "settings"].includes(
    section,
  );
  return (
    <>
      <nav className="breadcrumbs" aria-label="Admin sahifa yo‘li">
        <a href="/admin">Umumiy ko‘rinish</a>
        <span>/</span>
        <span>{labels[section]}</span>
      </nav>
      <div className="admin-heading">
        <div>
          <span className="admin-eyebrow">CONTENT STUDIO</span>
          <h1>{labels[section]}</h1>
          <p>{records.length} ta yozuv</p>
        </div>
        {editable && (
          <a className="btn" href={`/admin/${section}/new`}>
            + Yangi qo‘shish
          </a>
        )}
      </div>
      {query.saved && (
        <div role="status" className="success">
          O‘zgarishlar saqlandi.
        </div>
      )}
      {section === "media" && <MediaUpload />}
      <form className="admin-search">
        <label htmlFor="admin-q" className="sr-only">
          Qidirish
        </label>
        <input
          id="admin-q"
          name="q"
          placeholder="Qidirish…"
          defaultValue={query.q}
        />
        {section === "partners" && (
          <>
            <label htmlFor="admin-status" className="sr-only">
              Holat
            </label>
            <select name="status" id="admin-status" defaultValue={query.status}>
              <option value="">Barcha holatlar</option>
              {["NEW", "CONTACTED", "CLOSED"].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </>
        )}
        <button className="btn b2">Qidirish</button>
      </form>
      <div className="admin-panel table-wrap">
        {records.length ? (
          <table>
            <thead>
              <tr>
                <th>Nomi / sarlavha</th>
                <th>Holat / ma’lumot</th>
                <th>Amal</th>
              </tr>
            </thead>
            <tbody>
              {records.map((record) => {
                const r = record as unknown as Record<string, unknown>;
                const title = String(
                  r.name ||
                    r.title ||
                    r.companyName ||
                    r.filename ||
                    r.altText ||
                    "Murojaat",
                );
                return (
                  <tr key={String(r.id)}>
                    <td>
                      <a href={`/admin/${section}/${r.id}`}>
                        <strong>{title}</strong>
                      </a>
                      {!!r.email && <small>{String(r.email)}</small>}
                      {!!r.slug && <small>/{String(r.slug)}</small>}
                    </td>
                    <td>
                      {String(
                        r.status ||
                          r.role ||
                          (r.isActive === undefined
                            ? r.key || r.mimeType || "—"
                            : r.isActive
                              ? "Faol"
                              : "Arxiv"),
                      )}
                      {r.isDemo === true && (
                        <span className="demo-tag">Demo</span>
                      )}
                    </td>
                    <td>
                      <a
                        className="table-action"
                        href={`/admin/${section}/${r.id}`}
                      >
                        Tahrirlash ↗
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="empty">
            <p>Ma’lumot topilmadi.</p>
          </div>
        )}
      </div>
    </>
  );
}
