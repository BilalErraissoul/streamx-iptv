import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProductBySlug } from "@/lib/products";
import { CheckoutForm } from "@/components/CheckoutForm";
import { JsonLd, breadcrumbJsonLd, pageMetadata } from "@/lib/seo";

interface Props {
  params: { productId: string };
}

function durationLabel(days: number) {
  if (days <= 1) return "24 hours";
  if (days < 60) return `${Math.round(days / 30)} month`;
  return `${Math.round(days / 30)} months`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await getProductBySlug(params.productId);
  if (!product) return pageMetadata({ title: "Checkout", description: "Complete your order" });
  return pageMetadata({
    title: `Checkout — ${product.name} IPTV Plan`,
    description: `Securely buy the ${product.name} IPTV subscription. Pay with card, PayPal or crypto and receive your credentials instantly.`,
    path: `/checkout/${product.slug}`,
  });
}

export const dynamic = "force-dynamic";

export default async function CheckoutPage({ params }: Props) {
  const product = await getProductBySlug(params.productId);
  if (!product) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
          { name: "Checkout", path: `/checkout/${product.slug}` },
        ])}
      />

      <div className="container-px py-12">
        <h1 className="font-display text-3xl font-bold">Checkout</h1>
        <p className="mt-2 text-muted">You&apos;re one step away from streaming.</p>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">
          {/* Form */}
          <div className="lg:order-1">
            <CheckoutForm
              product={{
                id: product.id,
                slug: product.slug,
                name: product.name,
                price: product.price,
                currency: product.currency,
              }}
            />
          </div>

          {/* Order summary */}
          <aside className="lg:order-2">
            <div className="card sticky top-24 p-6">
              <h2 className="font-display text-lg font-bold">Order summary</h2>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-foreground">{product.name}</div>
                  <div className="text-xs text-muted">{durationLabel(product.duration)} access</div>
                </div>
                <div className="font-display text-xl font-bold text-foreground">
                  {product.price === 0 ? "Free" : `$${product.price.toFixed(2)}`}
                </div>
              </div>

              <ul className="mt-5 space-y-2 border-t border-border pt-4">
                {product.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-foreground/90">
                    <span className="mt-0.5 text-success">✓</span>
                    {f}
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-2 border-t border-border pt-4 text-xs text-muted">
                <p>⚡ Credentials delivered to your email instantly</p>
                <p>🔒 Encrypted, secure payment</p>
                <p>✓ 7-day money-back guarantee</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
