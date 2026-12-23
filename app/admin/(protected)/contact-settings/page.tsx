import { adminPage } from "@/lib/auth";
import { getContactSettings } from "@/server/contact-settings";
import { ContactSettingsEditor } from "@/components/admin/contact-settings-editor";

export default async function ContactSettingsPage() {
  await adminPage("settings");
  return <ContactSettingsEditor initial={await getContactSettings()} />;
}
