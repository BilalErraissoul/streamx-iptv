import Link from "next/link";
import { prisma } from "@/lib/db";
import { StatusBadge } from "@/components/StatusBadge";
import { AdminOrderActions } from "@/components/AdminOrderActions";
import type { OrderStatus, PaymentMethod } from "@prisma/client";

export const dynamic = "force-dynamic";

const statusFilters = ["ALL", "PENDING", "PAID", "DELIVERED", "CANCELLED"];
const methodFilters = ["ALL", "STRIPE", "PAYPAL", "CRYPTO", "MANUAL"];

interface Props {
  searchParams: { status?: string; method?: string };
}

export default async function AdminOrdersPage({ searchParams }: Props) {
  const status = (searchParams.status || "ALL").toUpperCase();
  const method = (searchParams.method || "ALL").toUpperCase();

  const where: any = {};
  if (status !== "ALL") where.status = status as OrderStatus;
  if (method !== "ALL") where.paymentMethod = method as PaymentMethod;

  const orders = await prisma.order.findMany({
    where,
    include: { product: true },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  const buildHref = (s: string, m: string) =>
    `/admin/orders?status=${s}&method=${m}`;

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Orders</h1>

      <div className="mt-5 space-y-3">
        <div className="flex flex-wrap gap-2">
          {statusFilters.map((s) => (
            <Link
              key={s}
              href={buildHref(s, method)}
              className={`badge ${
                status === s ? "bg-primary text-white" : "bg-surface text-muted"
              }`}
            >
              {s}
            </Link>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {methodFilters.map((m) => (
            <Link
              key={m}
              href={buildHref(status, m)}
              className={`badge ${
                method === m ? "bg-accent text-background" : "bg-surface text-muted"
              }`}
            >
              {m}
            </Link>
          ))}
        </div>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[820px] text-sm">
          <thead className="bg-surface text-muted">
            <tr>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Plan</th>
              <th className="p-3 text-left">Amount</th>
              <th className="p-3 text-left">Method</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-muted">
                  No orders match these filters.
                </td>
              </tr>
            ) : (
              orders.map((o) => (
                <tr key={o.id} className="border-t border-border align-top">
                  <td className="p-3">
                    <div className="text-foreground">{o.customerEmail}</div>
                    <div className="font-mono text-[11px] text-muted">{o.id.slice(0, 12)}…</div>
                  </td>
                  <td className="p-3 text-muted">{o.product.name}</td>
                  <td className="p-3 text-foreground">${o.totalAmount.toFixed(2)}</td>
                  <td className="p-3 text-muted">{o.paymentMethod}</td>
                  <td className="p-3 text-muted">{o.createdAt.toLocaleDateString()}</td>
                  <td className="p-3"><StatusBadge status={o.status} /></td>
                  <td className="p-3">
                    <AdminOrderActions orderId={o.id} status={o.status} />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
