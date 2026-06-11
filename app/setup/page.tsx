import type { Metadata } from "next";
import Link from "next/link";
import { devices } from "@/lib/content";
import { Reveal } from "@/components/Reveal";
import { AdSlot } from "@/components/AdSlot";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "IPTV Setup Guides 2026 — Install on Any Device in Minutes",
  description:
    "Step-by-step IPTV setup guides for Smart TV, Firestick, Android, iPhone, MAG and PC. Get your IPTV subscription working in minutes with our easy tutorials.",
  path: "/setup",
});

export default function SetupHubPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Setup Guides", path: "/setup" },
        ])}
      />

      <section className="container-px py-12 text-center">
        <Reveal>
          <h1 className="font-display text-4xl font-bold sm:text-5xl">
            IPTV setup guides
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted">
            Choose your device below for a simple, step-by-step installation
            guide. Most setups take under 5 minutes.
          </p>
        </Reveal>
      </section>

      <section className="container-px">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {devices.map((d, i) => (
            <Reveal key={d.slug} delay={i * 0.05}>
              <Link
                href={`/setup/${d.slug}`}
                className="card flex h-full flex-col p-6 transition hover:border-primary"
              >
                <div className="text-4xl">{d.icon}</div>
                <h2 className="mt-4 font-display text-lg font-semibold">{d.name}</h2>
                <p className="mt-1 text-sm text-muted">{d.short}</p>
                <span className="mt-4 text-sm text-primary">View guide →</span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="container-px py-12">
        <AdSlot slot="1234567890" className="mx-auto max-w-3xl" />
      </section>
    </>
  );
}
