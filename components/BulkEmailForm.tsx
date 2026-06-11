"use client";

import { useState } from "react";

export function BulkEmailForm() {
  const [subject, setSubject] = useState("");
  const [html, setHtml] = useState("");
  const [audience, setAudience] = useState("customers");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirm("Send this email to the selected audience?")) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/admin/email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, html, audience }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setResult(`✓ Sent to ${data.sent}/${data.total} recipients`);
    } catch (e: any) {
      setResult(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={send} className="card max-w-2xl space-y-4 p-6">
      <div>
        <label className="mb-1 block text-xs text-muted">Audience</label>
        <select
          value={audience}
          onChange={(e) => setAudience(e.target.value)}
          className="input"
        >
          <option value="customers">All customers (everyone who ordered)</option>
          <option value="active-subs">Active subscribers only</option>
        </select>
      </div>
      <div>
        <label className="mb-1 block text-xs text-muted">Subject</label>
        <input className="input" value={subject} onChange={(e) => setSubject(e.target.value)} required />
      </div>
      <div>
        <label className="mb-1 block text-xs text-muted">HTML body</label>
        <textarea
          className="input resize-none font-mono text-xs"
          rows={10}
          value={html}
          onChange={(e) => setHtml(e.target.value)}
          placeholder="<h1>Hello!</h1><p>Your message here...</p>"
          required
        />
      </div>
      {result && <p className="text-sm text-muted">{result}</p>}
      <button type="submit" disabled={loading} className="btn-primary">
        {loading ? "Sending..." : "Send bulk email"}
      </button>
    </form>
  );
}
