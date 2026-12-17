import { connection } from "next/server";

import { getAllPaletteLandings } from "@/lib/palette-landings";
import { getPaletteLandingEligibility } from "@/lib/queries/palette-landing-eligibility";
import { escapeXml, SITE_URL } from "@/lib/seo";
import { SITEMAP_XML_HEADERS } from "@/lib/sitemap/palettes";

export async function GET() {
  await connection();

  const landings = getAllPaletteLandings();
  const eligibility = await Promise.all(
    landings.map(async (landing) => ({
      landing,
      result: await getPaletteLandingEligibility(landing.path),
    })),
  );

  const entries = eligibility
    .filter((item) => item.result.isIndexable)
    .map(
      ({ landing }) =>
        `<url><loc>${escapeXml(`${SITE_URL}${landing.path}`)}</loc></url>`,
    )
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${entries}</urlset>`;

  return new Response(xml, {
    headers: SITEMAP_XML_HEADERS,
  });
}
