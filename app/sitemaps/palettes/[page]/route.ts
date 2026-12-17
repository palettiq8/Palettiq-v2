import {
  getPaletteSitemapXml,
  SITEMAP_XML_HEADERS,
} from "@/lib/sitemap/palettes";

const PALETTE_SITEMAP_FILE_PATTERN = /^([1-9]\d*)\.xml$/;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ page: string }> },
) {
  const { page: pageParam } = await params;
  const match = PALETTE_SITEMAP_FILE_PATTERN.exec(pageParam);

  if (!match) {
    return new Response("Not found", { status: 404 });
  }

  const page = Number(match[1]);

  if (!Number.isSafeInteger(page) || page < 2) {
    return new Response("Not found", { status: 404 });
  }

  const xml = await getPaletteSitemapXml(page);

  return new Response(xml, {
    headers: SITEMAP_XML_HEADERS,
  });
}
