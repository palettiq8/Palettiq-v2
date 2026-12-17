import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";

import PalettesExploreHeader from "@/components/Palettes/PalettesExploreHeader";
import PalettesExplorer from "@/components/Palettes/PalettesExplorer";
import { FeaturedPalettes } from "@/components/Palettes/FeaturedPalettes";
import { createPageMetadata } from "@/lib/seo";

type HomePageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const title = "Color Palette Discovery & Visualization";
const description =
  "Explore color palettes by color family, harmony, mood, style, temperature, industry, use case, and mode. Preview palettes in realistic interfaces with interactive visualization.";

export async function generateMetadata({
  searchParams,
}: HomePageProps): Promise<Metadata> {
  const params = await searchParams;
  const hasQuery = Object.keys(params).length > 0;

  return createPageMetadata({
    title,
    description,
    path: hasQuery ? undefined : "/",
    noIndex: hasQuery,
  });
}

export default function Page() {
  return (
    <div className="w-full">
      <Suspense fallback={null}>
        <MetadataRuntime />
      </Suspense>

      <header className="w-full px-4 pt-6">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-4xl leading-11">
          Discover color palettes
        </h1>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          Explore color palettes by color family, harmony, mood, style,
          temperature, industry, use case, and mode. Browse the full library or
          start from focused palette topic pages, then see how palettes come to
          life through advanced, interactive visualization.
        </p>
      </header>

      <Suspense fallback={null}>
        <FeaturedPalettes />
      </Suspense>

      <PalettesExploreHeader />
      <PalettesExplorer />
    </div>
  );
}

async function MetadataRuntime() {
  await connection();
  return null;
}
