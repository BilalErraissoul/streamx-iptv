import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { getCurrentUser } from "@/lib/admin";
import { sendEmail } from "@/lib/email";

export const runtime = "nodejs";

export async function POST(req: Request) {
  try {
    const { subject, message, email } = await req.json();
    const user = await getCurrentUser();
    const finalEmail = (user?.email || email || "").toLowerCase();

    if (!finalEmail || !subject || !message) {
      return NextResponse.json(
        { error: "Email, subject and message are required." },
        { status: 400 }
      );
    }

    const ticket = await prisma.supportTicket.create({
      data: {
        userId: (user as any)?.id ?? null,
        email: finalEmail,
        subject,
        message,
        status: "OPEN",
      },
    });

    const adminEmail = process.env.ADMIN_EMAIL;
    if (adminEmail) {
      try {
        await sendEmail({
          to: adminEmail,
          subject: `🎫 New support ticket: ${subject}`,
          html: `<p><strong>From:</strong> ${finalEmail}</p><p><strong>Subject:</strong> ${subject}</p><p>${message}</p>`,
        });
      } catch (e) {
        console.error("[support] notify failed", e);
      }
    }

    return NextResponse.json({ ok: true, ticketId: ticket.id });
  } catch (e: any) {
    console.error("[support]", e);
    return NextResponse.json({ error: "Could not create ticket" }, { status: 500 });
  }
}
