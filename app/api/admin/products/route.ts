import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";

function slugify(s: string) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function POST(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const b = await req.json();
    const product = await prisma.product.create({
      data: {
        slug: b.slug ? slugify(b.slug) : slugify(b.name),
        name: b.name,
        description: b.description || "",
        duration: Number(b.duration) || 30,
        price: Number(b.price) || 0,
        currency: b.currency || "USD",
        features: Array.isArray(b.features)
          ? b.features
          : String(b.features || "")
              .split("\n")
              .map((x: string) => x.trim())
              .filter(Boolean),
        highlighted: !!b.highlighted,
        badge: b.badge || null,
        sortOrder: Number(b.sortOrder) || 0,
        m3uUrl: b.m3uUrl || null,
        xtreamUser: b.xtreamUser || null,
        xtreamPass: b.xtreamPass || null,
        portalUrl: b.portalUrl || null,
        stock: Number(b.stock) || 9999,
      },
    });
    return NextResponse.json({ ok: true, product });
  } catch (e: any) {
    console.error("[admin product create]", e);
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
