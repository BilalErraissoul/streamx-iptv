"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function TicketStatusButton({
  ticketId,
  currentStatus,
}: {
  ticketId: string;
  currentStatus: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const update = async (status: string) => {
    setLoading(true);
    await fetch(`/api/admin/tickets/${ticketId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    router.refresh();
    setLoading(false);
  };

  if (currentStatus === "CLOSED") {
    return <span className="text-xs text-muted">Closed</span>;
  }

  return (
    <div className="flex gap-1">
      {currentStatus === "OPEN" && (
        <button
          disabled={loading}
          onClick={() => update("PENDING")}
          className="rounded-lg bg-primary/15 px-2 py-1 text-xs text-primary"
        >
          In progress
        </button>
      )}
      <button
        disabled={loading}
        onClick={() => update("CLOSED")}
        className="rounded-lg border border-border px-2 py-1 text-xs text-muted"
      >
        Close
      </button>
    </div>
  );
}
