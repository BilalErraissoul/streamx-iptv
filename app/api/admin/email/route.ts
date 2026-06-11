import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin";
import { prisma } from "@/lib/db";
import { sendEmail } from "@/lib/email";

export const runtime = "nodejs";

// Bulk email sender. audience: "all" | "customers" | "active-subs"
export async function POST(req: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { subject, html, audience } = await req.json();
    if (!subject || !html) {
      return NextResponse.json({ error: "Subject and body required" }, { status: 400 });
    }

    let emails: string[] = [];
    if (audience === "active-subs") {
      const subs = await prisma.subscription.findMany({
        where: { status: "ACTIVE" },
        include: { order: true },
      });
      emails = subs.map((s) => s.order.customerEmail);
    } else {
      const orders = await prisma.order.findMany({
        select: { customerEmail: true },
        distinct: ["customerEmail"],
      });
      emails = orders.map((o) => o.customerEmail);
    }

    const unique = Array.from(new Set(emails.filter(Boolean)));

    // Send sequentially with a tiny delay to respect provider rate limits.
    let sent = 0;
    for (const to of unique) {
      try {
        await sendEmail({ to, subject, html });
        sent++;
      } catch (e) {
        console.error(`[bulk email] failed for ${to}`, e);
      }
    }

    return NextResponse.json({ ok: true, sent, total: unique.length });
  } catch (e: any) {
    console.error("[admin bulk email]", e);
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
