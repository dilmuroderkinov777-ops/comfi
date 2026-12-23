import { adminPage } from "@/lib/auth";
import { AdminShell } from "@/components/admin/shell";
export default async function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await adminPage();
  return (
    <AdminShell user={{ name: user.name, role: user.role }}>
      {children}
    </AdminShell>
  );
}
