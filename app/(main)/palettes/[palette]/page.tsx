import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import { connection } from "next/server";

import {
  fetchPaletteById,
  fetchSimilarPalettes,
} from "@/lib/queries/palette-details";
import type { PaletteDetailData } from "@/lib/types";
import { createPageMetadata, SITE_URL } from "@/lib/seo";
import { parsePaletteParam } from "@/lib/utils/palette-route";

import { PaletteHero } from "@/components/Palettes/Details/PaletteHero";
import { PaletteColorBreakdown } from "@/components/Palettes/Details/PaletteColorBreakdown";
import { PaletteAbout } from "@/components/Palettes/Details/PaletteAbout";
import { PaletteCharacteristics } from "@/components/Palettes/Details/PaletteCharacteristics";
import { PaletteDesignContext } from "@/components/Palettes/Details/PaletteDesignContext";
import { PaletteDetailsSkeleton } from "@/components/Palettes/Details/PaletteDetailsSkeleton";
import { SimilarPalettes } from "@/components/Palettes/Details/SimilarPalettes";

interface PaletteDetailsPageProps {
  params: Promise<{
    palette: string;
  }>;
}

export async function generateMetadata({
  params,
}: PaletteDetailsPageProps): Promise<Metadata> {
  await connection();
  const { palette: paletteParam } = await params;
  const parsed = parsePaletteParam(paletteParam);

  if (!parsed) {
    return {};
  }

  const palette = await fetchPaletteById(parsed.id);

  if (!palette?.identity) {
    return {};
  }

  const hexValues = palette.colors
    .map((color) => color.hex?.toUpperCase())
    .filter((hex): hex is string => Boolean(hex));

  const description =
    palette.identity.short_description ??
    `${palette.identity.name} is a ${hexValues.length}-color palette: ${hexValues.join(", ")}. Explore its colors, contrast, and similar palettes on Palettiq.`;

  return createPageMetadata({
    title: `${palette.identity.name} Color Palette`,
    description,
    path: `/palettes/${palette.id}-${palette.identity.slug}`,
    image: `/palettes/${palette.id}-${palette.identity.slug}/og-image`,
    imageAlt: `${palette.identity.name} color palette — Palettiq`,
  });
}

export default function PaletteDetailsPage({
  params,
}: PaletteDetailsPageProps) {
  return (
    <Suspense fallback={<PaletteDetailsSkeleton />}>
      <PaletteDetailsContent params={params} />
    </Suspense>
  );
}

async function PaletteDetailsContent({ params }: PaletteDetailsPageProps) {
  await connection();

  const { palette: paletteParam } = await params;

  const separatorIndex = paletteParam.indexOf("-");

  if (separatorIndex === -1) {
    notFound();
  }

  const id = Number(paletteParam.slice(0, separatorIndex));
  const slug = paletteParam.slice(separatorIndex + 1);

  if (!Number.isSafeInteger(id) || id <= 0 || !slug) {
    notFound();
  }

  const paletteData = await fetchPaletteById(id);

  if (!paletteData?.identity?.slug) {
    notFound();
  }

  const canonicalSlug = paletteData.identity.slug;

  if (slug !== canonicalSlug) {
    permanentRedirect(`/palettes/${id}-${canonicalSlug}`);
  }

  const similarPalettes = await fetchSimilarPalettes(id).catch((error) => {
    console.error(
      `[palette-details] Failed to load similar palettes for palette ${id}`,
      error,
    );
    return [];
  });

  const paletteUrl = `${SITE_URL}/palettes/${id}-${canonicalSlug}`;
  const paletteDescription =
    paletteData.identity.short_description ??
    `${paletteData.identity.name} is a color palette on Palettiq.`;

  const paletteForClient: PaletteDetailData = {
    id: paletteData.id,
    is_free: paletteData.is_free,
    creation_method: paletteData.creation_method,
    inspiration_sources: paletteData.inspiration_sources,
    identity: paletteData.identity
      ? {
          name: paletteData.identity.name,
          slug: paletteData.identity.slug,
          short_description: paletteData.identity.short_description,
          long_description: paletteData.identity.long_description,
          tagline: paletteData.identity.tagline,
          author: paletteData.identity.author,
          best_for: paletteData.identity.best_for,
        }
      : null,
    colors: paletteData.colors,
  };

  const paletteStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `${paletteData.identity.name} Color Palette`,
    description: paletteDescription,
    url: paletteUrl,
    image: `${SITE_URL}/og-image.webp`,
    isPartOf: {
      "@type": "WebSite",
      name: "Palettiq",
      url: SITE_URL,
    },
    inLanguage: "en",
  };

  return (
    <main className="mx-auto w-full max-w-7xl space-y-12 px-4 py-8 sm:px-6 sm:py-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(paletteStructuredData).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <PaletteHero palette={paletteForClient} />
      <PaletteColorBreakdown colors={paletteData.colors} />
      <PaletteAbout identity={paletteData.identity} />
      <PaletteCharacteristics filters={paletteData.filters} />
      <PaletteDesignContext filters={paletteData.filters} />
      <SimilarPalettes palettes={similarPalettes} />
    </main>
  );
}
