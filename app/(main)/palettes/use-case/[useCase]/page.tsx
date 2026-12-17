import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface UseCaseLandingPageProps {
  params: Promise<{ useCase: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("use-case").map((landing) => ({
    useCase: landing.selections[0].slug,
  }));
}

export async function generateMetadata({
  params,
}: UseCaseLandingPageProps): Promise<Metadata> {
  const { useCase } = await params;
  const landing = getPaletteLandingBySegments(["use-case", useCase]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function UseCaseLandingPage({
  params,
}: UseCaseLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ useCase }) => ["use-case", useCase]}
    />
  );
}
