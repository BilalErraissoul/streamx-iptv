import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/admin";

const links = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/subscriptions", label: "My Subscriptions" },
  { href: "/dashboard/orders", label: "Order History" },
  { href: "/dashboard/support", label: "Support" },
];

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login?callbackUrl=/dashboard");

  return (
    <div className="container-px py-10">
      <div className="grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside>
          <h2 className="font-display text-lg font-bold">My Account</h2>
          <p className="mt-1 truncate text-xs text-muted">{user.email}</p>
          <p className="mt-0.5 text-[11px] text-muted">Customer area</p>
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
            {(user as any).role === "ADMIN" && (
              <Link
                href="/admin"
                className="rounded-lg px-3 py-2 text-sm text-accent transition hover:bg-surface"
              >
                Admin Panel →
              </Link>
            )}
          </nav>
        </aside>
        <div>{children}</div>
      </div>
    </div>
  );
}
