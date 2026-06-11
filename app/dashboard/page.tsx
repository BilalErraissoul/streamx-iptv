import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/admin";
import { StatusBadge } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

export default async function DashboardOverview() {
  const user = await getCurrentUser();
  const userId = (user as any)?.id;

  const [subscriptions, orders] = await Promise.all([
    prisma.subscription.findMany({
      where: { userId },
      include: { product: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.order.findMany({
      where: { OR: [{ userId }, { customerEmail: user?.email ?? "" }] },
      include: { product: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
  ]);

  const active = subscriptions.filter(
    (s) => s.status === "ACTIVE" && s.endDate > new Date()
  );

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Welcome back 👋</h1>
      <p className="mt-1 text-sm text-muted">
        Here&apos;s an overview of your account.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        <div className="card p-5">
          <div className="text-xs text-muted">Active subscriptions</div>
          <div className="mt-1 font-display text-3xl font-bold text-success">{active.length}</div>
        </div>
        <div className="card p-5">
          <div className="text-xs text-muted">Total orders</div>
          <div className="mt-1 font-display text-3xl font-bold">{orders.length}</div>
        </div>
        <div className="card p-5">
          <div className="text-xs text-muted">Need help?</div>
          <Link href="/dashboard/support" className="mt-1 inline-block text-sm text-primary hover:underline">
            Open a ticket →
          </Link>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between">
        <h2 className="font-display text-lg font-bold">Recent orders</h2>
        <Link href="/dashboard/orders" className="text-sm text-primary hover:underline">
          View all
        </Link>
      </div>

      {orders.length === 0 ? (
        <div className="card mt-4 p-8 text-center">
          <p className="text-muted">You haven&apos;t placed any orders yet.</p>
          <Link href="/pricing" className="btn-accent mt-4">Browse plans</Link>
        </div>
      ) : (
        <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[520px] text-sm">
            <thead className="bg-surface text-muted">
              <tr>
                <th className="p-3 text-left">Plan</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Amount</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-border">
                  <td className="p-3 text-foreground">{o.product.name}</td>
                  <td className="p-3 text-muted">{o.createdAt.toLocaleDateString()}</td>
                  <td className="p-3 text-foreground">${o.totalAmount.toFixed(2)}</td>
                  <td className="p-3"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="mt-8">
        <Link href="/dashboard/subscriptions" className="btn-primary">
          View my credentials →
        </Link>
      </div>
    </div>
  );
}
