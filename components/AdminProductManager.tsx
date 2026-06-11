"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

interface ProductLite {
  id: string;
  slug: string;
  name: string;
  description: string;
  duration: number;
  price: number;
  currency: string;
  features: string[];
  highlighted: boolean;
  badge: string | null;
  active: boolean;
  m3uUrl: string | null;
  xtreamUser: string | null;
  xtreamPass: string | null;
  portalUrl: string | null;
  stock: number;
}

const emptyForm = {
  id: "",
  name: "",
  description: "",
  duration: 30,
  price: 0,
  currency: "USD",
  features: "",
  badge: "",
  highlighted: false,
  m3uUrl: "",
  xtreamUser: "",
  xtreamPass: "",
  portalUrl: "",
  stock: 9999,
};

export function AdminProductManager({ products }: { products: ProductLite[] }) {
  const router = useRouter();
  const [form, setForm] = useState<any>(emptyForm);
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  const set = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }));

  const startEdit = (p: ProductLite) => {
    setEditing(true);
    setForm({
      id: p.id,
      name: p.name,
      description: p.description,
      duration: p.duration,
      price: p.price,
      currency: p.currency,
      features: p.features.join("\n"),
      badge: p.badge || "",
      highlighted: p.highlighted,
      m3uUrl: p.m3uUrl || "",
      xtreamUser: p.xtreamUser || "",
      xtreamPass: p.xtreamPass || "",
      portalUrl: p.portalUrl || "",
      stock: p.stock,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const reset = () => {
    setForm(emptyForm);
    setEditing(false);
  };

  const save = async () => {
    setLoading(true);
    setMsg(null);
    try {
      const url = editing ? `/api/admin/products/${form.id}` : "/api/admin/products";
      const res = await fetch(url, {
        method: editing ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed");
      setMsg("✓ Saved");
      reset();
      router.refresh();
    } catch (e: any) {
      setMsg(e.message);
    } finally {
      setLoading(false);
    }
  };

  const toggleActive = async (p: ProductLite) => {
    await fetch(`/api/admin/products/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ active: !p.active }),
    });
    router.refresh();
  };

  return (
    <div className="space-y-8">
      <div className="card p-6">
        <h2 className="font-display text-lg font-bold">
          {editing ? "Edit product" : "Add product"}
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <input className="input" placeholder="Name" value={form.name} onChange={(e) => set("name", e.target.value)} />
          <input className="input" placeholder="Badge (optional)" value={form.badge} onChange={(e) => set("badge", e.target.value)} />
          <input className="input" type="number" placeholder="Price" value={form.price} onChange={(e) => set("price", e.target.value)} />
          <input className="input" type="number" placeholder="Duration (days)" value={form.duration} onChange={(e) => set("duration", e.target.value)} />
          <input className="input" placeholder="Currency" value={form.currency} onChange={(e) => set("currency", e.target.value)} />
          <input className="input" type="number" placeholder="Stock" value={form.stock} onChange={(e) => set("stock", e.target.value)} />
        </div>
        <textarea className="input mt-3 resize-none" rows={2} placeholder="Description" value={form.description} onChange={(e) => set("description", e.target.value)} />
        <textarea className="input mt-3 resize-none" rows={4} placeholder="Features (one per line)" value={form.features} onChange={(e) => set("features", e.target.value)} />

        <h3 className="mt-4 text-sm font-semibold text-muted">Credentials (default / pool source)</h3>
        <div className="mt-2 grid gap-3 sm:grid-cols-2">
          <input className="input sm:col-span-2" placeholder="M3U URL" value={form.m3uUrl} onChange={(e) => set("m3uUrl", e.target.value)} />
          <input className="input" placeholder="Xtream username" value={form.xtreamUser} onChange={(e) => set("xtreamUser", e.target.value)} />
          <input className="input" placeholder="Xtream password" value={form.xtreamPass} onChange={(e) => set("xtreamPass", e.target.value)} />
          <input className="input sm:col-span-2" placeholder="Portal URL" value={form.portalUrl} onChange={(e) => set("portalUrl", e.target.value)} />
        </div>

        <label className="mt-3 flex items-center gap-2 text-sm text-muted">
          <input type="checkbox" checked={form.highlighted} onChange={(e) => set("highlighted", e.target.checked)} />
          Highlight as &quot;Best Value&quot;
        </label>

        <div className="mt-4 flex items-center gap-3">
          <button onClick={save} disabled={loading} className="btn-primary">
            {loading ? "Saving..." : editing ? "Update product" : "Create product"}
          </button>
          {editing && (
            <button onClick={reset} className="btn-outline">Cancel</button>
          )}
          {msg && <span className="text-sm text-muted">{msg}</span>}
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[640px] text-sm">
          <thead className="bg-surface text-muted">
            <tr>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Duration</th>
              <th className="p-3 text-left">Active</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-border">
                <td className="p-3 text-foreground">{p.name}</td>
                <td className="p-3 text-foreground">${p.price.toFixed(2)}</td>
                <td className="p-3 text-muted">{p.duration}d</td>
                <td className="p-3">{p.active ? "✓" : "—"}</td>
                <td className="p-3">
                  <div className="flex gap-2">
                    <button onClick={() => startEdit(p)} className="text-xs text-primary hover:underline">Edit</button>
                    <button onClick={() => toggleActive(p)} className="text-xs text-muted hover:text-foreground">
                      {p.active ? "Disable" : "Enable"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
