import Link from "next/link";
import { connection } from "next/server";

import { fetchFeaturedPalettes } from "@/lib/queries/featured-palettes";
import { getPaletteHref } from "@/lib/utils/palette-route";
import { Button } from "../ui/button";

export async function FeaturedPalettes() {
  await connection();

  const palettes = await fetchFeaturedPalettes(6);

  if (palettes.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="featured-palettes"
      className="w-full px-4 mt-2 sm:px-6"
    >
      <div className="flex flex-wrap items-center gap-2">
        <h2
          id="featured-palettes"
          className="text-sm font-medium tracking-wide text-muted-foreground uppercase"
        >
          A few palettes to start with
        </h2>

        {palettes.map((palette) => (
          <Link
            key={palette.id}
            href={getPaletteHref(palette.id, palette.slug)}
          >
            <Button variant={"outline"}>
              <span
              aria-hidden
              className="flex h-4 w-12 shrink-0 overflow-hidden rounded-full ring-1 ring-border"
            >
              {palette.colors.map((color, index) => (
                <span
                  key={`${color.hex}-${index}`}
                  className="flex-1"
                  style={{ backgroundColor: color.hex ?? "transparent" }}
                />
              ))}
            </span>
            {palette.name}
            </Button>
          </Link>
        ))}
      </div>
    </section>
  );
}
