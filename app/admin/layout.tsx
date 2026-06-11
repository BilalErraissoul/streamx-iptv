import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/admin";

const links = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/email", label: "Bulk Email" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?callbackUrl=/admin");
  if ((user as any).role !== "ADMIN") redirect("/dashboard");

  return (
    <div className="container-px py-10">
      <div className="grid gap-8 lg:grid-cols-[200px_1fr]">
        <aside>
          <h2 className="font-display text-lg font-bold">
            Admin <span className="text-accent">Panel</span>
          </h2>
          <nav className="mt-5 flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded-lg px-3 py-2 text-sm text-muted transition hover:bg-surface hover:text-foreground"
              >
                {l.label}
              </Link>
            ))}
            <Link
              href="/dashboard"
              className="mt-2 rounded-lg px-3 py-2 text-xs text-muted hover:text-foreground"
            >
              ← Customer view
            </Link>
          </nav>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
