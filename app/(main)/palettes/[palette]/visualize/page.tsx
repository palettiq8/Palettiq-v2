import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound, permanentRedirect } from "next/navigation";
import { connection } from "next/server";

import {
  fetchRandomPalettePool,
  fetchVisualizerPaletteById,
} from "@/lib/queries/palette-details";
import { createPageMetadata } from "@/lib/seo";
import {
  getPaletteVisualizeHref,
  parsePaletteParam,
} from "@/lib/utils/palette-route";
import { PaletteVisualizer } from "@/components/Visualizer/PaletteVisualizer";
import { VisualizerSkeleton } from "@/components/Visualizer/VisualizerSkeleton";

interface VisualizerPageProps {
  params: Promise<{ palette: string }>;
}

export async function generateMetadata({
  params,
}: VisualizerPageProps): Promise<Metadata> {
  await connection();
  const { palette: paletteParam } = await params;
  const parsed = parsePaletteParam(paletteParam);

  if (!parsed) {
    return {};
  }

  const palette = await fetchVisualizerPaletteById(parsed.id);

  if (!palette?.identity) {
    return {};
  }

  return createPageMetadata({
    title: `${palette.identity.name} Palette Visualizer`,
    description: `Interactively preview the ${palette.identity.name} color palette in real website, dashboard, e-commerce, and mobile layouts, with its colors mapped to interface roles.`,
    path: `/palettes/${palette.id}-${palette.identity.slug}`,
    imageAlt: `${palette.identity.name} color palette — Palettiq`,
    noIndex: true,
  });
}

export default function VisualizerPage({ params }: VisualizerPageProps) {
  return (
    <Suspense fallback={<VisualizerSkeleton />}>
      <VisualizerContent params={params} />
    </Suspense>
  );
}

async function VisualizerContent({ params }: VisualizerPageProps) {
  await connection();

  const { palette: paletteParam } = await params;

  const parsed = parsePaletteParam(paletteParam);

  if (!parsed) {
    notFound();
  }

  const { id, slug } = parsed;

  const palette = await fetchVisualizerPaletteById(id);

  if (!palette?.identity?.slug) {
    notFound();
  }

  const canonicalSlug = palette.identity.slug;

  if (slug !== canonicalSlug) {
    permanentRedirect(getPaletteVisualizeHref(id, canonicalSlug));
  }

  const randomPalettes = await fetchRandomPalettePool(8, palette.id).catch(
    (error) => {
      console.error(
        `[visualizer] Failed to load random palettes for palette ${palette.id}`,
        error,
      );
      return [];
    },
  );

  return (
    <PaletteVisualizer
      palette={palette}
      initialRandomPalettes={randomPalettes}
    />
  );
}
