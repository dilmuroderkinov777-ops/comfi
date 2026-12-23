import { redirect } from "next/navigation";
import { env } from "cloudflare:workers";
import { getChatGPTUser } from "@/app/chatgpt-auth";
import { db } from "./db";
import { canManage } from "./permissions";
import type { Section } from "./validation";
import { HttpError } from "./http";

export async function currentUser() {
  const identity = await getChatGPTUser();
  if (!identity) return null;
  const email = identity.email.toLowerCase();
  let user = await db.user.findUnique({ where: { email } });
  if (!user && email === env.COMFI_ADMIN_EMAIL?.trim().toLowerCase()) {
    user = await db.user.upsert({
      where: { email },
      update: {},
      create: { email, name: identity.displayName, role: "SUPER_ADMIN", passwordHash: "" },
    });
  }
  return user?.isActive ? user : null;
}

export async function adminPage(section?: Section) {
  const user = await currentUser();
  if (!user) redirect("/admin/login");
  if (section && !canManage(user.role, section)) redirect("/admin?denied=1");
  return user;
}

export async function authorize(section: Section) {
  const user = await currentUser();
  if (!user) throw new HttpError(401, "Avval hisobingizga kiring");
  if (!canManage(user.role, section))
    throw new HttpError(403, "Bu amal uchun ruxsat yo‘q");
  return user;
}
