import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { fetchPaletteById } from "@/lib/queries/palette-details";
import { parsePaletteParam } from "@/lib/utils/palette-route";

export const size = {
  width: 1200,
  height: 630,
};

let logoDataUri: Promise<string> | null = null;

function getLogoDataUri() {
  logoDataUri ??= readFile(path.join(process.cwd(), "public/logo.svg")).then(
    (file) => `data:image/svg+xml;base64,${file.toString("base64")}`,
  );

  return logoDataUri;
}

export const contentType = "image/png";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ palette: string }> },
) {
  const { palette: paletteParam } = await params;
  const parsed = parsePaletteParam(paletteParam);

  if (!parsed) {
    return new Response("Palette not found", { status: 404 });
  }

  const palette = await fetchPaletteById(parsed.id);

  if (!palette?.identity?.slug) {
    return new Response("Palette not found", { status: 404 });
  }

  const colors = palette.colors
    .map((color) => color.hex)
    .filter((hex): hex is string => Boolean(hex))
    .slice(0, 5);

  if (colors.length === 0) {
    return Response.redirect(new URL("/og-image.webp", request.url), 307);
  }

  try {
    const logoSrc = await getLogoDataUri();

    const image = new ImageResponse(
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0B0B0F",
          color: "#F8F7F4",
          padding: "64px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- next/og ImageResponse requires an <img> element. */}
          <img src={logoSrc} alt="" width={44} height={44} />

          <div
            style={{
              fontSize: "30px",
              fontWeight: 600,
              letterSpacing: "-0.02em",
            }}
          >
            Palettiq
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              maxWidth: "1050px",
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.04em",
            }}
          >
            {palette.identity.name}
          </div>

          <div
            style={{
              display: "flex",
              width: "100%",
              height: "190px",
              marginTop: "44px",
              overflow: "hidden",
              borderRadius: "24px",
            }}
          >
            {colors.map((hex) => (
              <div
                key={hex}
                style={{
                  flex: 1,
                  height: "100%",
                  backgroundColor: hex,
                }}
              />
            ))}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            color: "#A6A3AB",
            fontSize: "22px",
          }}
        >
          <span>
            {palette.identity.tagline ?? "Discover inspiring color palettes"}
          </span>
          <span>palettiq.net</span>
        </div>
      </div>,
      {
        ...size,
      },
    );

    image.headers.set(
      "Cache-Control",
      "public, s-maxage=86400, stale-while-revalidate=604800",
    );

    return image;
  } catch {
    return Response.redirect(new URL("/og-image.webp", request.url), 307);
  }
}
