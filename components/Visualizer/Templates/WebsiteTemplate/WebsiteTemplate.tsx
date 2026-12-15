import { ArrowUpRight, Menu } from "lucide-react";

const accentInk =
  "color-mix(in oklch, var(--viz-primary) 35%, var(--viz-text))";

const NAV_LINKS = ["Work", "Approach", "Studio", "Journal"];

const CAPABILITIES = [
  "Brand color",
  "Product interfaces",
  "Editorial direction",
  "Environmental color",
];

const WORK = [
  {
    name: "Aster House",
    year: "2026",
    tags: "Identity, Art direction",
    description:
      "A coastal hotel with a sun-bleached palette and a typographic voice that moves from signage to booking.",
    kind: "aster" as const,
  },
  {
    name: "Field Notes",
    year: "2025",
    tags: "Editorial, Digital",
    description:
      "A quarterly publication rebuilt around two colors, one strong rule, and a lot of room to read.",
    kind: "field" as const,
  },
];

const APPROACH = [
  {
    title: "Start with the room",
    body: "We look at where the work will live — the screen, the street, the shelf — before choosing a single color.",
  },
  {
    title: "Build around use",
    body: "A palette has to survive buttons, captions, alerts, and long afternoons. We design it in those conditions.",
  },
  {
    title: "Leave room for surprise",
    body: "The last color is rarely the loudest one. We leave space for the accent to do something memorable.",
  },
];

function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        className="flex size-5 items-center justify-center"
        style={{ backgroundColor: "var(--viz-primary)" }}
      >
        <span
          className="size-2 rounded-full"
          style={{ backgroundColor: "var(--viz-on-primary)" }}
        />
      </span>
      <span className="text-[15px] font-semibold tracking-[-0.03em]">
        Lumen
      </span>
    </span>
  );
}

function WebsiteNavbar() {
  return (
    <header
      className="flex items-center justify-between gap-4 border-b px-5 py-4 @lg:px-10"
      style={{
        borderColor: "var(--viz-border)",
        backgroundColor: "var(--viz-background)",
      }}
    >
      <div className="flex min-w-0 items-center gap-3">
        <Wordmark />
        <span
          className="hidden text-[11px] @sm:inline"
          style={{ color: "var(--viz-muted)" }}
        >
          Color practice
        </span>
      </div>

      <nav
        className="hidden items-center gap-7 text-xs @md:flex"
        style={{ color: "var(--viz-muted)" }}
      >
        {NAV_LINKS.map((link) => (
          <span key={link}>{link}</span>
        ))}
      </nav>

      <div className="flex items-center gap-4">
        <span
          className="hidden items-center gap-1.5 border-b pb-0.5 text-xs font-semibold @sm:inline-flex"
          style={{ borderColor: accentInk }}
        >
          Start a project
          <ArrowUpRight className="size-3.5" />
        </span>
        <Menu className="size-4 @md:hidden" />
      </div>
    </header>
  );
}

function PaletteStudy() {
  return (
    <div
      className="relative aspect-4/5 min-h-85 overflow-hidden"
      style={{ backgroundColor: "var(--viz-primary)" }}
    >
      <div
        className="absolute -right-14 top-12 size-64 rounded-full"
        style={{ backgroundColor: "var(--viz-secondary)" }}
      />
      <div
        className="absolute left-7 top-0 h-40 w-8"
        style={{ backgroundColor: "var(--viz-accent)" }}
      />
      <div
        className="absolute left-7 top-52 h-px w-28"
        style={{ backgroundColor: "var(--viz-on-primary)", opacity: 0.5 }}
      />
      <p
        className="absolute left-7 top-56 max-w-24 text-[10px] leading-4"
        style={{ color: "var(--viz-on-primary)" }}
      >
        A palette study for rooms with low light.
      </p>

      <div
        className="absolute inset-x-5 bottom-5"
        style={{ backgroundColor: "var(--viz-surface)" }}
      >
        <div className="flex items-center justify-between px-4 py-3">
          <div>
            <p
              className="text-[11px] font-semibold"
              style={{ color: "var(--viz-text)" }}
            >
              Aster House
            </p>
            <p
              className="mt-0.5 text-[9px]"
              style={{ color: "var(--viz-muted)" }}
            >
              Palette 04
            </p>
          </div>
          <span
            className="text-[10px] font-medium"
            style={{ color: accentInk }}
          >
            2026
          </span>
        </div>
        <div className="grid h-14 grid-cols-5">
          <span style={{ backgroundColor: "var(--viz-primary)" }} />
          <span style={{ backgroundColor: "var(--viz-secondary)" }} />
          <span style={{ backgroundColor: "var(--viz-accent)" }} />
          <span style={{ backgroundColor: "var(--viz-text)" }} />
          <span style={{ backgroundColor: "var(--viz-muted)" }} />
        </div>
      </div>
    </div>
  );
}

