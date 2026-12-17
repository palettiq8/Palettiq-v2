import Image from "next/image";
import Link from "next/link";
import { Globe } from "lucide-react";
import { SiGithub, SiProducthunt, SiX } from "@icons-pack/react-simple-icons";

import { Button } from "@/components/ui/button";
import { createPageMetadata } from "@/lib/seo";

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.23 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.46c.98 0 1.77-.77 1.77-1.72V1.72C24 .77 23.21 0 22.23 0z" />
    </svg>
  );
}

export const metadata = createPageMetadata({
  title: "About Palettiq",
  description:
    "Palettes can look good as swatches and still fail in a real design. Palettiq, built by Ahnaf Shahriar Muiz, lets you test them in real UI layouts.",
  path: "/about",
  absoluteTitle: true,
});

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/ahnafshahriarmuiz",
    icon: SiGithub,
  },
  {
    label: "X",
    href: "https://x.com/AhnafSMuiz",
    icon: SiX,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ahnafshahriarmuiz/",
    icon: LinkedinIcon,
  },
  {
    label: "Website",
    href: "https://www.ahnafshahriarmuiz.com/",
    icon: Globe,
  },
  {
    label: "Product Hunt",
    href: "https://www.producthunt.com/@ahnaf_shahriar_muiz",
    icon: SiProducthunt,
  },
];

const capabilities = [
  {
    title: "Explore",
    accent: "#0B5CD5",
    description:
      "Browse by color family, harmony, mood, style, temperature, industry, use case, or mode from the main Explore view or focused topic pages. Search, filter, sort, and paginate the results.",
  },
  {
    title: "Understand",
    accent: "#8E4EC6",
    description:
      "Open a palette to see its colors, harmonies, tints and shades, contrast checks, and color-vision simulations.",
  },
  {
    title: "Test",
    accent: "#46A758",
    description:
      "Use the visualizer to try a palette in website, dashboard, e-commerce, or mobile app templates. See how its colors map to UI roles, change any role yourself, and switch between light and dark previews. Desktop, tablet, and mobile widths are available for all but the mobile app template.",
  },
  {
    title: "Keep",
    accent: "#F59E0B",
    description:
      "Save palettes, add them to favorites, and organize them into projects. You can also copy or download colors when you are ready to use them.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <section className="space-y-7">
        <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
          Independent product · Built in Bangladesh
        </p>

        <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start">
          <div className="space-y-4">
            <h1 className="max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              About Palettiq
            </h1>

            <p className="max-w-xl text-base leading-7 text-muted-foreground">
              Palettiq helps you discover color palettes and see how they work in
              real website, dashboard, e-commerce, and mobile interfaces. I&apos;m
              Ahnaf, and I designed and built it myself.
            </p>
          </div>

          <div className="flex items-center gap-4 sm:flex-col sm:items-end sm:gap-3">
            <div className="relative size-20 shrink-0 overflow-hidden rounded-full ring-1 ring-border sm:size-28">
              <Image
                src="/me.webp"
                alt="Ahnaf Shahriar Muiz"
                width={1254}
                height={1254}
                priority
                sizes="(max-width: 640px) 80px, 112px"
                className="size-full object-cover"
              />
            </div>

            <p className="text-xs leading-5 text-muted-foreground sm:text-right">
              Ahnaf Shahriar Muiz
              <br />
              Creator of Palettiq
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {socialLinks.map((link) => {
            const Icon = link.icon;

            return (
              <Button
                key={link.label}
                variant="outline"
                size="icon-sm"
                nativeButton={false}
                aria-label={link.label}
                title={link.label}
                render={
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
              >
                <Icon className="size-4" />
              </Button>
            );
          })}
        </div>
      </section>

      <div className="mt-12 space-y-14 border-t border-border pt-12 sm:mt-16 sm:space-y-16 sm:pt-14">
        <Section index="01" title="The story behind Palettiq">
          <p>
            I built Palettiq around a common problem: a palette can look great as
            a row of five swatches and still feel wrong in a real website,
            dashboard, store, or mobile app.
          </p>
          <p>
            Most palette websites stop at the swatches. With Palettiq, you can
            explore palettes based on what you are looking for—through the main
            Explore page or focused palette topic pages—and preview their colors
            in those kinds of interfaces before choosing one. The goal is not
            just to find colors you like, but to see how those colors actually
            work together in a real design.
          </p>
          <p>
            I&apos;m self-taught, and I&apos;ve spent six years working in web
            development, interface design, and mobile apps.
          </p>
        </Section>

        <Section index="02" title="What I'm building">
          <p>
            Palettiq is a palette discovery and interactive visualization
            platform. It is built around browsing published palettes, not
            generating them. It takes a palette beyond swatches and maps its
            colors to interface roles so you can judge hierarchy, contrast, and
            balance in context.
          </p>
          <p>
            It is for designers, developers, and anyone working on a website,
            app, or interface who wants to see color choices in context. You can
            start from the main Explore page or a focused palette topic page
            built around a specific color characteristic or design context.
          </p>

          <ul className="grid gap-x-8 gap-y-7 pt-2 sm:grid-cols-2">
            {capabilities.map((item) => (
              <li key={item.title} className="border-t border-border pt-4">
                <div className="flex items-center gap-2">
                  <span
                    aria-hidden
                    className="size-2 rounded-full"
                    style={{ backgroundColor: item.accent }}
                  />
                  <h3 className="text-sm font-medium text-foreground">
                    {item.title}
                  </h3>
                </div>

                <p className="mt-2 text-sm leading-7 text-muted-foreground">
                  {item.description}
                </p>
              </li>
            ))}
          </ul>

          <p>
            Browsing, palette details, the visualizer, and downloads work
            without an account. You only need an account to save palettes, keep
            favorites, or organize them into projects. Visualizer changes are
            temporary and do not change the original palette.
          </p>
          <p>
            <Link
              href="/help-center"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              The Help Center
            </Link>{" "}
            explains the current tools in more detail.
          </p>
        </Section>

        <Section index="03" title="The vision">
          <p>
            Palettiq already helps with two parts of the job: finding a palette
            and seeing it in realistic interface templates. The next step is
            making that evaluation useful from the first look to the final
            choice.
          </p>
          <p>
            That means helping people judge a palette the way it will actually be
            used: which color leads, what becomes background or text, how contrast
            holds up, and whether the same combination still works in a
            dashboard, store, or mobile screen. The current tools are available
            now; the evaluation experience will keep improving.
          </p>
          <p>
            Palettiq is not meant to replace a design system or generate a
            palette for you. It is a place to test the palette you already like
            against the interfaces you actually design.
          </p>
          <p>
            The work will continue one piece at a time. If you want to see where
            it stands today, start with the{" "}
            <Link
              href="/"
              className="font-medium text-foreground underline underline-offset-4 hover:text-primary"
            >
              palette library
            </Link>
            .
          </p>
        </Section>
      </div>
    </div>
  );
}

interface SectionProps {
  index: string;
  title: string;
  children: React.ReactNode;
}

function Section({ index, title, children }: SectionProps) {
  return (
    <section className="grid gap-4 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-8">
      <p className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase sm:pt-1.5">
        {index}
      </p>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold tracking-tight sm:text-2xl">
          {title}
        </h2>

        <div className="space-y-4 text-sm leading-7 text-muted-foreground">
          {children}
        </div>
      </div>
    </section>
  );
}
