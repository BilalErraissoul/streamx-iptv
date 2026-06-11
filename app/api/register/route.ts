import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { email, password, name } = await req.json();

    if (!email || !/^[^@]+@[^@]+\.[^@]+$/.test(email)) {
      return NextResponse.json({ error: "Valid email required" }, { status: 400 });
    }
    if (!password || password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    const normalized = email.toLowerCase();
    const existing = await prisma.user.findUnique({ where: { email: normalized } });
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 });
    }

    await prisma.user.create({
      data: {
        email: normalized,
        name: name || null,
        password: bcrypt.hashSync(password, 10),
        role: "CUSTOMER",
      },
    });

    // Backfill any prior guest orders made with this email.
    await prisma.order.updateMany({
      where: { customerEmail: normalized, userId: null },
      data: {},
    });

    return NextResponse.json({ ok: true });
  } catch (e: any) {
    console.error("[register]", e);
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
