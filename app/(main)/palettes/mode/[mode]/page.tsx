import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface ModeLandingPageProps {
  params: Promise<{ mode: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("mode").map((landing) => ({
    mode: landing.selections[0].slug,
  }));
}

export async function generateMetadata({
  params,
}: ModeLandingPageProps): Promise<Metadata> {
  const { mode } = await params;
  const landing = getPaletteLandingBySegments(["mode", mode]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function ModeLandingPage({ params }: ModeLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ mode }) => ["mode", mode]}
    />
  );
}
