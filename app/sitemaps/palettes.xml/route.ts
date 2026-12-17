import {
  getPaletteSitemapXml,
  SITEMAP_XML_HEADERS,
} from "@/lib/sitemap/palettes";

export async function GET() {
  const xml = await getPaletteSitemapXml(1);

  return new Response(xml, {
    headers: SITEMAP_XML_HEADERS,
  });
}
