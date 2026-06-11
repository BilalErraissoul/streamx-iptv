import Link from "next/link";
import { prisma } from "@/lib/db";
import { StatusBadge } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}
function startOfMonth() {
  const d = new Date();
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d;
}

export default async function AdminDashboard() {
  const [totalOrders, paidToday, paidMonth, activeSubs, pendingManual, recent] =
    await Promise.all([
      prisma.order.count(),
      prisma.order.findMany({
        where: {
          status: { in: ["PAID", "DELIVERED"] },
          createdAt: { gte: startOfToday() },
        },
        select: { totalAmount: true },
      }),
      prisma.order.findMany({
        where: {
          status: { in: ["PAID", "DELIVERED"] },
          createdAt: { gte: startOfMonth() },
        },
        select: { totalAmount: true },
      }),
      prisma.subscription.count({
        where: { status: "ACTIVE", endDate: { gt: new Date() } },
      }),
      prisma.order.count({
        where: { status: "PENDING", paymentMethod: "MANUAL" },
      }),
      prisma.order.findMany({
        include: { product: true },
        orderBy: { createdAt: "desc" },
        take: 8,
      }),
    ]);

  const revToday = paidToday.reduce((s, o) => s + o.totalAmount, 0);
  const revMonth = paidMonth.reduce((s, o) => s + o.totalAmount, 0);

  const cards = [
    { label: "Total orders", value: totalOrders },
    { label: "Revenue today", value: `$${revToday.toFixed(2)}` },
    { label: "Revenue this month", value: `$${revMonth.toFixed(2)}` },
    { label: "Active subscriptions", value: activeSubs },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Dashboard</h1>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="card p-5">
            <div className="text-xs text-muted">{c.label}</div>
            <div className="mt-1 font-display text-2xl font-bold">{c.value}</div>
          </div>
        ))}
      </div>

      {pendingManual > 0 && (
        <div className="mt-6 rounded-xl border border-accent/30 bg-accent/10 p-4 text-sm text-accent">
          🕒 {pendingManual} manual order(s) awaiting payment confirmation.{" "}
          <Link href="/admin/orders?status=PENDING" className="underline">
            Review them →
          </Link>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between">
        <h2 className="font-display text-lg font-bold">Recent orders</h2>
        <Link href="/admin/orders" className="text-sm text-primary hover:underline">
          View all
        </Link>
      </div>

      <div className="mt-4 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-surface text-muted">
            <tr>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Plan</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Method</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>
          <tbody>
            {recent.map((o) => (
              <tr key={o.id} className="border-t border-border">
                <td className="p-3 text-foreground">{o.customerEmail}</td>
                <td className="p-3 text-muted">{o.product.name}</td>
                <td className="p-3 text-foreground">${o.totalAmount.toFixed(2)}</td>
                <td className="p-3 text-muted">{o.paymentMethod}</td>
                <td className="p-3"><StatusBadge status={o.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
