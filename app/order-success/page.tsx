import type { Metadata } from "next";
import Link from "next/link";
import { prisma } from "@/lib/db";
import { siteConfig, whatsappLink } from "@/lib/config";

export const metadata: Metadata = {
  title: "Order Successful",
  description: "Thank you for your order. Check your email for your IPTV credentials.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

interface Props {
  searchParams: { order?: string };
}

export default async function OrderSuccessPage({ searchParams }: Props) {
  const orderId = searchParams.order;
  let order = null;
  if (orderId) {
    try {
      order = await prisma.order.findUnique({
        where: { id: orderId },
        include: { product: true },
      });
    } catch {
      order = null;
    }
  }

  return (
    <div className="container-px flex min-h-[70vh] items-center justify-center py-16">
      <div className="card w-full max-w-lg p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-3xl">
          ✓
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold">Thank you!</h1>
        <p className="mt-3 text-muted">
          Your order has been received. Check your email for your IPTV
          credentials — they usually arrive within 60 seconds.
        </p>

        {order && (
          <div className="mt-6 space-y-2 rounded-xl border border-border bg-background p-4 text-left text-sm">
            <div className="flex justify-between">
              <span className="text-muted">Order ID</span>
              <span className="font-mono text-foreground">{order.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Plan</span>
              <span className="text-foreground">{order.product.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted">Status</span>
              <span className="text-foreground">{order.status}</span>
            </div>
          </div>
        )}

        <div className="mt-4 rounded-xl border border-accent/30 bg-accent/10 px-4 py-3 text-sm text-accent">
          📧 Didn&apos;t get the email? Check your spam folder, then contact us.
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Link href="/dashboard" className="btn-primary w-full">
            Go to my dashboard
          </Link>
          <a
            href={whatsappLink(
              `Hi, I need help with my order${order ? ` ${order.id}` : ""}.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline w-full"
          >
            💬 WhatsApp support
          </a>
        </div>

        <p className="mt-6 text-xs text-muted">
          Need setup help? Visit our{" "}
          <Link href="/setup" className="text-primary hover:underline">
            device setup guides
          </Link>
          .
        </p>
        <p className="mt-1 text-xs text-muted">{siteConfig.name}</p>
      </div>
    </div>
  );
}
