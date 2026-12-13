import { createClient } from "@/lib/supabase/server";
import { escapeXml, SITE_URL } from "@/lib/seo";

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("palettes")
    .select("id, updated_at, identity:palette_identities(slug)")
    .eq("status", "published")
    .order("id")
    .limit(5000);

  if (error) {
    throw new Error(`Failed to build palette sitemap: ${error.message}`);
  }

  const entries = (data ?? [])
    .filter((palette) => palette.identity?.slug)
    .map((palette) => {
      const url = `${SITE_URL}/palettes/${palette.id}-${palette.identity!.slug}`;

      return `<url><loc>${escapeXml(url)}</loc>${
        palette.updated_at
          ? `<lastmod>${escapeXml(palette.updated_at)}</lastmod>`
          : ""
      }</url>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
