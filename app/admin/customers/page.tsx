import Link from "next/link";
import { prisma } from "@/lib/db";
import { daysLeft, formatDaysLeft } from "@/lib/admin-stats";
import { StatusBadge } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const now = new Date();

  const [users, guestEmails, allSubs, allOrders] = await Promise.all([
    prisma.user.findMany({
      where: { role: "CUSTOMER" },
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
    prisma.order.findMany({
      where: { userId: null },
      select: { customerEmail: true, customerName: true, createdAt: true, totalAmount: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.subscription.findMany({
      include: { product: true, order: true },
      orderBy: { endDate: "desc" },
    }),
    prisma.order.findMany({
      select: { customerEmail: true, totalAmount: true, status: true, createdAt: true },
      where: { status: { in: ["PAID", "DELIVERED"] } },
    }),
  ]);

  // Build guest list (unique emails)
  const guestMap = new Map<
    string,
    { email: string; name: string | null; orders: number; spent: number; lastOrder: Date }
  >();
  for (const o of guestEmails) {
    const e = o.customerEmail.toLowerCase();
    const cur = guestMap.get(e) ?? {
      email: e,
      name: o.customerName,
      orders: 0,
      spent: 0,
      lastOrder: o.createdAt,
    };
    cur.orders++;
    if (o.createdAt > cur.lastOrder) cur.lastOrder = o.createdAt;
    guestMap.set(e, cur);
  }
  for (const o of allOrders) {
    const g = guestMap.get(o.customerEmail.toLowerCase());
    if (g) g.spent += o.totalAmount;
  }

  function subInfo(email: string) {
    const subs = allSubs.filter(
      (s) => s.order.customerEmail.toLowerCase() === email.toLowerCase()
    );
    const active = subs.find((s) => s.endDate > now && s.status === "ACTIVE");
    const totalSpent = allOrders
      .filter((o) => o.customerEmail.toLowerCase() === email.toLowerCase())
      .reduce((sum, o) => sum + o.totalAmount, 0);
    return {
      totalSubs: subs.length,
      active,
      daysLeft: active ? daysLeft(active.endDate) : null,
      totalSpent,
      orderCount: allOrders.filter(
        (o) => o.customerEmail.toLowerCase() === email.toLowerCase()
      ).length,
    };
  }

  const guestList = Array.from(guestMap.values()).filter(
    (g) => !users.some((u) => u.email.toLowerCase() === g.email)
  );

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Customers</h1>
      <p className="mt-1 text-sm text-muted">
        {users.length} registered accounts · {guestList.length} guest buyers (no
        account)
      </p>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[960px] text-sm">
          <thead className="bg-surface text-muted">
            <tr>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Type</th>
              <th className="p-3 text-left">Orders</th>
              <th className="p-3 text-left">Total spent</th>
              <th className="p-3 text-left">Active plan</th>
              <th className="p-3 text-left">Time left</th>
              <th className="p-3 text-left">Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => {
              const info = subInfo(u.email);
              return (
                <tr key={u.id} className="border-t border-border">
                  <td className="p-3">
                    <div className="text-foreground">{u.email}</div>
                    {u.name && <div className="text-xs text-muted">{u.name}</div>}
                  </td>
                  <td className="p-3">
                    <span className="badge bg-primary/15 text-primary">Registered</span>
                  </td>
                  <td className="p-3">{info.orderCount}</td>
                  <td className="p-3 font-medium">${info.totalSpent.toFixed(2)}</td>
                  <td className="p-3 text-muted">
                    {info.active?.product.name ?? "—"}
                  </td>
                  <td className="p-3">
                    {info.daysLeft != null ? (
                      <span
                        className={
                          info.daysLeft <= 7 ? "text-accent font-semibold" : "text-success"
                        }
                      >
                        {formatDaysLeft(info.daysLeft)}
                      </span>
                    ) : (
                      <StatusBadge status="EXPIRED" />
                    )}
                  </td>
                  <td className="p-3 text-muted">{u.createdAt.toLocaleDateString()}</td>
                </tr>
              );
            })}
            {guestList.map((g) => {
              const info = subInfo(g.email);
              return (
                <tr key={g.email} className="border-t border-border bg-surface/20">
                  <td className="p-3">
                    <div className="text-foreground">{g.email}</div>
                    {g.name && <div className="text-xs text-muted">{g.name}</div>}
                  </td>
                  <td className="p-3">
                    <span className="badge bg-muted/15 text-muted">Guest</span>
                  </td>
                  <td className="p-3">{info.orderCount || g.orders}</td>
                  <td className="p-3 font-medium">${info.totalSpent.toFixed(2)}</td>
                  <td className="p-3 text-muted">
                    {info.active?.product.name ?? "—"}
                  </td>
                  <td className="p-3">
                    {info.daysLeft != null ? (
                      <span className="text-success">{formatDaysLeft(info.daysLeft)}</span>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td className="p-3 text-muted">{g.lastOrder.toLocaleDateString()}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p className="mt-4 text-xs text-muted">
        Tip: guest buyers purchased without creating an account. Encourage them to
        register with the same email to access credentials in their dashboard.
      </p>
    </div>
  );
}
