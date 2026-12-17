import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface ColorLandingPageProps {
  params: Promise<{ family: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("color").map((landing) => ({
    family: landing.selections[0].slug,
  }));
}

export async function generateMetadata({
  params,
}: ColorLandingPageProps): Promise<Metadata> {
  const { family } = await params;
  const landing = getPaletteLandingBySegments(["color", family]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function ColorLandingPage({ params }: ColorLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ family }) => ["color", family]}
    />
  );
}
