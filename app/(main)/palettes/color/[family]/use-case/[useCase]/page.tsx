import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface ColorUseCaseLandingPageProps {
  params: Promise<{ family: string; useCase: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("color", "use-case").map((landing) => ({
    family: landing.selections[0].slug,
    useCase: landing.selections[1].slug,
  }));
}

export async function generateMetadata({
  params,
}: ColorUseCaseLandingPageProps): Promise<Metadata> {
  const { family, useCase } = await params;
  const landing = getPaletteLandingBySegments([
    "color",
    family,
    "use-case",
    useCase,
  ]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function ColorUseCaseLandingPage({
  params,
}: ColorUseCaseLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ family, useCase }) => [
        "color",
        family,
        "use-case",
        useCase,
      ]}
    />
  );
}
