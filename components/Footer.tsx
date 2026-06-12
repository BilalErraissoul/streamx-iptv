import Link from "next/link";
import { siteConfig } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative border-t border-border/50 bg-surface/60">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
      <div className="container-px py-16">
        <div className="grid gap-12 md:grid-cols-4">
          <div className="md:col-span-1">
            <Link href="/" className="font-display text-2xl font-bold">
              Stream<span className="text-primary">X</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              The #1 premium IPTV subscription for 2026. 10,000+ channels in 4K,
              instant delivery, worldwide support.
            </p>
            <div className="mt-5 flex gap-3">
              {["🔒 Secure", "⚡ Instant", "✓ Guarantee"].map((t) => (
                <span key={t} className="badge glass text-[10px] text-muted">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Product</h4>
            <ul className="space-y-2.5 text-sm text-muted">
              <li><Link href="/pricing" className="transition hover:text-primary">Pricing</Link></li>
              <li><Link href="/setup" className="transition hover:text-primary">Setup Guides</Link></li>
              <li><Link href="/checkout/trial-24h" className="transition hover:text-primary">Free Trial</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Resources</h4>
            <ul className="space-y-2.5 text-sm text-muted">
              <li><Link href="/blog" className="transition hover:text-primary">Blog</Link></li>
              <li><Link href="/blog/watch-world-cup-2026-iptv" className="transition hover:text-primary">World Cup 2026</Link></li>
              <li><Link href="/dashboard" className="transition hover:text-primary">My Account</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold text-foreground">Support</h4>
            <ul className="space-y-2.5 text-sm text-muted">
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  className="transition hover:text-success"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp 24/7
                </a>
              </li>
              <li><Link href="/setup" className="transition hover:text-primary">Installation Help</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 text-xs text-muted md:flex-row">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <p className="text-center text-[11px] text-muted/60">
            Customers are responsible for content accessed in their jurisdiction.
          </p>
        </div>
      </div>
    </footer>
  );
}
