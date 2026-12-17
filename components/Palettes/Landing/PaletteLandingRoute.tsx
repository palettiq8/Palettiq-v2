import { connection } from "next/server";
import { notFound } from "next/navigation";

import { PaletteLandingPage } from "@/components/Palettes/Landing/PaletteLandingPage";
import { getPaletteLandingBySegments } from "@/lib/palette-landings";

interface PaletteLandingRouteProps<
  T extends Record<string, string>,
> {
  params: Promise<T>;
  getSegments: (params: T) => readonly string[];
}

export async function PaletteLandingRoute<
  T extends Record<string, string>,
>({ params, getSegments }: PaletteLandingRouteProps<T>) {
  await connection();

  const landing = getPaletteLandingBySegments(getSegments(await params));

  if (!landing) notFound();

  return <PaletteLandingPage landing={landing} />;
}