function WebsiteHero() {
  return (
    <section className="px-5 pb-16 pt-12 @lg:px-10 @lg:pb-24 @lg:pt-20">
      <div className="mx-auto grid max-w-6xl gap-10 @lg:grid-cols-[1.15fr_0.85fr] @lg:items-end">
        <div className="min-w-0">
          <h1 className="max-w-[11ch] text-[2.7rem] font-semibold leading-[0.94] tracking-[-0.055em] text-balance @md:text-6xl @lg:text-[4.8rem]">
            Color with a point of view.
          </h1>

          <p
            className="mt-6 max-w-md text-sm leading-7"
            style={{ color: "var(--viz-muted)" }}
          >
            Lumen is an independent color practice working with brands,
            products, and publications that want to look like themselves.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <span
              className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold"
              style={{
                backgroundColor: "var(--viz-primary)",
                color: "var(--viz-on-primary)",
              }}
            >
              See selected work
              <ArrowUpRight className="size-3.5" />
            </span>
            <span
              className="border-b pb-0.5 text-xs font-semibold"
              style={{ borderColor: "var(--viz-text)" }}
            >
              Our approach
            </span>
          </div>

          <div
            className="mt-12 flex flex-wrap gap-x-10 gap-y-3 border-t pt-4 text-[11px]"
            style={{ borderColor: "var(--viz-border)" }}
          >
            <div>
              <p style={{ color: "var(--viz-muted)" }}>Practice</p>
              <p className="mt-0.5 font-medium">Independent, since 2019</p>
            </div>
            <div>
              <p style={{ color: "var(--viz-muted)" }}>Working</p>
              <p className="mt-0.5 font-medium">Worldwide</p>
            </div>
          </div>
        </div>

        <PaletteStudy />
      </div>
    </section>
  );
}

