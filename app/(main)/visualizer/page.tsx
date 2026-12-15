import { redirect } from "next/navigation";
import { connection } from "next/server";

import { fetchRandomPalettePool } from "@/lib/queries/palette-details";
import { getPaletteVisualizeHref } from "@/lib/utils/palette-route";

export const instant = false;

export default async function RandomVisualizerPage() {
  await connection();

  const [palette] = await fetchRandomPalettePool(1);

  if (!palette?.identity?.slug) {
    redirect("/");
  }

  redirect(getPaletteVisualizeHref(palette.id, palette.identity.slug));
}
