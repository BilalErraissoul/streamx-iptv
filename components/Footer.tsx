import Link from "next/link";
import { siteConfig } from "@/lib/config";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-surface/40">
      <div className="container-px py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link href="/" className="font-display text-xl font-bold">
              Stream<span className="text-primary">X</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-muted">
              Premium IPTV subscription for 2026. 10,000+ live channels in 4K,
              instant delivery and 24/7 support worldwide.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Product</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href="/pricing" className="hover:text-foreground">Pricing</Link></li>
              <li><Link href="/setup" className="hover:text-foreground">Setup Guides</Link></li>
              <li><Link href="/checkout/trial-24h" className="hover:text-foreground">Free Trial</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Resources</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li><Link href="/blog" className="hover:text-foreground">Blog</Link></li>
              <li><Link href="/blog/watch-world-cup-2026-iptv" className="hover:text-foreground">World Cup 2026</Link></li>
              <li><Link href="/dashboard" className="hover:text-foreground">My Account</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">Support</h4>
            <ul className="space-y-2 text-sm text-muted">
              <li>
                <a
                  href={`https://wa.me/${siteConfig.whatsapp}`}
                  className="hover:text-foreground"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp 24/7
                </a>
              </li>
              <li><Link href="/setup" className="hover:text-foreground">Installation Help</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted md:flex-row">
          <p>© {year} {siteConfig.name}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span>🔒 SSL Secure</span>
            <span>✓ Money-back Guarantee</span>
            <span>⚡ Instant Delivery</span>
          </div>
        </div>

        <p className="mt-6 text-center text-[11px] leading-relaxed text-muted/60">
          Disclaimer: {siteConfig.name} sells access to streaming server lines.
          Customers are responsible for the content they access in their
          jurisdiction.
        </p>
      </div>
    </footer>
  );
}
