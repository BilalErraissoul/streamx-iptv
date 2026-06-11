/** @type {import('next-sitemap').IConfig} */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.yourdomain.com";

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  generateIndexSitemap: false,
  changefreq: "weekly",
  priority: 0.7,
  exclude: ["/dashboard", "/dashboard/*", "/admin", "/admin/*", "/order-success", "/login", "/register"],
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin", "/dashboard", "/api", "/order-success"],
      },
    ],
    additionalSitemaps: [`${siteUrl}/sitemap.xml`],
  },
  transform: async (config, path) => {
    let priority = 0.7;
    if (path === "/") priority = 1.0;
    else if (path.startsWith("/pricing") || path.startsWith("/checkout")) priority = 0.9;
    else if (path.startsWith("/blog") || path.startsWith("/setup")) priority = 0.8;
    return {
      loc: path,
      changefreq: config.changefreq,
      priority,
      lastmod: new Date().toISOString(),
      alternateRefs: ["en", "fr", "ar", "es"].map((l) => ({
        href: `${siteUrl}/${l}${path === "/" ? "" : path}`,
        hreflang: l,
      })),
    };
  },
};
