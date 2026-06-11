"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  PaymentMethodSelector,
  PaymentMethodId,
} from "@/components/PaymentMethodSelector";
import { siteConfig } from "@/lib/config";

interface CheckoutFormProps {
  product: {
    id: string;
    slug: string;
    name: string;
    price: number;
    currency: string;
  };
}

const DISCOUNTS: Record<string, number> = { WORLDCUP: 0.1 };

export function CheckoutForm({ product }: CheckoutFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [method, setMethod] = useState<PaymentMethodId>("STRIPE");
  const [terms, setTerms] = useState(false);
  const [code, setCode] = useState("");
  const [appliedCode, setAppliedCode] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [manualInfo, setManualInfo] = useState<{ orderId: string } | null>(null);

  const discount = appliedCode ? DISCOUNTS[appliedCode] ?? 0 : 0;
  const total = Math.max(0, product.price * (1 - discount));

  const applyCode = () => {
    const c = code.trim().toUpperCase();
    if (DISCOUNTS[c]) {
      setAppliedCode(c);
      setError(null);
    } else {
      setError("Invalid discount code");
    }
  };

  const submit = async () => {
    setError(null);
    if (!email || !/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (!terms) {
      setError("Please accept the terms to continue.");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        productId: product.id,
        productSlug: product.slug,
        email,
        name,
        discountCode: appliedCode,
      };

      let endpoint = "";
      if (method === "STRIPE") endpoint = "/api/checkout/stripe";
      else if (method === "PAYPAL") endpoint = "/api/checkout/paypal/create";
      else if (method === "CRYPTO") endpoint = "/api/checkout/crypto";
      else endpoint = "/api/checkout/manual";

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Checkout failed");

      if (method === "MANUAL") {
        setManualInfo({ orderId: data.orderId });
        setLoading(false);
        return;
      }

      // Stripe / PayPal / Crypto all return a redirect URL.
      if (data.url) {
        window.location.href = data.url;
      } else if (data.orderId) {
        router.push(`/order-success?order=${data.orderId}`);
      } else {
        throw new Error("Unexpected response from server.");
      }
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
      setLoading(false);
    }
  };

  if (manualInfo) {
    return (
      <div className="card p-6">
        <h2 className="font-display text-xl font-bold text-foreground">
          Order received — pay to activate
        </h2>
        <p className="mt-2 text-sm text-muted">
          Your order <span className="font-mono text-foreground">{manualInfo.orderId}</span>{" "}
          is pending. Send the payment using the details below, then message us
          on WhatsApp with your order ID. We&apos;ll activate and email your
          credentials within minutes.
        </p>
        <div className="mt-4 space-y-2 rounded-xl border border-border bg-background p-4 text-sm">
          <div className="flex justify-between"><span className="text-muted">Bank</span><span className="text-foreground">{siteConfig.bank.name}</span></div>
          <div className="flex justify-between"><span className="text-muted">IBAN</span><span className="font-mono text-foreground">{siteConfig.bank.iban}</span></div>
          <div className="flex justify-between"><span className="text-muted">Beneficiary</span><span className="text-foreground">{siteConfig.bank.beneficiary}</span></div>
          <div className="flex justify-between"><span className="text-muted">Amount</span><span className="text-foreground">${total.toFixed(2)} {product.currency}</span></div>
        </div>
        <a
          href={`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(
            `Hi, I just placed manual order ${manualInfo.orderId} for the ${product.name} plan. Here is my payment proof:`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-accent mt-5 w-full"
        >
          💬 Send payment proof on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <div className="card p-6">
      <h2 className="font-display text-xl font-bold text-foreground">Your details</h2>

      <div className="mt-4 space-y-3">
        <div>
          <label className="mb-1 block text-xs text-muted">Email (credentials are sent here) *</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="[email protected]"
            className="input"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs text-muted">Name (optional)</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="input"
          />
        </div>
      </div>

      <h2 className="mt-6 font-display text-xl font-bold text-foreground">Payment method</h2>
      <div className="mt-4">
        <PaymentMethodSelector value={method} onChange={setMethod} />
      </div>

      {product.price > 0 && (
        <div className="mt-5 flex gap-2">
          <input
            type="text"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder="Discount code (try WORLDCUP)"
            className="input"
          />
          <button onClick={applyCode} type="button" className="btn-outline whitespace-nowrap">
            Apply
          </button>
        </div>
      )}
      {appliedCode && (
        <p className="mt-2 text-xs text-success">
          ✓ Code {appliedCode} applied — {Math.round(discount * 100)}% off
        </p>
      )}

      <label className="mt-5 flex items-start gap-2 text-xs text-muted">
        <input
          type="checkbox"
          checked={terms}
          onChange={(e) => setTerms(e.target.checked)}
          className="mt-0.5"
        />
        <span>
          I agree to the Terms of Service and understand this is a digital
          product delivered instantly by email.
        </span>
      </label>

      {error && (
        <p className="mt-4 rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger">
          {error}
        </p>
      )}

      <button
        onClick={submit}
        disabled={loading}
        className="btn-accent mt-5 w-full"
      >
        {loading ? "Processing..." : `Complete Order · $${total.toFixed(2)}`}
      </button>

      <p className="mt-3 text-center text-[11px] text-muted">
        🔒 Secure checkout · Instant delivery · 7-day money-back guarantee
      </p>
    </div>
  );
}
