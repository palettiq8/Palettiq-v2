import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface ColorIndustryLandingPageProps {
  params: Promise<{ family: string; industry: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("color", "industry").map((landing) => ({
    family: landing.selections[0].slug,
    industry: landing.selections[1].slug,
  }));
}

export async function generateMetadata({
  params,
}: ColorIndustryLandingPageProps): Promise<Metadata> {
  const { family, industry } = await params;
  const landing = getPaletteLandingBySegments([
    "color",
    family,
    "industry",
    industry,
  ]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function ColorIndustryLandingPage({
  params,
}: ColorIndustryLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ family, industry }) => [
        "color",
        family,
        "industry",
        industry,
      ]}
    />
  );
}
