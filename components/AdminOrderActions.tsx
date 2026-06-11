"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function AdminOrderActions({
  orderId,
  status,
}: {
  orderId: string;
  status: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const action = async (resend = false) => {
    setLoading(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/orders/${orderId}/deliver`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resend }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setMsg(data.delivered ? "✓ Delivered" : data.reason || "Done");
      router.refresh();
    } catch (e: any) {
      setMsg(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-start gap-1">
      {status !== "DELIVERED" ? (
        <button
          onClick={() => action(false)}
          disabled={loading}
          className="rounded-lg bg-success/15 px-3 py-1.5 text-xs font-semibold text-success transition hover:bg-success/25 disabled:opacity-50"
        >
          {loading ? "..." : "Mark paid & deliver"}
        </button>
      ) : (
        <button
          onClick={() => action(true)}
          disabled={loading}
          className="rounded-lg border border-border px-3 py-1.5 text-xs text-muted transition hover:text-foreground disabled:opacity-50"
        >
          {loading ? "..." : "Resend email"}
        </button>
      )}
      {msg && <span className="text-[11px] text-muted">{msg}</span>}
    </div>
  );
}
