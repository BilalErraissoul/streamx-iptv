import Link from "next/link";
import type { Metadata } from "next";
import { getProducts } from "@/lib/products";
import { PricingCard } from "@/components/PricingCard";
import { Reveal } from "@/components/Reveal";
import { faqs, testimonials } from "@/lib/content";
import { siteConfig } from "@/lib/config";
import { HeroSection } from "@/components/home/HeroSection";
import { UrgencyBanner, CountdownSection } from "@/components/home/UrgencySection";
import { ChannelMarquee } from "@/components/home/ChannelMarquee";
import { TrustBar } from "@/components/home/TrustBar";
import { SocialProofStrip } from "@/components/home/SocialProofStrip";
import { CinematicFilmstrip } from "@/components/home/CinematicFilmstrip";
import { TrendingExclusive } from "@/components/home/TrendingExclusive";
import { ContentShowcase } from "@/components/home/ContentShowcase";
import { VisualExperience } from "@/components/home/VisualExperience";
import { CompareSection } from "@/components/home/CompareSection";
import { FeaturesGrid, HowItWorks } from "@/components/home/FeaturesSection";
import { DeviceGallery } from "@/components/home/DeviceGallery";
import { GuaranteeSection } from "@/components/home/GuaranteeSection";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FinalCTA } from "@/components/home/FinalCTA";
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

      <UrgencyBanner />
      <HeroSection />
      <SocialProofStrip />
      <TrustBar />
      <ChannelMarquee />
      <CountdownSection />
      <TrendingExclusive />
      <CinematicFilmstrip />
      <ContentShowcase />
      <VisualExperience />
      <CompareSection />

      <section id="pricing" className="section relative mesh-bg">
        <div className="absolute inset-0 spotlight opacity-40" />
        <div className="container-px relative">
          <Reveal>
            <div className="text-center">
              <span className="badge glass text-accent">Limited spots available</span>
              <h2 className="section-title mt-4">
                Choose your plan —{" "}
                <span className="gradient-text-gold">start in 60 seconds</span>
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-muted">
                No hidden fees. No contract. Instant email delivery on every plan.
                7-day money-back guarantee.
              </p>
              <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
                {["✓ Instant delivery", "✓ 7-day guarantee", "✓ 24/7 support"].map(
                  (t) => (
                    <span key={t} className="badge glass text-[11px] text-success">
                      {t}
                    </span>
                  )
                )}
              </div>
            </div>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:items-center">
            {products.map((p, i) => (
              <PricingCard key={p.slug} product={p as any} index={i} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link href="/pricing" className="btn-outline">
              Compare all features →
            </Link>
          </div>
        </div>
      </section>

      <GuaranteeSection />
      <FeaturesGrid siteName={siteConfig.name} />
      <DeviceGallery />
      <HowItWorks />
      <TestimonialsSection testimonials={testimonials} />

      <section className="section bg-surface/20">
        <div className="container-px max-w-3xl">
          <Reveal>
            <div className="text-center">
              <h2 className="section-title">Got questions?</h2>
              <p className="mt-3 text-muted">Everything you need to know before you buy.</p>
            </div>
          </Reveal>
          <div className="mt-12 space-y-3">
            {faqs.map((f, i) => (
              <Reveal key={i} delay={i * 0.03}>
                <details className="premium-card group p-5 transition hover:border-primary/30">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold">
                    {f.q}
                    <span className="ml-4 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{f.a}</p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
