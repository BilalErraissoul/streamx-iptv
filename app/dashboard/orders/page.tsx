import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/admin";
import { StatusBadge } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

export default async function OrderHistoryPage() {
  const user = await getCurrentUser();
  const userId = (user as any)?.id;

  const orders = await prisma.order.findMany({
    where: { OR: [{ userId }, { customerEmail: user?.email ?? "" }] },
    include: { product: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Order history</h1>

      {orders.length === 0 ? (
        <p className="mt-6 text-muted">No orders yet.</p>
      ) : (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="bg-surface text-muted">
              <tr>
                <th className="p-3 text-left">Order ID</th>
                <th className="p-3 text-left">Plan</th>
                <th className="p-3 text-left">Method</th>
                <th className="p-3 text-left">Amount</th>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-t border-border">
                  <td className="p-3 font-mono text-xs text-muted">{o.id.slice(0, 10)}…</td>
                  <td className="p-3 text-foreground">{o.product.name}</td>
                  <td className="p-3 text-muted">{o.paymentMethod}</td>
                  <td className="p-3 text-foreground">${o.totalAmount.toFixed(2)}</td>
                  <td className="p-3 text-muted">{o.createdAt.toLocaleDateString()}</td>
                  <td className="p-3"><StatusBadge status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
