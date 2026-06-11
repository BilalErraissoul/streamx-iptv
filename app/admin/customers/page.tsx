import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function AdminCustomersPage() {
  const users = await prisma.user.findMany({
    where: { role: "CUSTOMER" },
    include: {
      _count: { select: { orders: true, subscriptions: true } },
    },
    orderBy: { createdAt: "desc" },
    take: 200,
  });

  // Guest buyers (orders without a linked account)
  const guestOrders = await prisma.order.findMany({
    where: { userId: null },
    select: { customerEmail: true },
    distinct: ["customerEmail"],
  });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Customers</h1>
      <p className="mt-1 text-sm text-muted">
        {users.length} registered · {guestOrders.length} guest emails
      </p>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-surface text-muted">
            <tr>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Orders</th>
              <th className="p-3 text-left">Subscriptions</th>
              <th className="p-3 text-left">Joined</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-t border-border">
                <td className="p-3 text-foreground">{u.email}</td>
                <td className="p-3 text-muted">{u.name || "—"}</td>
                <td className="p-3 text-foreground">{u._count.orders}</td>
                <td className="p-3 text-foreground">{u._count.subscriptions}</td>
                <td className="p-3 text-muted">{u.createdAt.toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
