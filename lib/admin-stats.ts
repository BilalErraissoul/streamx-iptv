import { prisma } from "@/lib/db";

function startOfToday() {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

function startOfMonth() {
  const d = new Date();
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d;
}

function daysLeft(endDate: Date) {
  return Math.ceil((endDate.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
}

export async function getAdminStats() {
  const now = new Date();
  const in7Days = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);

  const [
    totalOrders,
    paidOrders,
    paidTodayRows,
    paidMonthRows,
    activeSubs,
    expiredSubs,
    expiringSoon,
    pendingManual,
    openTickets,
    registeredCustomers,
    guestEmails,
    recentOrders,
    recentSubs,
    revenueByMethod,
  ] = await Promise.all([
    prisma.order.count(),
    prisma.order.findMany({
      where: { status: { in: ["PAID", "DELIVERED"] } },
      select: { totalAmount: true },
    }),
    prisma.order.findMany({
      where: {
        status: { in: ["PAID", "DELIVERED"] },
        createdAt: { gte: startOfToday() },
      },
      select: { totalAmount: true },
    }),
    prisma.order.findMany({
      where: {
        status: { in: ["PAID", "DELIVERED"] },
        createdAt: { gte: startOfMonth() },
      },
      select: { totalAmount: true },
    }),
    prisma.subscription.count({
      where: { status: "ACTIVE", endDate: { gt: now } },
    }),
    prisma.subscription.count({
      where: { OR: [{ status: "EXPIRED" }, { endDate: { lte: now } }] },
    }),
    prisma.subscription.count({
      where: {
        status: "ACTIVE",
        endDate: { gt: now, lte: in7Days },
      },
    }),
    prisma.order.count({
      where: { status: "PENDING", paymentMethod: "MANUAL" },
    }),
    prisma.supportTicket.count({ where: { status: "OPEN" } }),
    prisma.user.count({ where: { role: "CUSTOMER" } }),
    prisma.order.findMany({
      where: { userId: null },
      select: { customerEmail: true },
      distinct: ["customerEmail"],
    }),
    prisma.order.findMany({
      include: { product: true },
      orderBy: { createdAt: "desc" },
      take: 10,
    }),
    prisma.subscription.findMany({
      where: { endDate: { gt: now } },
      include: { product: true, order: true, user: true },
      orderBy: { endDate: "asc" },
      take: 10,
    }),
    prisma.order.groupBy({
      by: ["paymentMethod"],
      where: { status: { in: ["PAID", "DELIVERED"] } },
      _sum: { totalAmount: true },
      _count: true,
    }),
  ]);

  const sum = (rows: { totalAmount: number }[]) =>
    rows.reduce((s, r) => s + r.totalAmount, 0);

  return {
    totalOrders,
    totalRevenue: sum(paidOrders),
    revenueToday: sum(paidTodayRows),
    revenueMonth: sum(paidMonthRows),
    activeSubs,
    expiredSubs,
    expiringSoon,
    pendingManual,
    openTickets,
    registeredCustomers,
    guestCustomers: guestEmails.length,
    totalCustomers: registeredCustomers + guestEmails.length,
    recentOrders,
    recentSubs: recentSubs.map((s) => ({
      ...s,
      daysLeft: daysLeft(s.endDate),
    })),
    revenueByMethod,
  };
}

export function formatDaysLeft(days: number) {
  if (days <= 0) return "Expired";
  if (days === 1) return "1 day left";
  return `${days} days left`;
}

export { daysLeft };
