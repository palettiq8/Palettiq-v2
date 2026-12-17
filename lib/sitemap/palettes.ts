import "server-only";

import { createClient } from "@/lib/supabase/server";
import { escapeXml, SITE_URL } from "@/lib/seo";

export const PALETTE_SITEMAP_PAGE_SIZE = 5000;

const PALETTE_SITEMAP_DB_BATCH_SIZE = 1000;

export const SITEMAP_XML_HEADERS = {
  "Content-Type": "application/xml; charset=utf-8",
  "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
} as const;

export function getPaletteSitemapPageCount(totalPalettes: number): number {
  return Math.max(
    1,
    Math.ceil(Math.max(0, totalPalettes) / PALETTE_SITEMAP_PAGE_SIZE),
  );
}

export function getPaletteSitemapPagePath(page: number): string {
  return page === 1
    ? "/sitemaps/palettes.xml"
    : `/sitemaps/palettes/${page}.xml`;
}

export function getPaletteSitemapPageUrl(page: number): string {
  return `${SITE_URL}${getPaletteSitemapPagePath(page)}`;
}

export async function getPublishedPaletteSitemapCount(): Promise<number> {
  const supabase = await createClient();

  const { count, error } = await supabase
    .from("palettes")
    .select("id", { count: "exact", head: true })
    .eq("status", "published");

  if (error) {
    throw new Error(`Failed to count published palettes: ${error.message}`);
  }

  return count ?? 0;
}

export async function getPaletteSitemapXml(page: number): Promise<string> {
  if (!Number.isSafeInteger(page) || page < 1) {
    throw new Error("Invalid palette sitemap page.");
  }

  const supabase = await createClient();
  const chunkStart = (page - 1) * PALETTE_SITEMAP_PAGE_SIZE;
  const chunkEnd = chunkStart + PALETTE_SITEMAP_PAGE_SIZE;
  const entries: string[] = [];
  let offset = chunkStart;

  while (offset < chunkEnd) {
    const batchSize = Math.min(
      PALETTE_SITEMAP_DB_BATCH_SIZE,
      chunkEnd - offset,
    );

    const { data, error } = await supabase
      .from("palettes")
      .select("id, updated_at, identity:palette_identities(slug)")
      .eq("status", "published")
      .order("id")
      .range(offset, offset + batchSize - 1);

    if (error) {
      throw new Error(`Failed to build palette sitemap: ${error.message}`);
    }

    const rows = (data ?? []).slice(0, batchSize);

    if (rows.length === 0) break;

    for (const palette of rows) {
      const slug = palette.identity?.slug;

      if (!slug) continue;

      const url = `${SITE_URL}/palettes/${palette.id}-${slug}`;

      entries.push(
        `<url><loc>${escapeXml(url)}</loc>${
          palette.updated_at
            ? `<lastmod>${escapeXml(palette.updated_at)}</lastmod>`
            : ""
        }</url>`,
      );
    }

    offset += rows.length;
  }

  return `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries.join("")}</urlset>`;
}
