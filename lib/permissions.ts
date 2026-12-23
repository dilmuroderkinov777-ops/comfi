import type { Role } from "@prisma/client";
import type { Section } from "./validation";
export function canManage(role: Role, section: Section) {
  if (role === "SUPER_ADMIN") return true;
  if (section === "users" || section === "settings") return false;
  return (
    role === "ADMIN" ||
    ["brands", "products", "categories", "news", "media"].includes(section)
  );
}
