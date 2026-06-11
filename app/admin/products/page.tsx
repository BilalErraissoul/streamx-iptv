import { prisma } from "@/lib/db";
import { AdminProductManager } from "@/components/AdminProductManager";

export const dynamic = "force-dynamic";

export default async function AdminProductsPage() {
  const products = await prisma.product.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div>
      <h1 className="font-display text-2xl font-bold">Products</h1>
      <p className="mt-1 text-sm text-muted">
        Manage plans, pricing and the credentials used for auto-delivery.
      </p>
      <div className="mt-6">
        <AdminProductManager
          products={products.map((p) => ({
            id: p.id,
            slug: p.slug,
            name: p.name,
            description: p.description,
            duration: p.duration,
            price: p.price,
            currency: p.currency,
            features: p.features,
            highlighted: p.highlighted,
            badge: p.badge,
            active: p.active,
            m3uUrl: p.m3uUrl,
            xtreamUser: p.xtreamUser,
            xtreamPass: p.xtreamPass,
            portalUrl: p.portalUrl,
            stock: p.stock,
          }))}
        />
      </div>
    </div>
  );
}
