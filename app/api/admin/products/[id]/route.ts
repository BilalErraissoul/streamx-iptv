import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const b = await req.json();
    const data: any = {};
    for (const key of [
      "name",
      "description",
      "currency",
      "badge",
      "m3uUrl",
      "xtreamUser",
      "xtreamPass",
      "portalUrl",
    ]) {
      if (b[key] !== undefined) data[key] = b[key];
    }
    if (b.duration !== undefined) data.duration = Number(b.duration);
    if (b.price !== undefined) data.price = Number(b.price);
    if (b.stock !== undefined) data.stock = Number(b.stock);
    if (b.sortOrder !== undefined) data.sortOrder = Number(b.sortOrder);
    if (b.highlighted !== undefined) data.highlighted = !!b.highlighted;
    if (b.active !== undefined) data.active = !!b.active;
    if (b.features !== undefined) {
      data.features = Array.isArray(b.features)
        ? b.features
        : String(b.features)
            .split("\n")
            .map((x: string) => x.trim())
            .filter(Boolean);
    }

    const product = await prisma.product.update({
      where: { id: params.id },
      data,
    });
    return NextResponse.json({ ok: true, product });
  } catch (e: any) {
    console.error("[admin product update]", e);
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}

export async function DELETE(
  _req: Request,
  { params }: { params: { id: string } }
) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    // Soft-delete to preserve order history integrity.
    await prisma.product.update({
      where: { id: params.id },
      data: { active: false },
    });
    return NextResponse.json({ ok: true });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
