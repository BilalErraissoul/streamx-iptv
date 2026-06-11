import Link from "next/link";
import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import { PricingCard } from "@/components/PricingCard";
import { CountdownTimer } from "@/components/CountdownTimer";
import { Reveal } from "@/components/Reveal";
import { faqs, testimonials, compatibleDevices } from "@/lib/content";
import { siteConfig, WORLD_CUP_FINAL, whatsappLink } from "@/lib/config";
import {
  JsonLd,
  faqJsonLd,
  productJsonLd,
  pageMetadata,
} from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `${siteConfig.name} — Best IPTV Subscription 2026 | 10,000+ Channels in 4K`,
  description: siteConfig.description,
  path: "/",
});

export const dynamic = "force-dynamic";

const stats = [
  { value: "10,000+", label: "Live Channels" },
  { value: "4K", label: "Ultra HD Quality" },
  { value: "99.9%", label: "Uptime" },
  { value: "24/7", label: "Support" },
];

const features = [
  { icon: "⚽", title: "All Sports & PPV", desc: "Every league, every match — including World Cup 2026 in 4K." },
  { icon: "🎬", title: "60,000+ Movies & Series", desc: "A massive on-demand library updated daily." },
  { icon: "📡", title: "Anti-Freeze Servers", desc: "Load-balanced lines with backups for zero buffering." },
  { icon: "⚡", title: "Instant Delivery", desc: "Credentials emailed automatically within 60 seconds." },
  { icon: "🌍", title: "Worldwide Channels", desc: "Channels from the US, UK, EU, MENA, LATAM & more." },
  { icon: "🔒", title: "Secure Payments", desc: "Card, PayPal & crypto — all encrypted and protected." },
];

const steps = [
  { n: "1", title: "Choose your plan", desc: "Pick the subscription length that fits you. Try the 24h trial first if you like." },
  { n: "2", title: "Pay securely", desc: "Checkout with card, PayPal or crypto. Your payment is encrypted end-to-end." },
  { n: "3", title: "Receive credentials instantly", desc: "Your M3U link & Xtream login arrive by email in seconds. Start watching." },
];

