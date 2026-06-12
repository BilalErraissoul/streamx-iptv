import Link from "next/link";
import { prisma } from "@/lib/db";
import { daysLeft, formatDaysLeft } from "@/lib/admin-stats";
import { StatusBadge } from "@/components/StatusBadge";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: { filter?: string };
}

export default async function AdminSubscriptionsPage({ searchParams }: Props) {
  const filter = (searchParams.filter || "all").toLowerCase();
  const now = new Date();
  const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const where: any = {};
  if (filter === "active") {
    where.status = "ACTIVE";
    where.endDate = { gt: now };
  } else if (filter === "expiring") {
    where.status = "ACTIVE";
    where.endDate = { gt: now, lte: in7Days };
  } else if (filter === "expired") {
    where.OR = [{ status: "EXPIRED" }, { endDate: { lte: now } }];
  }

  const [subs, counts, allCount] = await Promise.all([
    prisma.subscription.findMany({
      where,
      include: { product: true, order: true, user: true },
      orderBy: { endDate: "asc" },
      take: 200,
    }),
    Promise.all([
      prisma.subscription.count({
        where: { status: "ACTIVE", endDate: { gt: now } },
      }),
      prisma.subscription.count({
        where: { status: "ACTIVE", endDate: { gt: now, lte: in7Days } },
      }),
      prisma.subscription.count({
        where: { OR: [{ status: "EXPIRED" }, { endDate: { lte: now } }] },
      }),
    ]),
    prisma.subscription.count(),
  ]);

  const [activeCount, expiringCount, expiredCount] = counts;
  const filters = [
    { id: "all", label: "All", count: allCount },
    { id: "active", label: "Active", count: activeCount },
    { id: "expiring", label: "Expiring ≤7d", count: expiringCount },
    { id: "expired", label: "Expired", count: expiredCount },
  ];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Subscriptions</h1>
      <p className="mt-1 text-sm text-muted">
        Track every client line — see how much time is left on each plan.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {filters.map((f) => (
          <Link
            key={f.id}
            href={`/admin/subscriptions?filter=${f.id}`}
            className={`badge ${
              filter === f.id ? "bg-primary text-white" : "bg-surface text-muted"
            }`}
          >
            {f.label} ({f.id === "all" && filter !== "all" ? "…" : f.count})
          </Link>
        ))}
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[900px] text-sm">
          <thead className="bg-surface text-muted">
            <tr>
              <th className="p-3 text-left">Customer</th>
              <th className="p-3 text-left">Plan</th>
              <th className="p-3 text-left">Started</th>
              <th className="p-3 text-left">Expires</th>
              <th className="p-3 text-left">Time left</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {subs.length === 0 ? (
              <tr>
                <td colSpan={7} className="p-8 text-center text-muted">
                  No subscriptions match this filter.
                </td>
              </tr>
            ) : (
              subs.map((s) => {
                const left = daysLeft(s.endDate);
                const expired = left <= 0;
                const status = expired ? "EXPIRED" : s.status;
                return (
                  <tr key={s.id} className="border-t border-border align-top">
                    <td className="p-3">
                      <div className="text-foreground">{s.order.customerEmail}</div>
                      {s.user?.name && (
                        <div className="text-xs text-muted">{s.user.name}</div>
                      )}
                    </td>
                    <td className="p-3 text-muted">{s.product.name}</td>
                    <td className="p-3 text-muted">
                      {s.startDate.toLocaleDateString()}
                    </td>
                    <td className="p-3 text-muted">
                      {s.endDate.toLocaleDateString()}
                    </td>
                    <td className="p-3">
                      <span
                        className={`font-semibold ${
                          expired
                            ? "text-muted"
                            : left <= 7
                              ? "text-accent"
                              : "text-success"
                        }`}
                      >
                        {formatDaysLeft(left)}
                      </span>
                    </td>
                    <td className="p-3">
                      <StatusBadge status={status} />
                    </td>
                    <td className="p-3">
                      <Link
                        href={`/checkout/${s.product.slug}`}
                        className="text-xs text-primary hover:underline"
                      >
                        Renew link
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
