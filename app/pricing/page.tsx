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

      <section className="container-px pb-10 pt-12 text-center">
        <Reveal>
          <span className="badge mx-auto bg-success/15 text-success">
            ✓ 7-Day Money-Back Guarantee
          </span>
          <h1 className="mt-5 font-display text-4xl font-bold sm:text-5xl">
            Choose your IPTV plan
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            All plans include 10,000+ live channels, a huge VOD library and 4K
            quality. The longer the plan, the more you save.
          </p>
        </Reveal>
      </section>

      <section className="container-px">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full min-w-[640px] border-collapse text-sm">
            <thead>
              <tr className="bg-surface">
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
                <tr key={row.feature} className={i % 2 ? "bg-surface/30" : ""}>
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
            <details key={i} className="card group p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-foreground">
                {f.q}
                <span className="text-muted transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
