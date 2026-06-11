"use client";

export type PaymentMethodId = "STRIPE" | "PAYPAL" | "CRYPTO" | "MANUAL";

const methods: {
  id: PaymentMethodId;
  name: string;
  desc: string;
  icon: string;
}[] = [
  { id: "STRIPE", name: "Credit / Debit Card", desc: "Visa, Mastercard, Amex — secured by Stripe", icon: "💳" },
  { id: "PAYPAL", name: "PayPal", desc: "Pay with your PayPal balance or card", icon: "🅿️" },
  { id: "CRYPTO", name: "Crypto", desc: "USDT, BTC & more via NOWPayments", icon: "₿" },
  { id: "MANUAL", name: "Bank Transfer / Cash", desc: "Manual payment — we activate after confirmation", icon: "🏦" },
];

export function PaymentMethodSelector({
  value,
  onChange,
}: {
  value: PaymentMethodId;
  onChange: (id: PaymentMethodId) => void;
}) {
  return (
    <div className="grid gap-3">
      {methods.map((m) => {
        const selected = value === m.id;
        return (
          <button
            key={m.id}
            type="button"
            onClick={() => onChange(m.id)}
            className={`flex items-center gap-4 rounded-xl border p-4 text-left transition ${
              selected
                ? "border-primary bg-primary/10"
                : "border-border bg-background hover:border-muted"
            }`}
          >
            <span className="text-2xl">{m.icon}</span>
            <div className="flex-1">
              <div className="text-sm font-semibold text-foreground">{m.name}</div>
              <div className="text-xs text-muted">{m.desc}</div>
            </div>
            <span
              className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                selected ? "border-primary bg-primary" : "border-border"
              }`}
            >
              {selected && <span className="h-2 w-2 rounded-full bg-white" />}
            </span>
          </button>
        );
      })}
    </div>
  );
}
