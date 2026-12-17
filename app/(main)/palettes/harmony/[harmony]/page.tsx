import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface HarmonyLandingPageProps {
  params: Promise<{ harmony: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("harmony").map((landing) => ({
    harmony: landing.selections[0].slug,
  }));
}

export async function generateMetadata({
  params,
}: HarmonyLandingPageProps): Promise<Metadata> {
  const { harmony } = await params;
  const landing = getPaletteLandingBySegments(["harmony", harmony]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function HarmonyLandingPage({
  params,
}: HarmonyLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ harmony }) => ["harmony", harmony]}
    />
  );
}
