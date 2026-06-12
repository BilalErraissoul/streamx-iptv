import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import { PricingCard } from "@/components/PricingCard";
import { Reveal } from "@/components/Reveal";
import { faqs } from "@/lib/content";
import { siteConfig } from "@/lib/config";
import {
  JsonLd,
  faqJsonLd,
  productJsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "IPTV Pricing 2026 — Plans from $14.99 | Buy IPTV Subscription",
  description:
    "Compare IPTV subscription plans for 2026. Trial, 1, 6 and 12 month options with 10,000+ channels, 4K quality and instant delivery. 7-day money-back guarantee.",
  path: "/pricing",
});

export const dynamic = "force-dynamic";

const comparison = [
  { feature: "Live channels", values: ["10,000+", "10,000+", "10,000+", "10,000+"] },
  { feature: "Movies & series (VOD)", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Max quality", values: ["4K", "4K", "4K", "4K"] },
  { feature: "Simultaneous connections", values: ["1", "1", "2", "3"] },
  { feature: "Anti-freeze technology", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Sports & PPV events", values: ["✓", "✓", "✓", "✓"] },
  { feature: "Support level", values: ["Email", "24/7", "Priority", "VIP"] },
  { feature: "Free setup assistance", values: ["—", "—", "—", "✓"] },
];

export default async function PricingPage() {
  const products = await getProducts();
  const planNames = products.map((p) => p.name);

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Pricing", path: "/pricing" },
          ]),
          faqJsonLd(faqs.slice(0, 5)),
          ...products
            .filter((p) => p.price > 0)
            .map((p) =>
              productJsonLd({
                name: p.name,
                description: p.description,
                price: p.price,
                currency: p.currency,
                slug: p.slug,
              })
            ),
        ]}
      />

      <section className="relative overflow-hidden pb-10 pt-8 text-center mesh-bg">
        <div className="absolute inset-0 spotlight opacity-50" />
        <div className="container-px relative">
          <Reveal>
            <span className="badge glass mx-auto text-success">
              ✓ 7-Day Money-Back Guarantee
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold sm:text-5xl lg:text-6xl">
              Choose your{" "}
              <span className="gradient-text-gold">perfect plan</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-muted">
              All plans include 10,000+ live channels, 60,000+ VOD titles and 4K
              quality. Instant delivery. The longer the plan, the more you save.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {["⚡ Instant delivery", "🔒 Secure payment", "💬 24/7 support"].map(
                (t) => (
                  <span key={t} className="badge glass text-[11px]">
                    {t}
                  </span>
                )
              )}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-px pb-16">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-center">
          {products.map((p, i) => (
            <PricingCard key={p.slug} product={p as any} index={i} />
          ))}
        </div>
      </section>

      {/* Comparison table */}
      <section className="section container-px">
        <Reveal>
          <h2 className="mb-8 text-center font-display text-3xl font-bold">
            Full feature comparison
          </h2>
        </Reveal>
        <div className="overflow-x-auto rounded-2xl glass-strong">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border/50">
                <th className="p-4 text-left font-semibold text-muted">Feature</th>
                {planNames.map((n) => (
                  <th key={n} className="p-4 text-center font-display font-semibold text-foreground">
                    {n}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map((row, i) => (
                <tr key={row.feature} className={i % 2 ? "bg-surface/20" : ""}>
                  <td className="p-4 text-left text-muted">{row.feature}</td>
                  {row.values.map((v, j) => (
                    <td key={j} className="p-4 text-center text-foreground/90">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section container-px max-w-3xl">
        <h2 className="mb-8 text-center font-display text-3xl font-bold">
          Pricing FAQ
        </h2>
        <div className="space-y-3">
          {faqs.slice(0, 6).map((f, i) => (
            <details key={i} className="glass-strong group rounded-2xl p-5 transition hover:border-primary/20">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold">
                {f.q}
                <span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-4 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
