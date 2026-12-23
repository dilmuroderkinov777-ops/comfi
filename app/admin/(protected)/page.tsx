import { db } from "@/lib/db";
import { adminPage } from "@/lib/auth";
import { canManage } from "@/lib/permissions";
import { sections } from "@/lib/validation";
import {
  adminNavigationSections,
  adminPermissionSection,
} from "@/lib/admin-sections";
import { labels } from "@/components/admin/config";
export default async function Dashboard({
  searchParams,
}: {
  searchParams: Promise<{ denied?: string }>;
}) {
  const user = await adminPage();
  const [brands, products, partners] = await Promise.all([
    db.brand.count(),
    db.product.count(),
    canManage(user.role, "partners")
      ? db.partnerInquiry.count({ where: { status: "NEW" } })
      : 0,
  ]);
  const denied = (await searchParams).denied;
  return (
    <>
      <div className="admin-heading">
        <div>
          <span className="admin-eyebrow">COMFI FOODS / DASHBOARD</span>
          <h1>Umumiy ko‘rinish</h1>
          <p>Brendlar, mahsulotlar va sayt kontentini boshqaring.</p>
        </div>
        <a href="/" target="_blank" className="btn b2">
          Saytni ko‘rish ↗
        </a>
      </div>
      {denied && (
        <p role="alert" className="field-error">
          Bu bo‘lim uchun ruxsatingiz yo‘q.
        </p>
      )}
      <div className="dashboard-stats">
        {[
          ["brands", brands],
          ["products", products],
          ["partners", partners],
        ]
          .filter(([s]) => canManage(user.role, s as (typeof sections)[number]))
          .map(([s, n]) => (
            <a href={`/admin/${s}`} key={s} className="dashboard-stat">
              <span>{labels[s as (typeof sections)[number]]}</span>
              <b>{n}</b>
              <small>Bo‘limga o‘tish ↗</small>
            </a>
          ))}
      </div>
      <div className="admin-panel">
        <h2>Ishni boshlash</h2>
        <div className="quick-links">
          {adminNavigationSections
            .filter((s) => canManage(user.role, adminPermissionSection(s)))
            .map((s) => (
              <a href={`/admin/${s}`} key={s}>
                {labels[s]} <span>↗</span>
              </a>
            ))}
        </div>
      </div>
    </>
  );
}
