import Link from "next/link";
import { getAdminStats, formatDaysLeft } from "@/lib/admin-stats";
import { StatusBadge } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const stats = await getAdminStats();

  const cards = [
    {
      label: "Total revenue",
      value: `$${stats.totalRevenue.toFixed(2)}`,
      sub: "All time",
      color: "text-accent",
    },
    {
      label: "Revenue today",
      value: `$${stats.revenueToday.toFixed(2)}`,
      sub: "Since midnight",
      color: "text-success",
    },
    {
      label: "Revenue this month",
      value: `$${stats.revenueMonth.toFixed(2)}`,
      sub: "Current month",
      color: "text-primary",
    },
    {
      label: "Total orders",
      value: stats.totalOrders,
      sub: `${stats.pendingManual} pending manual`,
      color: "text-foreground",
    },
    {
      label: "Active subscriptions",
      value: stats.activeSubs,
      sub: `${stats.expiringSoon} expiring in 7 days`,
      color: "text-success",
    },
    {
      label: "Customers",
      value: stats.totalCustomers,
      sub: `${stats.registeredCustomers} registered · ${stats.guestCustomers} guest`,
      color: "text-foreground",
    },
    {
      label: "Expired subs",
      value: stats.expiredSubs,
      sub: "Renewal opportunity",
      color: "text-muted",
    },
    {
      label: "Open tickets",
      value: stats.openTickets,
      sub: "Need response",
      color: stats.openTickets > 0 ? "text-accent" : "text-muted",
    },
  ];

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold">Admin Dashboard</h1>
          <p className="mt-1 text-sm text-muted">
            Overview of your IPTV business — revenue, clients & subscriptions.
          </p>
        </div>
        <div className="flex gap-2">
          <Link href="/admin/orders?status=PENDING" className="btn-outline text-xs">
            Pending orders
          </Link>
          <Link href="/admin/products" className="btn-primary text-xs">
            Manage products
          </Link>
        </div>
      </div>

      {stats.pendingManual > 0 && (
        <div className="mt-6 rounded-xl border border-accent/30 bg-accent/10 p-4 text-sm text-accent">
          🕒 {stats.pendingManual} manual payment(s) waiting for confirmation.{" "}
          <Link href="/admin/orders?status=PENDING" className="underline">
            Review now →
          </Link>
        </div>
      )}

      {stats.expiringSoon > 0 && (
        <div className="mt-4 rounded-xl border border-primary/30 bg-primary/10 p-4 text-sm text-primary">
          ⏰ {stats.expiringSoon} subscription(s) expire within 7 days.{" "}
          <Link href="/admin/subscriptions?filter=expiring" className="underline">
            View them →
          </Link>
        </div>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="card p-5">
            <div className="text-xs text-muted">{c.label}</div>
            <div className={`mt-1 font-display text-2xl font-bold ${c.color}`}>
              {c.value}
            </div>
            <div className="mt-1 text-[11px] text-muted">{c.sub}</div>
          </div>
        ))}
      </div>

      {/* Revenue by payment method */}
      {stats.revenueByMethod.length > 0 && (
        <div className="mt-8">
          <h2 className="font-display text-lg font-bold">Revenue by payment method</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stats.revenueByMethod.map((r) => (
              <div key={r.paymentMethod} className="card p-4">
                <div className="text-xs text-muted">{r.paymentMethod}</div>
                <div className="mt-1 font-display text-xl font-bold">
                  ${(r._sum.totalAmount ?? 0).toFixed(2)}
                </div>
                <div className="text-[11px] text-muted">{r._count} orders</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 grid gap-8 xl:grid-cols-2">
        {/* Expiring subscriptions */}
        <div>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Expiring soon</h2>
            <Link
              href="/admin/subscriptions"
              className="text-sm text-primary hover:underline"
            >
              View all →
            </Link>
          </div>
          <div className="mt-4 space-y-2">
            {stats.recentSubs.length === 0 ? (
              <p className="text-sm text-muted">No active subscriptions yet.</p>
            ) : (
              stats.recentSubs.map((s) => (
                <div
                  key={s.id}
                  className="card flex items-center justify-between gap-3 p-4"
                >
                  <div className="min-w-0">
                    <div className="truncate text-sm font-medium text-foreground">
                      {s.order.customerEmail}
                    </div>
                    <div className="text-xs text-muted">{s.product.name}</div>
                  </div>
                  <div className="text-right">
                    <div
                      className={`text-xs font-semibold ${
                        s.daysLeft <= 7 ? "text-accent" : "text-success"
                      }`}
                    >
                      {formatDaysLeft(s.daysLeft)}
                    </div>
                    <div className="text-[11px] text-muted">
                      {s.endDate.toLocaleDateString()}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent orders */}
        <div>
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold">Recent orders</h2>
            <Link href="/admin/orders" className="text-sm text-primary hover:underline">
              View all →
            </Link>
          </div>
          <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-sm">
              <thead className="bg-surface text-muted">
                <tr>
                  <th className="p-3 text-left">Customer</th>
                  <th className="p-3 text-left">Plan</th>
                  <th className="p-3 text-left">$</th>
                  <th className="p-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.map((o) => (
                  <tr key={o.id} className="border-t border-border">
                    <td className="p-3 text-foreground">{o.customerEmail}</td>
                    <td className="p-3 text-muted">{o.product.name}</td>
                    <td className="p-3">${o.totalAmount.toFixed(2)}</td>
                    <td className="p-3">
                      <StatusBadge status={o.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
