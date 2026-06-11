import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // ---- Products ----
  const products = [
    {
      slug: "trial-24h",
      name: "Free Trial",
      description: "24-hour full-access trial. Test every channel before you commit.",
      duration: 1,
      price: 0,
      currency: "USD",
      sortOrder: 0,
      features: [
        "10,000+ Live Channels",
        "Full VOD library access",
        "4K / FHD / HD quality",
        "1 connection",
        "24h access",
      ],
      m3uUrl: "http://line.example.com:8080/get.php?username=TRIAL&password=TRIAL&type=m3u_plus",
      xtreamUser: "trial_user",
      xtreamPass: "trial_pass",
      portalUrl: "http://line.example.com:8080/c/",
      stock: 9999,
    },
    {
      slug: "1-month",
      name: "1 Month",
      description: "Perfect for trying premium IPTV with full features for 30 days.",
      duration: 30,
      price: 14.99,
      currency: "USD",
      sortOrder: 1,
      features: [
        "10,000+ Live Channels",
        "60,000+ Movies & Series (VOD)",
        "4K / FHD / HD quality",
        "1 connection",
        "Anti-freeze technology",
        "24/7 support",
      ],
      m3uUrl: "http://line.example.com:8080/get.php?username=USER1M&password=PASS1M&type=m3u_plus",
      xtreamUser: "user_1m",
      xtreamPass: "pass_1m",
      portalUrl: "http://line.example.com:8080/c/",
      stock: 9999,
    },
    {
      slug: "6-months",
      name: "6 Months",
      description: "Best value. Save big and stay covered through the World Cup 2026.",
      duration: 180,
      price: 49.99,
      currency: "USD",
      highlighted: true,
      badge: "Best Value",
      sortOrder: 2,
      features: [
        "10,000+ Live Channels",
        "60,000+ Movies & Series (VOD)",
        "4K / FHD / HD quality",
        "2 connections",
        "Anti-freeze technology",
        "All sports & PPV events",
        "Priority 24/7 support",
      ],
      m3uUrl: "http://line.example.com:8080/get.php?username=USER6M&password=PASS6M&type=m3u_plus",
      xtreamUser: "user_6m",
      xtreamPass: "pass_6m",
      portalUrl: "http://line.example.com:8080/c/",
      stock: 9999,
    },
    {
      slug: "12-months",
      name: "12 Months",
      description: "Maximum savings. One full year of uninterrupted premium streaming.",
      duration: 365,
      price: 79.99,
      currency: "USD",
      badge: "Most Popular",
      sortOrder: 3,
      features: [
        "10,000+ Live Channels",
        "60,000+ Movies & Series (VOD)",
        "4K / FHD / HD quality",
        "3 connections",
        "Anti-freeze technology",
        "All sports & PPV events",
        "VIP 24/7 support",
        "Free setup assistance",
      ],
      m3uUrl: "http://line.example.com:8080/get.php?username=USER12M&password=PASS12M&type=m3u_plus",
      xtreamUser: "user_12m",
      xtreamPass: "pass_12m",
      portalUrl: "http://line.example.com:8080/c/",
      stock: 9999,
    },
  ];

  for (const p of products) {
    await prisma.product.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
    console.log(`  ✓ Product: ${p.name}`);
  }

  // ---- Admin user ----
  const adminEmail = process.env.ADMIN_EMAIL || "[email protected]";
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || "ChangeMe123!";
  await prisma.user.upsert({
    where: { email: adminEmail },
    update: { role: "ADMIN" },
    create: {
      email: adminEmail,
      name: "Administrator",
      password: bcrypt.hashSync(adminPassword, 10),
      role: "ADMIN",
    },
  });
  console.log(`  ✓ Admin user: ${adminEmail} (password: ${adminPassword})`);

  console.log("✅ Seed complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
