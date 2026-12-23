"use client";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { Role } from "@prisma/client";
import {
  adminNavigationSections,
  adminPermissionSection,
} from "@/lib/admin-sections";
import { canManage } from "@/lib/permissions";
import { labels } from "./config";
export function AdminShell({
  children,
  user,
}: {
  children: React.ReactNode;
  user: { name: string; role: Role };
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  return (
    <div className="admin-shell" lang="uz">
      <aside className={open ? "admin-sidebar expanded" : "admin-sidebar"}>
        <a href="/admin" className="admin-logo">
          Comfi<span>Foods</span>
          <small>CONTENT STUDIO</small>
        </a>
        <nav aria-label="Admin navigatsiya">
          <a
            href="/admin"
            className={pathname === "/admin" ? "active" : ""}
            onClick={() => setOpen(false)}
          >
            ◎ Umumiy ko‘rinish
          </a>
          {adminNavigationSections
            .filter((s) => canManage(user.role, adminPermissionSection(s)))
            .map((s) => (
              <a
                key={s}
                href={`/admin/${s}`}
                className={pathname.startsWith(`/admin/${s}`) ? "active" : ""}
                onClick={() => setOpen(false)}
              >
                {labels[s]}
              </a>
            ))}
        </nav>
        <a className="view-site" href="/" target="_blank">
          Saytni ko‘rish ↗
        </a>
      </aside>
      <div className="admin-workspace">
        <header className="admin-topbar">
          <button
            className="admin-menu"
            onClick={() => setOpen(!open)}
            aria-label="Admin menyu"
            aria-expanded={open}
          >
            ☰
          </button>
          <span>
            {user.name}
            <small>{user.role}</small>
          </span>
          <a
            className="logout-button"
            href="/signout-with-chatgpt?return_to=%2F"
            target="_top"
          >
            Chiqish ↗
          </a>
        </header>
        <div className="admin-main">{children}</div>
      </div>
    </div>
  );
}
