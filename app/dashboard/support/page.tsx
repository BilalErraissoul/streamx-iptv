import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/admin";
import { StatusBadge } from "@/components/StatusBadge";
import { SupportTicketForm } from "@/components/SupportTicketForm";
import { whatsappLink } from "@/lib/config";

export const dynamic = "force-dynamic";

export default async function SupportPage() {
  const user = await getCurrentUser();
  const userId = (user as any)?.id;

  const tickets = await prisma.supportTicket.findMany({
    where: { OR: [{ userId }, { email: user?.email ?? "" }] },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Support</h1>
      <p className="mt-1 text-sm text-muted">
        Need instant help? Message us on{" "}
        <a
          href={whatsappLink("Hi, I need support with my IPTV subscription.")}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          WhatsApp
        </a>{" "}
        — or open a ticket below.
      </p>

      <div className="mt-6 grid gap-8 lg:grid-cols-2">
        <SupportTicketForm />

        <div>
          <h2 className="font-display text-lg font-bold">Your tickets</h2>
          {tickets.length === 0 ? (
            <p className="mt-3 text-sm text-muted">No tickets yet.</p>
          ) : (
            <div className="mt-3 space-y-3">
              {tickets.map((t) => (
                <div key={t.id} className="card p-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-foreground">{t.subject}</h3>
                    <StatusBadge status={t.status} />
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs text-muted">{t.message}</p>
                  <p className="mt-2 text-[11px] text-muted">
                    {t.createdAt.toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
