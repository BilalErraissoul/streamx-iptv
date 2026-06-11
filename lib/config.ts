export const siteConfig = {
  name: process.env.NEXT_PUBLIC_SITE_NAME || "StreamX IPTV",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  description:
    "Premium IPTV subscription 2026 with 10,000+ live channels in 4K. Watch World Cup 2026, sports, movies & series on any device. Instant delivery, 24/7 support.",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "212600000000",
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
  locales: ["en", "fr", "ar", "es"],
  defaultLocale: "en",
  bank: {
    name: process.env.NEXT_PUBLIC_BANK_NAME || "Your Bank",
    iban: process.env.NEXT_PUBLIC_BANK_IBAN || "XX00 0000 0000 0000",
    beneficiary: process.env.NEXT_PUBLIC_BANK_BENEFICIARY || "Your Company Ltd",
  },
};

export const whatsappLink = (text?: string) =>
  `https://wa.me/${siteConfig.whatsapp}${
    text ? `?text=${encodeURIComponent(text)}` : ""
  }`;

// World Cup 2026 final (estimated) — used by the countdown timer
export const WORLD_CUP_FINAL = new Date("2026-07-19T19:00:00Z");
