import type { Section } from "./validation";

export const adminSections = [
  "brands",
  "products",
  "categories",
  "pages",
  "media",
  "partners",
  "users",
  "settings",
] as const satisfies readonly Section[];

export const adminNavigationSections = [
  ...adminSections,
  "contact-settings",
] as const;

export function adminPermissionSection(
  section: (typeof adminNavigationSections)[number],
): Section {
  return section === "contact-settings" ? "settings" : section;
}

export const editablePageKeys = [
  "hero",
  "holding-statistics",
  "partners",
] as const;

export function isAdminSection(
  value: string,
): value is (typeof adminSections)[number] {
  return (adminSections as readonly string[]).includes(value);
}

export function isEditablePageKey(value: string) {
  return (editablePageKeys as readonly string[]).includes(value);
}
