import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Providers } from "./providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ExitIntentPopup } from "@/components/ExitIntentPopup";
import { LiveOrderCounter } from "@/components/LiveOrderCounter";
import { StickyMobileCTA } from "@/components/home/StickyMobileCTA";
import { SiteHeader, SiteFooterExtras } from "@/components/ConditionalSiteChrome";
import { MainWrapper } from "@/components/MainWrapper";
import { siteConfig } from "@/lib/config";
import { JsonLd, organizationJsonLd } from "@/lib/seo";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Best IPTV Subscription 2026 | 10,000+ Channels in 4K`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "IPTV subscription 2026",
    "best IPTV service",
    "buy IPTV",
    "IPTV World Cup 2026",
    "4K IPTV",
    "IPTV Smart TV",
  ],
  robots: { index: true, follow: true },
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans`}
      >
        <JsonLd data={organizationJsonLd()} />
        {siteConfig.adsenseClient && (
          <Script
            async
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${siteConfig.adsenseClient}`}
            crossOrigin="anonymous"
            strategy="afterInteractive"
          />
        )}
        <Providers>
          <SiteHeader>
            <Header />
          </SiteHeader>
          <MainWrapper>{children}</MainWrapper>
          <SiteHeader>
            <Footer />
          </SiteHeader>
          <SiteFooterExtras>
            <WhatsAppButton />
            <ExitIntentPopup />
            <LiveOrderCounter />
            <StickyMobileCTA />
          </SiteFooterExtras>
        </Providers>
      </body>
    </html>
  );
}
