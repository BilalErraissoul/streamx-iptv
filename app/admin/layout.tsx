import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/admin";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?callbackUrl=/admin");
  if ((user as any).role !== "ADMIN") redirect("/dashboard");

  return (
    <AdminShell userEmail={user.email ?? ""}>{children}</AdminShell>
  );
}
