import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface ColorMoodLandingPageProps {
  params: Promise<{ family: string; mood: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("color", "mood").map((landing) => ({
    family: landing.selections[0].slug,
    mood: landing.selections[1].slug,
  }));
}

export async function generateMetadata({
  params,
}: ColorMoodLandingPageProps): Promise<Metadata> {
  const { family, mood } = await params;
  const landing = getPaletteLandingBySegments(["color", family, "mood", mood]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function ColorMoodLandingPage({
  params,
}: ColorMoodLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ family, mood }) => ["color", family, "mood", mood]}
    />
  );
}
