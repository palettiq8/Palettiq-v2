import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Menu,
  RotateCcw,
  Search,
  ShoppingBag,
  Truck,
} from "lucide-react";

const accentInk =
  "color-mix(in oklch, var(--viz-primary) 35%, var(--viz-text))";
const accentGraphic =
  "color-mix(in oklch, var(--viz-primary) 60%, var(--viz-text))";

const NAV_LINKS = ["New in", "Furniture", "Lighting", "Objects", "Journal"];

const PRODUCTS = [
  {
    name: "Arc table lamp",
    category: "Lighting",
    price: "$184",
    note: "New",
    kind: "lamp" as const,
  },
  {
    name: "Aura lounge chair",
    category: "Furniture",
    price: "$640",
    note: "Made to order",
    kind: "chair" as const,
  },
  {
    name: "Terra vessel",
    category: "Objects",
    price: "$86",
    note: "",
    kind: "vase" as const,
  },
  {
    name: "Orbit bowl",
    category: "Objects",
    price: "$58",
    note: "Last pieces",
    kind: "bowl" as const,
  },
  {
    name: "Fold throw",
    category: "Textiles",
    price: "$124",
    note: "",
    kind: "throw" as const,
  },
];

const BENEFITS = [
  {
    icon: Leaf,
    title: "Small-batch production",
    body: "Made with independent makers in Portugal and Denmark.",
  },
  {
    icon: Truck,
    title: "Delivery in 2–4 days",
    body: "Complimentary on all orders over $150.",
  },
  {
    icon: RotateCcw,
    title: "30-day returns",
    body: "Live with it first. Send it back if the room disagrees.",
  },
];

function AureliaMark() {
  return (
    <span className="inline-flex items-baseline gap-2">
      <span className="text-[17px] font-semibold tracking-[0.18em]">
        AURELIA
      </span>
      <span
        className="text-[9px] font-medium"
        style={{ color: "var(--viz-muted)" }}
      >
        Objects
      </span>
    </span>
  );
}

function EcommerceNavbar() {
  return (
    <>
      <div
        className="flex items-center justify-center gap-2 px-4 py-1.5 text-[10px] font-medium"
        style={{
          backgroundColor: "var(--viz-primary)",
          color: "var(--viz-on-primary)",
        }}
      >
        <Truck className="size-3" />
        Complimentary delivery on orders over $150
      </div>

      <header
        className="flex items-center justify-between gap-4 border-b px-5 py-4 @lg:px-10"
        style={{
          backgroundColor: "var(--viz-background)",
          borderColor: "var(--viz-border)",
        }}
      >
        <div className="flex items-center gap-3">
          <Menu className="size-4 @md:hidden" />
          <AureliaMark />
        </div>

        <nav
          className="hidden items-center gap-7 text-[11px] @md:flex"
          style={{ color: "var(--viz-muted)" }}
        >
          {NAV_LINKS.map((link) => (
            <span key={link}>{link}</span>
          ))}
        </nav>

        <div
          className="flex items-center gap-4"
          style={{ color: "var(--viz-text)" }}
        >
          <Search className="size-4" />
          <span className="relative">
            <ShoppingBag className="size-4" />
            <span
              className="absolute -right-1.5 -top-1.5 flex size-3.5 items-center justify-center rounded-full text-[8px] font-semibold"
              style={{
                backgroundColor: "var(--viz-accent)",
                color: "var(--viz-on-accent)",
              }}
            >
              2
            </span>
          </span>
        </div>
      </header>
    </>
  );
}

