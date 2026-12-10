import type { Metadata } from "next";
import Image from "next/image";
import { Globe, LayoutTemplate, Smartphone, Boxes } from "lucide-react";
import { SiGithub, SiProducthunt, SiX } from "@icons-pack/react-simple-icons";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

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

export const metadata: Metadata = {
  title: "About Ahnaf Shahriar Muiz",
  description:
    "Meet Ahnaf Shahriar Muiz, an independent self-taught software developer from Bangladesh with six years of experience in web development, UI design, and mobile app development, and the creator of Palettiq.",
  alternates: {
    canonical: "https://www.palettiq.net/about",
  },
};

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/ahanafshahariarmuiz",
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

const focusAreas = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Building and maintaining web applications, from interface to the parts that make them work.",
  },
  {
    icon: LayoutTemplate,
    title: "User Interface Design",
    description:
      "Designing clear, usable interfaces with attention to layout, typography, and detail.",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description:
      "Developing mobile applications with a focus on practical, consistent experiences.",
  },
  {
    icon: Boxes,
    title: "Software & Product Development",
    description:
      "Turning ideas into software products and improving them through real use.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-12 px-4 py-8 sm:px-6 sm:py-10">
      <section className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-8">
        <div className="relative size-28 shrink-0 overflow-hidden rounded-full ring-1 ring-border sm:size-36">
          <Image
            src="/me.webp"
            alt="Ahnaf Shahriar Muiz"
            width={1254}
            height={1254}
            priority
            sizes="(max-width: 640px) 112px, 144px"
            className="size-full object-cover"
          />
        </div>

        <div className="min-w-0 space-y-3">
          <p className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Independent Software Developer
          </p>

          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Ahnaf Shahriar Muiz
          </h1>

          <p className="text-sm leading-relaxed text-muted-foreground">
            I&apos;m an independent software developer based in Bangladesh. Over
            the past six years I&apos;ve worked across web development, web UI
            design, and mobile app development, and I&apos;m the creator of
            Palettiq.
          </p>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            {socialLinks.map((link) => {
              const Icon = link.icon;

              return (
                <Button
                  key={link.label}
                  variant="outline"
                  size="icon"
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
        </div>
      </section>

      <Separator />

      <Section title="My background">
        <p>
          I&apos;m a self-taught software developer. My interest in software
          development grew from an admiration for the software engineering
          industry and the way modern technology turns ideas into useful
          products.
        </p>
        <p>
          I&apos;ve learned by building, experimenting, and revisiting what
          I&apos;ve made. That process of continuous improvement, both in
          development and in design, is what keeps me engaged with the craft.
        </p>
      </Section>

      <Section title="What I do">
        <ul className="grid gap-4 sm:grid-cols-2">
          {focusAreas.map((area) => {
            const Icon = area.icon;

            return (
              <li key={area.title} className="flex items-start gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-muted">
                  <Icon className="size-4 text-muted-foreground" />
                </span>

                <div className="space-y-1">
                  <p className="text-sm font-medium text-foreground">
                    {area.title}
                  </p>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {area.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </Section>

      <Section title="Building Palettiq">
        <p>
          Palettiq is an independent product that I&apos;m building and
          developing myself. I work on it on my own, from the interface and
          experience to the functionality behind it.
        </p>
        <p>Its primary focus is:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            <span className="font-medium text-foreground">
              Palette exploration
            </span>{" "}
            — helping people discover, browse, and explore color palettes.
          </li>
          <li>
            <span className="font-medium text-foreground">
              Palette visualization
            </span>{" "}
            — helping people visualize and test palettes in realistic website UI
            contexts.
          </li>
        </ul>
        <p>
          It also includes supporting features such as saved palettes,
          favorites, projects, and the account features needed to use them.
        </p>
      </Section>

      <Section title="A note on building">
        <p>
          I care about software engineering as a discipline and about building
          things that are genuinely useful. Palettiq is my way of turning
          interest into practice: a product I keep developing, refining, and
          learning from through real-world use.
        </p>
      </Section>
    </div>
  );
}

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

function Section({ title, children }: SectionProps) {
  return (
    <section className="space-y-3">
      <h2 className="text-base font-semibold tracking-tight">{title}</h2>

      <div className="space-y-3 text-sm leading-7 text-muted-foreground">
        {children}
      </div>
    </section>
  );
}
