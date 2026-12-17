import type { Metadata } from "next";

import { PaletteLandingRoute } from "@/components/Palettes/Landing/PaletteLandingRoute";
import { buildPaletteLandingMetadata } from "@/lib/palette-landing-seo";
import {
  getPaletteLandingBySegments,
  getPaletteLandingsForRoute,
} from "@/lib/palette-landings";

interface TemperatureLandingPageProps {
  params: Promise<{ temperature: string }>;
}

export const instant = false;

export function generateStaticParams() {
  return getPaletteLandingsForRoute("temperature").map((landing) => ({
    temperature: landing.selections[0].slug,
  }));
}

export async function generateMetadata({
  params,
}: TemperatureLandingPageProps): Promise<Metadata> {
  const { temperature } = await params;
  const landing = getPaletteLandingBySegments(["temperature", temperature]);

  if (!landing) return {};

  return buildPaletteLandingMetadata(landing);
}

export default function TemperatureLandingPage({
  params,
}: TemperatureLandingPageProps) {
  return (
    <PaletteLandingRoute
      params={params}
      getSegments={({ temperature }) => ["temperature", temperature]}
    />
  );
}
