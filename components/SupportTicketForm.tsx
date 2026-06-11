"use client";

import { useState } from "react";

export function SupportTicketForm() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    try {
      const res = await fetch("/api/support", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, message }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setStatus("done");
      setSubject("");
      setMessage("");
    } catch (e: any) {
      setError(e.message);
      setStatus("error");
    }
  };

  if (status === "done") {
    return (
      <div className="card p-6 text-center">
        <div className="text-3xl">✓</div>
        <p className="mt-2 text-sm text-foreground">
          Ticket submitted! We&apos;ll reply by email shortly.
        </p>
        <button onClick={() => setStatus("idle")} className="btn-outline mt-4">
          Open another ticket
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="card space-y-4 p-6">
      <div>
        <label className="mb-1 block text-xs text-muted">Subject</label>
        <input
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          className="input"
          required
        />
      </div>
      <div>
        <label className="mb-1 block text-xs text-muted">Message</label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={5}
          className="input resize-none"
          required
        />
      </div>
      {error && <p className="text-sm text-danger">{error}</p>}
      <button type="submit" disabled={status === "sending"} className="btn-primary">
        {status === "sending" ? "Sending..." : "Submit ticket"}
      </button>
    </form>
  );
}