function HeroStillLife() {
  return (
    <div
      className="relative min-h-95 overflow-hidden @lg:min-h-130"
      style={{
        backgroundColor:
          "color-mix(in oklch, var(--viz-secondary) 13%, var(--viz-surface))",
      }}
    >
      <div
        className="absolute left-[12%] top-[13%] size-44 rounded-full @lg:size-60"
        style={{
          backgroundColor:
            "color-mix(in oklch, var(--viz-accent) 22%, transparent)",
        }}
      />

      <svg
        viewBox="0 0 520 560"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMax meet"
        aria-hidden="true"
      >
        <ellipse
          cx="280"
          cy="474"
          rx="210"
          ry="24"
          fill="var(--viz-muted)"
          opacity="0.18"
        />
        <rect
          x="70"
          y="388"
          width="380"
          height="18"
          fill="var(--viz-secondary)"
        />
        <rect
          x="92"
          y="406"
          width="18"
          height="74"
          fill="var(--viz-text)"
          opacity="0.7"
        />
        <rect
          x="410"
          y="406"
          width="18"
          height="74"
          fill="var(--viz-text)"
          opacity="0.7"
        />

        <path
          d="M188 388 C178 318 202 270 236 250 L236 176 L292 176 L292 250 C326 270 350 318 340 388 Z"
          fill="var(--viz-primary)"
        />
        <rect x="232" y="252" width="64" height="10" fill="var(--viz-accent)" />
        <path
          d="M230 250 C236 214 250 194 264 182 C278 194 292 214 298 250 Z"
          fill="var(--viz-surface)"
          stroke="var(--viz-border)"
          strokeWidth="1"
        />

        <rect x="332" y="326" width="86" height="62" fill="var(--viz-text)" />
        <path
          d="M346 326 L374 258 L410 258 L430 326 Z"
          fill="var(--viz-accent)"
        />
        <rect x="382" y="250" width="8" height="8" fill="var(--viz-text)" />
        <rect
          x="322"
          y="270"
          width="122"
          height="4"
          fill="var(--viz-secondary)"
        />
        <path
          d="M366 258 L366 270 M394 258 L394 270"
          stroke="var(--viz-text)"
          strokeWidth="1"
        />

        <path
          d="M106 352 C106 396 128 418 160 418 C192 418 214 396 214 352 Z"
          fill="var(--viz-secondary)"
        />
        <ellipse cx="160" cy="352" rx="54" ry="12" fill="var(--viz-accent)" />
        <ellipse
          cx="160"
          cy="352"
          rx="42"
          ry="8"
          fill="var(--viz-primary)"
          opacity="0.75"
        />
      </svg>

      <div
        className="absolute left-5 top-5 text-[10px]"
        style={{ color: "var(--viz-muted)" }}
      >
        The autumn edit
      </div>
      <div
        className="absolute bottom-5 left-5 border-b pb-1 text-[10px] font-medium"
        style={{ borderColor: "var(--viz-text)" }}
      >
        Collection 04
      </div>
    </div>
  );
}

function EcommerceHero() {
  return (
    <section
      className="grid @lg:grid-cols-[0.9fr_1.1fr]"
      style={{ backgroundColor: "var(--viz-background)" }}
    >
      <div className="flex flex-col justify-center px-5 py-12 @lg:px-10 @lg:py-20">
        <p className="text-[11px] font-medium" style={{ color: accentInk }}>
          Autumn 2026
        </p>

        <h1 className="mt-4 max-w-[10ch] text-[2.8rem] font-semibold leading-[0.94] tracking-[-0.055em] @md:text-5xl @lg:text-[3.2rem] @3xl:text-[4.5rem]">
          Objects for slower rooms.
        </h1>

        <p
          className="mt-6 max-w-sm text-sm leading-7"
          style={{ color: "var(--viz-muted)" }}
        >
          Furniture, lighting, and small objects made in considered quantities,
          for rooms that are lived in rather than staged.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <span
            className="inline-flex items-center gap-2 px-5 py-3 text-xs font-semibold"
            style={{
              backgroundColor: "var(--viz-primary)",
              color: "var(--viz-on-primary)",
            }}
          >
            Shop the collection
            <ArrowRight className="size-3.5" />
          </span>
          <span
            className="border-b pb-0.5 text-xs font-semibold"
            style={{ borderColor: "var(--viz-text)" }}
          >
            View the lookbook
          </span>
        </div>

        <p
          className="mt-10 max-w-xs text-[11px] leading-5"
          style={{ color: "var(--viz-muted)" }}
        >
          Every piece is made with independent makers. No seasonal rush, no
          warehouse full of extras.
        </p>
      </div>

      <HeroStillLife />
    </section>
  );
}

