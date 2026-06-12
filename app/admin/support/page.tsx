import Link from "next/link";
import { prisma } from "@/lib/db";
import { StatusBadge } from "@/components/StatusBadge";
import { TicketStatusButton } from "@/components/admin/TicketStatusButton";

export const dynamic = "force-dynamic";

interface Props {
  searchParams: { status?: string };
}

export default async function AdminSupportPage({ searchParams }: Props) {
  const status = (searchParams.status || "ALL").toUpperCase();
  const where: any = {};
  if (status !== "ALL") where.status = status;

  const [tickets, openCount, pendingCount] = await Promise.all([
    prisma.supportTicket.findMany({
      where,
      include: { user: true },
      orderBy: { createdAt: "desc" },
      take: 100,
    }),
    prisma.supportTicket.count({ where: { status: "OPEN" } }),
    prisma.supportTicket.count({ where: { status: "PENDING" } }),
  ]);

  const filters = ["ALL", "OPEN", "PENDING", "CLOSED"];

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Support tickets</h1>
      <p className="mt-1 text-sm text-muted">
        {openCount} open · {pendingCount} in progress
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        {filters.map((f) => (
          <Link
            key={f}
            href={`/admin/support?status=${f}`}
            className={`badge ${
              status === f ? "bg-primary text-white" : "bg-surface text-muted"
            }`}
          >
            {f}
          </Link>
        ))}
      </div>

      <div className="mt-6 space-y-3">
        {tickets.length === 0 ? (
          <p className="text-sm text-muted">No tickets found.</p>
        ) : (
          tickets.map((t) => (
            <div key={t.id} className="card p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-foreground">{t.subject}</h3>
                    <StatusBadge status={t.status} />
                  </div>
                  <p className="mt-1 text-xs text-muted">
                    {t.email} · {t.createdAt.toLocaleString()}
                  </p>
                </div>
                <TicketStatusButton ticketId={t.id} currentStatus={t.status} />
              </div>
              <p className="mt-3 whitespace-pre-wrap text-sm text-foreground/90">
                {t.message}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
