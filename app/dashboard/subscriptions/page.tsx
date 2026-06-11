import Link from "next/link";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/admin";
import { StatusBadge } from "@/components/StatusBadge";
import { CredentialBox } from "@/components/CredentialBox";

export const dynamic = "force-dynamic";

interface Creds {
  m3uUrl: string;
  xtreamHost: string;
  xtreamUser: string;
  xtreamPass: string;
  portalUrl?: string | null;
}

export default async function SubscriptionsPage() {
  const user = await getCurrentUser();
  const userId = (user as any)?.id;

  const subscriptions = await prisma.subscription.findMany({
    where: { OR: [{ userId }, { order: { customerEmail: user?.email ?? "" } }] },
    include: { product: true, order: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">My subscriptions</h1>
      <p className="mt-1 text-sm text-muted">
        Your active lines and credentials. Tap copy to use them in any IPTV app.
      </p>

      {subscriptions.length === 0 ? (
        <div className="card mt-6 p-8 text-center">
          <p className="text-muted">No subscriptions yet.</p>
          <Link href="/pricing" className="btn-accent mt-4">Get a subscription</Link>
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          {subscriptions.map((sub) => {
            let creds: Creds | null = null;
            try {
              creds = JSON.parse(sub.credentials);
            } catch {
              creds = null;
            }
            const expired = sub.endDate < new Date();
            const status = expired ? "EXPIRED" : sub.status;

            return (
              <div key={sub.id} className="card p-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-display text-lg font-bold">{sub.product.name}</h2>
                    <p className="text-xs text-muted">
                      {sub.startDate.toLocaleDateString()} →{" "}
                      {sub.endDate.toLocaleDateString()}
                    </p>
                  </div>
                  <StatusBadge status={status} />
                </div>

                {creds && (
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <CredentialBox label="M3U Playlist URL" value={creds.m3uUrl} />
                    </div>
                    <CredentialBox label="Xtream Host" value={creds.xtreamHost} />
                    <CredentialBox label="Xtream Username" value={creds.xtreamUser} />
                    <CredentialBox label="Xtream Password" value={creds.xtreamPass} />
                    {creds.portalUrl && (
                      <CredentialBox label="Portal URL" value={creds.portalUrl} />
                    )}
                  </div>
                )}

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href={`/checkout/${sub.product.slug}`}
                    className={expired ? "btn-accent" : "btn-outline"}
                  >
                    {expired ? "Renew now" : "Renew / Extend"}
                  </Link>
                  <Link href="/setup" className="btn-outline">
                    Setup guides
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
