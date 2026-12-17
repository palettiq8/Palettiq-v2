import Link from "next/link";

import { PaletteLandingExperience } from "@/components/Palettes/Landing/PaletteLandingExperience";
import { PaletteLandingBreadcrumbs } from "@/components/Palettes/Landing/PaletteLandingBreadcrumbs";
import {
  getPaletteLandingParent,
  getRelatedPaletteLandings,
  type PaletteLandingConfig,
} from "@/lib/palette-landings";
import { getPaletteLandingContent } from "@/lib/palette-landings-content";
import { SITE_URL } from "@/lib/seo";

interface PaletteLandingPageProps {
  landing: PaletteLandingConfig;
}

export function PaletteLandingPage({ landing }: PaletteLandingPageProps) {
  const content = getPaletteLandingContent(landing);
  const parent = getPaletteLandingParent(landing);
  const relatedLandings = getRelatedPaletteLandings(landing);

  const breadcrumbs = [
    { name: "Home", href: "/" },
    ...(parent
      ? [
          {
            name: getPaletteLandingContent(parent).title,
            href: parent.path,
          },
        ]
      : []),
    { name: content.breadcrumbLabel, href: landing.path },
  ];

  const breadcrumbStructuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: breadcrumbs.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };

  return (
    <main className="w-full py-8 sm:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbStructuredData).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />

      <div className="px-4">
        <PaletteLandingBreadcrumbs items={breadcrumbs} />

        <header className="mt-5 max-w-6xl space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight leading-11 sm:text-4xl">
            {content.heading}
          </h1>
          <p className="text-base leading-relaxed text-muted-foreground">
            {content.intro}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            {content.context}
          </p>
        </header>
      </div>

      <div className="mt-4">
        <PaletteLandingExperience
          key={landing.path}
          landingPath={landing.path}
        />
      </div>

      {relatedLandings.length > 0 && (
        <section
          aria-labelledby="related-palette-pages"
          className="mt-10 border-t border-border px-4 pt-6"
        >
          <h2
            id="related-palette-pages"
            className="text-base font-semibold tracking-tight"
          >
            Related palettes
          </h2>

          <ul className="mt-3 flex flex-wrap gap-2">
            {relatedLandings.map((related) => (
              <li key={related.path}>
                <Link
                  href={related.path}
                  className="inline-flex rounded-full border px-3 py-1 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  {getPaletteLandingContent(related).title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}
