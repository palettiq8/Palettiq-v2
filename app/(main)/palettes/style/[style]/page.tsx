import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface StyleLandingPageProps {
  params: Promise<{ style: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("style").map((landing) => ({
    style: landing.selections[0].slug,
  }));
}

export async function generateMetadata({
  params,
}: StyleLandingPageProps): Promise<Metadata> {
  const { style } = await params;
  const landing = getPaletteLandingBySegments(["style", style]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function StyleLandingPage({ params }: StyleLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ style }) => ["style", style]}
    />
  );
}
