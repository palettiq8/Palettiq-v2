import { escapeXml, SITE_URL } from "@/lib/seo";

const SITEMAPS = [
  `${SITE_URL}/sitemaps/pages.xml`,
  `${SITE_URL}/sitemaps/palettes.xml`,
  `${SITE_URL}/blog/sitemap.xml`,
] as const;

export function GET() {
  const entries = SITEMAPS.map(
    (url) => `<sitemap><loc>${escapeXml(url)}</loc></sitemap>`,
  ).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