function CapabilityStrip() {
  return (
    <section
      className="border-y px-5 py-4 @lg:px-10"
      style={{
        borderColor: "var(--viz-border)",
        backgroundColor: "var(--viz-surface)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-2">
        {CAPABILITIES.map((item) => (
          <span
            key={item}
            className="text-[11px] font-medium"
            style={{ color: "var(--viz-muted)" }}
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}

function WorkArt({ kind }: { kind: (typeof WORK)[number]["kind"] }) {
  if (kind === "aster") {
    return (
      <div
        className="relative aspect-16/10 overflow-hidden"
        style={{ backgroundColor: "var(--viz-secondary)" }}
      >
        <div
          className="absolute -bottom-20 -right-12 size-64 rounded-full"
          style={{ backgroundColor: "var(--viz-accent)" }}
        />
        <div
          className="absolute left-8 top-7 h-32 w-1.5"
          style={{ backgroundColor: "var(--viz-on-secondary)" }}
        />
        <p
          className="absolute left-12 top-7 text-[11px] font-medium"
          style={{ color: "var(--viz-on-secondary)" }}
        >
          Aster House
        </p>
        <p
          className="absolute bottom-6 left-8 text-[2.6rem] font-semibold leading-none tracking-[-0.06em]"
          style={{ color: "var(--viz-on-secondary)" }}
        >
          A/H
        </p>
        <div
          className="absolute right-8 top-7 h-16 w-16"
          style={{ backgroundColor: "var(--viz-background)" }}
        />
      </div>
    );
  }

  return (
    <div
      className="relative aspect-16/10 overflow-hidden"
      style={{ backgroundColor: "var(--viz-text)" }}
    >
      <div
        className="absolute inset-x-6 top-7 h-px"
        style={{ backgroundColor: "var(--viz-background)", opacity: 0.35 }}
      />
      <p
        className="absolute left-6 top-10 text-[2.4rem] font-semibold leading-[0.9] tracking-[-0.06em]"
        style={{ color: "var(--viz-background)" }}
      >
        Field
        <br />
        Notes
      </p>
      <div
        className="absolute bottom-6 right-6 grid h-28 w-36 grid-cols-3 gap-1"
        style={{ backgroundColor: "var(--viz-background)", padding: "6px" }}
      >
        <span style={{ backgroundColor: "var(--viz-primary)" }} />
        <span style={{ backgroundColor: "var(--viz-secondary)" }} />
        <span style={{ backgroundColor: "var(--viz-accent)" }} />
        <span style={{ backgroundColor: "var(--viz-muted)" }} />
        <span style={{ backgroundColor: "var(--viz-primary)" }} />
        <span style={{ backgroundColor: "var(--viz-secondary)" }} />
        <span style={{ backgroundColor: "var(--viz-accent)" }} />
        <span style={{ backgroundColor: "var(--viz-muted)" }} />
        <span style={{ backgroundColor: "var(--viz-primary)" }} />
      </div>
    </div>
  );
}

function WebsiteWork() {
  return (
    <section
      className="border-b px-5 py-16 @lg:px-10 @lg:py-24"
      style={{
        borderColor: "var(--viz-border)",
        backgroundColor: "var(--viz-surface)",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-2xl font-semibold tracking-[-0.04em] @lg:text-3xl">
            Selected work
          </h2>
          <span
            className="inline-flex items-center gap-1.5 text-[11px] font-medium"
            style={{ color: "var(--viz-muted)" }}
          >
            View archive
            <ArrowUpRight className="size-3.5" />
          </span>
        </div>

        <div className="mt-10 grid gap-x-6 gap-y-12 @lg:grid-cols-12">
          {WORK.map((item, index) => (
            <article
              key={item.name}
              className={index === 0 ? "@lg:col-span-7" : "@lg:col-span-5"}
            >
              <WorkArt kind={item.kind} />
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="text-base font-semibold tracking-[-0.02em]">
                  {item.name}
                </h3>
                <span
                  className="text-[11px]"
                  style={{ color: "var(--viz-muted)" }}
                >
                  {item.year}
                </span>
              </div>
              <p
                className="mt-1 text-[11px] font-medium"
                style={{ color: accentInk }}
              >
                {item.tags}
              </p>
              <p
                className="mt-3 max-w-md text-xs leading-6"
                style={{ color: "var(--viz-muted)" }}
              >
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function WebsiteApproach() {
  return (
    <section className="px-5 py-16 @lg:px-10 @lg:py-24">
      <div className="mx-auto grid max-w-6xl gap-10 @lg:grid-cols-12">
        <div className="@lg:col-span-4">
          <h2 className="max-w-[10ch] text-3xl font-semibold leading-[1.02] tracking-tighter @lg:text-4xl">
            We work from the inside out.
          </h2>
          <p
            className="mt-4 max-w-xs text-xs leading-6"
            style={{ color: "var(--viz-muted)" }}
          >
            Not every project needs a new palette. Some need the one they have
            to finally make sense.
          </p>
        </div>

        <div className="@lg:col-span-8">
          {APPROACH.map((item) => (
            <div
              key={item.title}
              className="grid gap-2 border-t py-5 @sm:grid-cols-[0.8fr_1.2fr] @sm:gap-8"
              style={{ borderColor: "var(--viz-border)" }}
            >
              <h3 className="text-sm font-semibold tracking-[-0.01em]">
                {item.title}
              </h3>
              <p
                className="max-w-md text-xs leading-6"
                style={{ color: "var(--viz-muted)" }}
              >
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function WebsiteQuote() {
  return (
    <section
      className="px-5 py-16 @lg:px-10 @lg:py-20"
      style={{ backgroundColor: "var(--viz-primary)" }}
    >
      <div className="mx-auto max-w-5xl">
        <p
          className="max-w-4xl text-2xl font-medium leading-[1.12] tracking-[-0.04em] @lg:text-4xl"
          style={{ color: "var(--viz-on-primary)" }}
        >
          “They gave us a color language we could actually use every day — not
          just a mood board we admired once.”
        </p>
        <div
          className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-1 border-t pt-4 text-[11px]"
          style={{
            borderColor: "var(--viz-on-primary)",
            color: "var(--viz-on-primary)",
          }}
        >
          <span className="font-semibold">Mara Ilic</span>
          <span style={{ opacity: 0.7 }}>Founder, Aster House</span>
        </div>
      </div>
    </section>
  );
}

function WebsiteContact() {
  return (
    <section className="px-5 py-16 @lg:px-10 @lg:py-24">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 @lg:flex-row @lg:items-end @lg:justify-between">
        <h2 className="max-w-[13ch] text-4xl font-semibold leading-[0.98] tracking-[-0.055em] @lg:text-5xl">
          Have a color problem worth solving?
        </h2>
        <div className="shrink-0">
          <p className="text-[11px]" style={{ color: "var(--viz-muted)" }}>
            Start a conversation
          </p>
          <span
            className="mt-1 inline-flex items-center gap-2 border-b pb-1 text-sm font-semibold"
            style={{ borderColor: accentInk }}
          >
            studio@lumen.color
            <ArrowUpRight className="size-4" />
          </span>
        </div>
      </div>
    </section>
  );
}

function WebsiteFooter() {
  return (
    <footer
      className="border-t px-5 pb-8 pt-12 @lg:px-10"
      style={{
        borderColor: "var(--viz-border)",
        backgroundColor: "var(--viz-surface)",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div className="max-w-xs">
            <Wordmark />
            <p
              className="mt-4 text-xs leading-6"
              style={{ color: "var(--viz-muted)" }}
            >
              Color direction for brands, products, and the spaces between them.
            </p>
          </div>

          <div className="flex gap-12 text-[11px]">
            <div className="space-y-2">
              <p className="font-semibold">Explore</p>
              {NAV_LINKS.map((link) => (
                <p key={link} style={{ color: "var(--viz-muted)" }}>
                  {link}
                </p>
              ))}
            </div>
            <div className="space-y-2">
              <p className="font-semibold">Elsewhere</p>
              {["Instagram", "Are.na", "LinkedIn"].map((link) => (
                <p key={link} style={{ color: "var(--viz-muted)" }}>
                  {link}
                </p>
              ))}
            </div>
          </div>
        </div>

        <p
          className="mt-14 text-[5rem] font-semibold leading-[0.75] tracking-[-0.075em] @lg:text-[13rem]"
          style={{ color: accentInk }}
        >
          Lumen
        </p>

        <div
          className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-[10px]"
          style={{
            borderColor: "var(--viz-border)",
            color: "var(--viz-muted)",
          }}
        >
          <span>© 2026 Lumen Color Practice</span>
          <span>Independent by design</span>
        </div>
      </div>
    </footer>
  );
}

export function WebsiteTemplate() {
  return (
    <div className="flex flex-1 flex-col">
      <WebsiteNavbar />
      <WebsiteHero />
      <CapabilityStrip />
      <WebsiteWork />
      <WebsiteApproach />
      <WebsiteQuote />
      <WebsiteContact />
      <WebsiteFooter />
    </div>
  );
}
