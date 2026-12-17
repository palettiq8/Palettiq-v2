import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface ColorStyleLandingPageProps {
  params: Promise<{ family: string; style: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("color", "style").map((landing) => ({
    family: landing.selections[0].slug,
    style: landing.selections[1].slug,
  }));
}

export async function generateMetadata({
  params,
}: ColorStyleLandingPageProps): Promise<Metadata> {
  const { family, style } = await params;
  const landing = getPaletteLandingBySegments([
    "color",
    family,
    "style",
    style,
  ]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function ColorStyleLandingPage({
  params,
}: ColorStyleLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ family, style }) => [
        "color",
        family,
        "style",
        style,
      ]}
    />
  );
}
