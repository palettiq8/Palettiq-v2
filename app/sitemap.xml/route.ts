import { escapeXml, SITE_URL } from "@/lib/seo";
import {
  getPaletteSitemapPageCount,
  getPaletteSitemapPageUrl,
  getPublishedPaletteSitemapCount,
} from "@/lib/sitemap/palettes";

export async function GET() {
  const palettePageCount = getPaletteSitemapPageCount(
    await getPublishedPaletteSitemapCount(),
  );

  const sitemapUrls = [
    `${SITE_URL}/sitemaps/pages.xml`,
    `${SITE_URL}/sitemaps/landing-pages.xml`,
    ...Array.from({ length: palettePageCount }, (_, index) =>
      getPaletteSitemapPageUrl(index + 1),
    ),
    `${SITE_URL}/blog/sitemap.xml`,
  ];

  const entries = sitemapUrls
    .map((url) => `<sitemap><loc>${escapeXml(url)}</loc></sitemap>`)
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?><sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
