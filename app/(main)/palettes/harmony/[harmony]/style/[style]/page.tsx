import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface HarmonyStyleLandingPageProps {
  params: Promise<{ harmony: string; style: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("harmony", "style").map((landing) => ({
    harmony: landing.selections[0].slug,
    style: landing.selections[1].slug,
  }));
}

export async function generateMetadata({
  params,
}: HarmonyStyleLandingPageProps): Promise<Metadata> {
  const { harmony, style } = await params;
  const landing = getPaletteLandingBySegments([
    "harmony",
    harmony,
    "style",
    style,
  ]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function HarmonyStyleLandingPage({
  params,
}: HarmonyStyleLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ harmony, style }) => [
        "harmony",
        harmony,
        "style",
        style,
      ]}
    />
  );
}
