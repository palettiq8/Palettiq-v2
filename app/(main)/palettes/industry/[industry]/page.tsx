import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface IndustryLandingPageProps {
  params: Promise<{ industry: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("industry").map((landing) => ({
    industry: landing.selections[0].slug,
  }));
}

export async function generateMetadata({
  params,
}: IndustryLandingPageProps): Promise<Metadata> {
  const { industry } = await params;
  const landing = getPaletteLandingBySegments(["industry", industry]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function IndustryLandingPage({
  params,
}: IndustryLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ industry }) => ["industry", industry]}
    />
  );
}