function CategoryRail() {
  const categories = ["Furniture", "Lighting", "Objects", "Textiles"];
  return (
    <section
      className="border-y px-5 py-3 @lg:px-10"
      style={{
        borderColor: "var(--viz-border)",
        backgroundColor: "var(--viz-surface)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-2 text-[11px]">
        {categories.map((category) => (
          <span
            key={category}
            className="font-medium"
            style={{ color: "var(--viz-text)" }}
          >
            {category}
          </span>
        ))}
        <span
          className="ml-auto inline-flex items-center gap-1.5"
          style={{ color: "var(--viz-muted)" }}
        >
          Browse all objects
          <ArrowUpRight className="size-3" />
        </span>
      </div>
    </section>
  );
}

function ProductArt({
  kind,
  wide = false,
  featured = false,
}: {
  kind: (typeof PRODUCTS)[number]["kind"];
  wide?: boolean;
  featured?: boolean;
}) {
  return (
    <div
      className={`relative overflow-hidden border ${
        wide ? "aspect-16/10" : "aspect-4/3"
      }`}
      style={{
        borderColor: "var(--viz-border)",
        backgroundColor: "var(--viz-surface)",
      }}
    >
      <div
        className="absolute bottom-0 left-0 right-0 h-[54%]"
        style={{
          backgroundColor:
            "color-mix(in oklch, var(--viz-secondary) 10%, var(--viz-surface))",
        }}
      />

      <svg
        viewBox="0 0 400 300"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="xMidYMid meet"
        aria-hidden="true"
      >
        <ellipse
          cx="200"
          cy="244"
          rx="96"
          ry="10"
          fill="var(--viz-muted)"
          opacity="0.22"
        />

        {kind === "lamp" && (
          <>
            <path
              d="M154 128 L246 128 L266 206 L134 206 Z"
              fill="var(--viz-accent)"
            />
            <rect
              x="194"
              y="206"
              width="12"
              height="38"
              fill="var(--viz-text)"
            />
            <ellipse cx="200" cy="246" rx="46" ry="7" fill="var(--viz-text)" />
            <ellipse
              cx="200"
              cy="206"
              rx="58"
              ry="6"
              fill="var(--viz-on-accent)"
              opacity="0.35"
            />
            <path
              d="M182 128 C188 84 212 84 218 128"
              stroke="var(--viz-primary)"
              strokeWidth="5"
              fill="none"
            />
          </>
        )}

        {kind === "chair" && (
          <>
            <path
              d="M128 128 C128 92 154 76 200 76 C246 76 272 92 272 128 L262 184 L138 184 Z"
              fill="var(--viz-primary)"
            />
            <rect
              x="138"
              y="184"
              width="124"
              height="28"
              fill="var(--viz-secondary)"
            />
            <rect
              x="146"
              y="212"
              width="10"
              height="42"
              fill="var(--viz-text)"
            />
            <rect
              x="244"
              y="212"
              width="10"
              height="42"
              fill="var(--viz-text)"
            />
            <path
              d="M156 130 C176 112 224 112 244 130"
              stroke="var(--viz-on-primary)"
              strokeWidth="2"
              fill="none"
              opacity="0.55"
            />
          </>
        )}

        {kind === "vase" && (
          <>
            <path
              d="M164 232 C146 198 150 162 176 144 L176 112 L224 112 L224 144 C250 162 254 198 236 232 Z"
              fill="var(--viz-primary)"
            />
            <rect
              x="176"
              y="112"
              width="48"
              height="12"
              fill="var(--viz-accent)"
            />
            <path
              d="M166 186 C184 196 216 196 234 186"
              stroke="var(--viz-on-primary)"
              strokeWidth="2"
              fill="none"
              opacity="0.45"
            />
            <path
              d="M184 112 C188 84 212 84 216 112"
              stroke="var(--viz-secondary)"
              strokeWidth="6"
              fill="none"
            />
          </>
        )}

        {kind === "bowl" && (
          <>
            <path
              d="M126 170 C126 214 152 238 200 238 C248 238 274 214 274 170 Z"
              fill="var(--viz-secondary)"
            />
            <ellipse
              cx="200"
              cy="170"
              rx="74"
              ry="15"
              fill="var(--viz-accent)"
            />
            <ellipse
              cx="200"
              cy="170"
              rx="58"
              ry="10"
              fill="var(--viz-primary)"
            />
            <path
              d="M152 170 C152 190 172 202 200 202 C228 202 248 190 248 170 Z"
              fill="var(--viz-primary)"
              opacity="0.8"
            />
          </>
        )}

        {kind === "throw" && (
          <>
            <rect
              x="116"
              y="132"
              width="168"
              height="96"
              fill="var(--viz-primary)"
            />
            <rect
              x="116"
              y="132"
              width="168"
              height="16"
              fill="var(--viz-accent)"
            />
            <rect
              x="116"
              y="176"
              width="168"
              height="12"
              fill="var(--viz-secondary)"
            />
            <rect
              x="116"
              y="208"
              width="168"
              height="20"
              fill="var(--viz-text)"
              opacity="0.8"
            />
            <path
              d="M116 148 H284 M116 202 H284"
              stroke="var(--viz-on-primary)"
              strokeWidth="1"
              opacity="0.28"
            />
          </>
        )}
      </svg>

      {featured && (
        <span
          className="absolute left-4 top-4 text-[10px] font-medium"
          style={{ color: accentInk }}
        >
          Editor&apos;s pick
        </span>
      )}
    </div>
  );
}

function EcommerceProducts() {
  return (
    <section className="px-5 py-14 @lg:px-10 @lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.04em] @lg:text-3xl">
              The new edit
            </h2>
            <p className="mt-1.5 text-xs" style={{ color: "var(--viz-muted)" }}>
              Five pieces for the season ahead.
            </p>
          </div>
          <span
            className="text-[11px] font-medium"
            style={{ color: accentInk }}
          >
            Shop all
          </span>
        </div>

        <div className="mt-8 grid gap-x-4 gap-y-10 @md:grid-cols-2 @lg:grid-cols-12">
          {PRODUCTS.map((product, index) => (
            <article
              key={product.name}
              className={
                index === 0
                  ? "@md:col-span-2 @lg:col-span-7"
                  : index === 1
                    ? "@md:col-span-2 @lg:col-span-5"
                    : "@lg:col-span-4"
              }
            >
              <ProductArt
                kind={product.kind}
                wide={index < 2}
                featured={index === 0}
              />

              <div className="mt-3 flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-baseline gap-2">
                    <h3 className="truncate text-xs font-semibold tracking-[-0.01em]">
                      {product.name}
                    </h3>
                    {product.note && (
                      <span
                        className="shrink-0 text-[9px] font-medium"
                        style={{ color: accentInk }}
                      >
                        {product.note}
                      </span>
                    )}
                  </div>
                  <p
                    className="mt-0.5 text-[10px]"
                    style={{ color: "var(--viz-muted)" }}
                  >
                    {product.category}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <span className="text-xs font-semibold tabular-nums">
                    {product.price}
                  </span>
                  <span
                    className="flex size-6 items-center justify-center border text-xs font-medium"
                    style={{ borderColor: "var(--viz-border)" }}
                  >
                    +
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function EcommerceStory() {
  return (
    <section
      className="grid @lg:grid-cols-[1.1fr_0.9fr]"
      style={{ backgroundColor: "var(--viz-primary)" }}
    >
      <div className="flex flex-col justify-center px-5 py-14 @lg:px-10 @lg:py-20">
        <p
          className="text-[11px] font-medium"
          style={{ color: "var(--viz-on-primary)", opacity: 0.75 }}
        >
          The Aurelia standard
        </p>
        <h2
          className="mt-4 max-w-[14ch] text-3xl font-semibold leading-[0.98] tracking-[-0.045em] @lg:text-4xl"
          style={{ color: "var(--viz-on-primary)" }}
        >
          Made once, made properly.
        </h2>
        <p
          className="mt-5 max-w-sm text-sm leading-7"
          style={{ color: "var(--viz-on-primary)", opacity: 0.82 }}
        >
          We work with small workshops on short runs. Every material is chosen
          for how it ages, not how it photographs on day one.
        </p>
        <span
          className="mt-7 inline-flex w-fit items-center gap-2 border-b pb-1 text-xs font-semibold"
          style={{
            borderColor: "var(--viz-on-primary)",
            color: "var(--viz-on-primary)",
          }}
        >
          Meet our makers
          <ArrowUpRight className="size-3.5" />
        </span>
      </div>

      <div
        className="relative min-h-70 overflow-hidden"
        style={{ backgroundColor: "var(--viz-secondary)" }}
      >
        <svg
          viewBox="0 0 440 360"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <circle cx="300" cy="110" r="110" fill="var(--viz-accent)" />
          <rect
            x="72"
            y="230"
            width="296"
            height="16"
            fill="var(--viz-text)"
            opacity="0.55"
          />
          <path
            d="M122 230 C122 170 150 144 194 144 C238 144 266 170 266 230 Z"
            fill="var(--viz-on-secondary)"
            opacity="0.92"
          />
          <ellipse
            cx="194"
            cy="144"
            rx="58"
            ry="12"
            fill="var(--viz-primary)"
          />
          <path
            d="M286 230 C286 190 306 172 338 172 C370 172 390 190 390 230 Z"
            fill="var(--viz-text)"
            opacity="0.8"
          />
          <ellipse cx="338" cy="172" rx="40" ry="9" fill="var(--viz-accent)" />
          <rect
            x="72"
            y="246"
            width="296"
            height="90"
            fill="var(--viz-text)"
            opacity="0.12"
          />
        </svg>
      </div>
    </section>
  );
}

function EcommerceBenefits() {
  return (
    <section
      className="border-b px-5 py-10 @lg:px-10"
      style={{
        borderColor: "var(--viz-border)",
        backgroundColor: "var(--viz-surface)",
      }}
    >
      <div className="mx-auto grid max-w-6xl gap-6 @md:grid-cols-3">
        {BENEFITS.map(({ icon: Icon, title, body }) => (
          <div key={title} className="flex gap-3">
            <Icon
              className="mt-0.5 size-4 shrink-0"
              style={{ color: accentGraphic }}
            />
            <div>
              <p className="text-[11px] font-semibold">{title}</p>
              <p
                className="mt-1 text-[11px] leading-5"
                style={{ color: "var(--viz-muted)" }}
              >
                {body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function EcommerceNewsletter() {
  return (
    <section className="px-5 py-14 @lg:px-10 @lg:py-16">
      <div className="mx-auto grid max-w-6xl gap-8 @lg:grid-cols-[1fr_0.9fr] @lg:items-end">
        <div>
          <h2 className="max-w-[13ch] text-3xl font-semibold leading-[0.98] tracking-tighter @lg:text-4xl">
            Notes from the workshop.
          </h2>
          <p
            className="mt-3 max-w-sm text-xs leading-6"
            style={{ color: "var(--viz-muted)" }}
          >
            New pieces, material stories, and the occasional invitation to see a
            collection first.
          </p>
        </div>

        <div>
          <div
            className="flex items-center border-b"
            style={{ borderColor: "var(--viz-text)" }}
          >
            <span
              className="flex-1 py-3 text-xs"
              style={{ color: "var(--viz-muted)" }}
            >
              you@email.com
            </span>
            <span
              className="inline-flex items-center gap-2 py-3 text-xs font-semibold"
              style={{ color: accentInk }}
            >
              Subscribe
              <ArrowRight className="size-3.5" />
            </span>
          </div>
          <p className="mt-2 text-[10px]" style={{ color: "var(--viz-muted)" }}>
            One email a month. No noise.
          </p>
        </div>
      </div>
    </section>
  );
}

function EcommerceFooter() {
  return (
    <footer
      className="px-5 pb-8 pt-12 @lg:px-10"
      style={{
        backgroundColor: "var(--viz-text)",
        color: "var(--viz-background)",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 @md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <span className="text-base font-semibold tracking-[0.18em]">
              AURELIA
            </span>
            <p
              className="mt-4 max-w-xs text-[11px] leading-5"
              style={{ color: "var(--viz-background)", opacity: 0.65 }}
            >
              Considered objects for the modern home, made to be lived with for
              years.
            </p>
          </div>

          {[
            {
              title: "Shop",
              links: ["Furniture", "Lighting", "Objects", "Textiles"],
            },
            {
              title: "Help",
              links: ["Delivery", "Returns", "Care", "Contact"],
            },
            {
              title: "Studio",
              links: ["About", "Makers", "Journal", "Stockists"],
            },
          ].map((column) => (
            <div key={column.title}>
              <p className="text-[10px] font-semibold">{column.title}</p>
              <div className="mt-3 space-y-1.5">
                {column.links.map((link) => (
                  <p
                    key={link}
                    className="text-[11px]"
                    style={{ color: "var(--viz-background)", opacity: 0.65 }}
                  >
                    {link}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div
          className="mt-12 flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-[10px]"
          style={{
            borderColor:
              "color-mix(in oklch, var(--viz-background) 20%, transparent)",
            color: "var(--viz-background)",
            opacity: 0.7,
          }}
        >
          <span>© 2026 Aurelia Objects</span>
          <span>Porto · Copenhagen</span>
        </div>
      </div>
    </footer>
  );
}

export function EcommerceTemplate() {
  return (
    <div className="flex flex-1 flex-col">
      <EcommerceNavbar />
      <EcommerceHero />
      <CategoryRail />
      <EcommerceProducts />
      <EcommerceStory />
      <EcommerceBenefits />
      <EcommerceNewsletter />
      <EcommerceFooter />
    </div>
  );
}
