import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { devices } from "@/lib/content";
import { AdSlot } from "@/components/AdSlot";
import { whatsappLink } from "@/lib/config";
import {
  JsonLd,
  breadcrumbJsonLd,
  pageMetadata,
} from "@/lib/seo";

interface Props {
  params: { device: string };
}

export function generateStaticParams() {
  return devices.map((d) => ({ device: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const device = devices.find((d) => d.slug === params.device);
  if (!device) return pageMetadata({ title: "Setup Guide", description: "IPTV setup guide" });
  return pageMetadata({
    title: `How to Setup IPTV on ${device.name} (2026 Guide)`,
    description: `Easy step-by-step guide to install and set up your IPTV subscription on ${device.name}. Get streaming in minutes with our 2026 tutorial.`,
    path: `/setup/${device.slug}`,
  });
}

function howToJsonLd(device: { name: string; steps: string[] }) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: `How to Setup IPTV on ${device.name}`,
    step: device.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      text: s,
    })),
  };
}

export default function DeviceSetupPage({ params }: Props) {
  const device = devices.find((d) => d.slug === params.device);
  if (!device) notFound();

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Setup Guides", path: "/setup" },
            { name: device.name, path: `/setup/${device.slug}` },
          ]),
          howToJsonLd(device),
        ]}
      />

      <article className="container-px max-w-3xl py-12">
        <nav className="text-xs text-muted">
          <Link href="/setup" className="hover:text-foreground">Setup Guides</Link>
          <span className="mx-2">/</span>
          <span className="text-foreground">{device.name}</span>
        </nav>

        <div className="mt-6 text-5xl">{device.icon}</div>
        <h1 className="mt-4 font-display text-3xl font-bold sm:text-4xl">
          How to Setup IPTV on {device.name}
        </h1>
        <p className="mt-3 text-muted">{device.short} · Estimated time: under 5 minutes</p>

        <AdSlot slot="2233445566" className="my-8" />

        <ol className="mt-6 space-y-5">
          {device.steps.map((step, i) => (
            <li key={i} className="card flex gap-4 p-5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary font-display font-bold text-white">
                {i + 1}
              </span>
              <p className="pt-1 text-sm text-foreground/90">{step}</p>
            </li>
          ))}
        </ol>

        <AdSlot slot="3344556677" className="my-8" />

        <div className="card mt-8 p-6 text-center">
          <h2 className="font-display text-xl font-bold">Need a subscription first?</h2>
          <p className="mt-2 text-sm text-muted">
            Grab a plan and get your credentials instantly, then follow the steps above.
          </p>
          <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/pricing" className="btn-accent">View plans</Link>
            <a
              href={whatsappLink(`Hi, I need help setting up IPTV on my ${device.name}.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
            >
              💬 Get setup help
            </a>
          </div>
        </div>

        <div className="mt-10">
          <h3 className="mb-4 font-display text-lg font-semibold">Other devices</h3>
          <div className="flex flex-wrap gap-2">
            {devices
              .filter((d) => d.slug !== device.slug)
              .map((d) => (
                <Link
                  key={d.slug}
                  href={`/setup/${d.slug}`}
                  className="rounded-lg border border-border bg-surface px-4 py-2 text-sm text-muted hover:text-foreground"
                >
                  {d.icon} {d.name}
                </Link>
              ))}
          </div>
        </div>
      </article>
    </>
  );
}
