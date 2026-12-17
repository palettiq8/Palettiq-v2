import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface MoodLandingPageProps {
  params: Promise<{ mood: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("mood").map((landing) => ({
    mood: landing.selections[0].slug,
  }));
}

export async function generateMetadata({
  params,
}: MoodLandingPageProps): Promise<Metadata> {
  const { mood } = await params;
  const landing = getPaletteLandingBySegments(["mood", mood]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function MoodLandingPage({ params }: MoodLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ mood }) => ["mood", mood]}
    />
  );
}
