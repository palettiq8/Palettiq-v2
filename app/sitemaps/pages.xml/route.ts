import { escapeXml, SITE_URL } from "@/lib/seo";

const PUBLIC_PAGES = [
  "",
  "/about",
  "/help-center",
  "/terms-and-conditions",
  "/privacy-policy",
  "/cookie-policy",
] as const;

export function GET() {
  const entries = PUBLIC_PAGES.map(
    (path) =>
      `<url><loc>${escapeXml(`${SITE_URL}${path}`)}</loc></url>`,
  ).join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
