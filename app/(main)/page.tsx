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

const title = "Explore Color Palettes";
const description =
  "Discover and explore beautiful color palettes by color, mood, style, and industry. Find color inspiration for your next creative project.";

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

      <header className="w-full px-4 pt-6 sm:px-6">
        <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Explore Color Palettes
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          Browse palettes by color, mood, style, and industry, then preview the
          ones that fit your project in a realistic interface.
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
