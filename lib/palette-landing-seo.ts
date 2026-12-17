import "server-only";

import type { Metadata } from "next";
import { connection } from "next/server";

import { getPaletteLandingEligibility } from "@/lib/queries/palette-landing-eligibility";
import { getPaletteLandingContent } from "@/lib/palette-landings-content";
import { createPageMetadata } from "@/lib/seo";
import type { PaletteLandingConfig } from "@/lib/palette-landings";

export async function buildPaletteLandingMetadata(
  landing: PaletteLandingConfig,
): Promise<Metadata> {
  await connection();

  const content = getPaletteLandingContent(landing);
  let isIndexable = true;

  try {
    const eligibility = await getPaletteLandingEligibility(landing.path);
    isIndexable = eligibility.isIndexable;
  } catch (error) {
    console.error(
      `[palette-landing] Failed to evaluate indexing eligibility for ${landing.path}`,
      error,
    );
    isIndexable = false;
  }

  return createPageMetadata({
    title: content.title,
    description: content.description,
    path: landing.path,
    noIndex: !isIndexable,
  });
}