export default async function HomePage() {
  const products = await getProducts();

  return (
    <>
      <JsonLd
        data={[
          faqJsonLd(faqs),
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

      {/* Urgency banner */}
      <div className="bg-accent/15 border-b border-accent/20">
        <div className="container-px py-2 text-center text-xs font-medium text-accent sm:text-sm">
          ⚡ World Cup 2026 — Get your subscription before it&apos;s sold out
        </div>
      </div>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow-blob left-[-10%] top-[-10%] h-96 w-96 bg-primary" />
        <div className="glow-blob right-[-10%] top-[20%] h-96 w-96 bg-accent" />
        <div className="container-px relative z-10 pb-16 pt-16 text-center sm:pt-24">
          <Reveal>
            <span className="badge mx-auto bg-surface text-muted ring-1 ring-border">
              🏆 #1 IPTV Subscription for 2026
            </span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mx-auto mt-6 max-w-4xl font-display text-4xl font-bold leading-tight sm:text-6xl">
              Watch Everything Live —{" "}
              <span className="gradient-text">World Cup 2026</span>, Sports,
              Movies &amp; Series
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mx-auto mt-5 max-w-2xl text-base text-muted sm:text-lg">
              The best IPTV service with 10,000+ channels in stunning 4K. Works
              on any device. Instant delivery, money-back guarantee and 24/7
              support.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/pricing" className="btn-accent w-full sm:w-auto">
                View Plans &amp; Pricing
              </Link>
              <Link href="/checkout/trial-24h" className="btn-outline w-full sm:w-auto">
                Try 24h Free Trial
              </Link>
            </div>
          </Reveal>

          {/* Live stats bar */}
          <Reveal delay={0.2}>
            <div className="mx-auto mt-12 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label} className="card px-4 py-5">
                  <div className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 text-xs text-muted">{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Trust badges */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted">
            <span>🔒 SSL Secure Checkout</span>
            <span>✓ 7-Day Money-Back Guarantee</span>
            <span>⚡ Instant Email Delivery</span>
          </div>
        </div>
      </section>

      {/* Countdown / urgency */}
      <section className="container-px">
        <Reveal>
          <div className="rounded-2xl border border-accent/30 bg-gradient-to-r from-surface to-surface-2 p-8 text-center">
            <h2 className="font-display text-xl font-bold sm:text-2xl">
              ⚽ Countdown to the World Cup 2026 Final
            </h2>
            <p className="mt-2 text-sm text-muted">
              Lock in your subscription now and never miss a match.
            </p>
            <div className="mt-6">
              <CountdownTimer target={WORLD_CUP_FINAL} />
            </div>
          </div>
        </Reveal>
      </section>

      {/* Pricing */}
      <section id="pricing" className="section container-px">
        <Reveal>
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Simple, transparent pricing
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Choose the IPTV subscription that fits you. Cancel anytime,
              upgrade whenever you want.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => (
            <PricingCard key={p.slug} product={p as any} index={i} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/pricing" className="text-sm text-primary hover:underline">
            Compare all features →
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-surface/30">
        <div className="container-px">
          <Reveal>
            <div className="text-center">
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Why choose {siteConfig.name}
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-muted">
                Built for reliability. Loved by 50,000+ subscribers worldwide.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <div className="card h-full p-6">
                  <div className="text-3xl">{f.icon}</div>
                  <h3 className="mt-4 font-display text-lg font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted">{f.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Compatible devices */}
      <section className="section container-px">
        <Reveal>
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Works on all your devices
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Smart TV, Firestick, Android, iOS, MAG and PC — if it streams, it works.
            </p>
          </div>
        </Reveal>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          {compatibleDevices.map((d) => (
            <span
              key={d}
              className="rounded-xl border border-border bg-surface px-5 py-3 text-sm font-medium text-foreground"
            >
              {d}
            </span>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/setup" className="btn-outline">
            View setup guides
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section className="section bg-surface/30">
        <div className="container-px">
          <Reveal>
            <div className="text-center">
              <h2 className="font-display text-3xl font-bold sm:text-4xl">How it works</h2>
              <p className="mx-auto mt-3 max-w-xl text-muted">
                From payment to streaming in under a minute.
              </p>
            </div>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div className="card h-full p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-display font-bold text-white">
                    {s.n}
                  </div>
                  <h3 className="mt-4 font-display text-lg font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted">{s.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section container-px">
        <Reveal>
          <div className="text-center">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Loved by customers worldwide
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Real reviews from subscribers across the globe.
            </p>
          </div>
        </Reveal>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.05}>
              <figure className="card h-full p-6">
                <div className="text-accent">{"★".repeat(t.rating)}</div>
                <blockquote className="mt-3 text-sm text-foreground/90">“{t.text}”</blockquote>
                <figcaption className="mt-4 text-sm font-semibold text-foreground">
                  {t.name}{" "}
                  <span className="font-normal text-muted">· {t.location}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-surface/30">
        <div className="container-px max-w-3xl">
          <Reveal>
            <div className="text-center">
              <h2 className="font-display text-3xl font-bold sm:text-4xl">
                Frequently asked questions
              </h2>
            </div>
          </Reveal>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={i} delay={i * 0.03}>
                <details className="card group p-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-foreground">
                    {f.q}
                    <span className="text-muted transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-muted">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section container-px">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-primary/20 via-surface to-surface p-10 text-center sm:p-16">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Ready to start streaming?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-muted">
              Join 50,000+ happy subscribers. Get instant access to 10,000+
              channels in 4K today.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link href="/pricing" className="btn-accent">
                Get Started Now
              </Link>
              <a
                href={whatsappLink("Hi! I have a question before buying an IPTV plan.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                💬 Ask on WhatsApp
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
