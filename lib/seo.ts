import type { Metadata } from "next";

export const SITE_URL = "https://palettiq.net";
export const SITE_NAME = "Palettiq";
export const DEFAULT_OG_IMAGE = "/og-image.webp";
export const DEFAULT_OG_IMAGE_WIDTH = 1200;
export const DEFAULT_OG_IMAGE_HEIGHT = 630;
export const DEFAULT_OG_IMAGE_ALT =
  "Palettiq — Discover inspiring color palettes through interactive visualization";

export function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

type PageSeoOptions = {
  title: string;
  description: string;
  path?: string;
  absoluteTitle?: boolean;
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
};

export function createPageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
  image = DEFAULT_OG_IMAGE,
  imageAlt = DEFAULT_OG_IMAGE_ALT,
  noIndex = false,
}: PageSeoOptions): Metadata {
  const url = path ? `${SITE_URL}${path}` : undefined;
  const imageUrl = image.startsWith("http") ? image : `${SITE_URL}${image}`;

  return {
    ...(absoluteTitle ? { title: { absolute: title } } : { title }),
    description,
    ...(url ? { alternates: { canonical: url } } : {}),
    ...(noIndex
      ? {
          robots: {
            index: false,
            follow: true,
          },
        }
      : {}),
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      ...(url ? { url } : {}),
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: DEFAULT_OG_IMAGE_WIDTH,
          height: DEFAULT_OG_IMAGE_HEIGHT,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
    },
  };
}
