const CATEGORICAL_COLORS = [
  { name: "Blue", hex: "#1F5AA6" },
  { name: "Amber", hex: "#D97706" },
  { name: "Violet", hex: "#7E57C2" },
  { name: "Teal", hex: "#0F766E" },
  { name: "Rose", hex: "#C2415A" },
] as const;

const SEQUENTIAL_COLORS = [
  "#F0F7F6",
  "#D5EAE7",
  "#A9D4CE",
  "#76B8B1",
  "#3E8E8A",
  "#155E63",
] as const;

const DIVERGING_COLORS = {
  negativeDark: "#B2472F",
  negativeLight: "#D98263",
  neutral: "#BFD9D6",
  positiveLight: "#76AAA8",
  positiveDark: "#2F6F73",
} as const;

const READY_PALETTES = [
  {
    name: "Signal Set",
    colors: ["#1F5AA6", "#D97706", "#7E57C2", "#0F766E", "#C2415A"],
    type: "Categorical",
    use: "Product categories, channels, or teams with a small, stable number of groups",
  },
  {
    name: "Muted Set",
    colors: ["#3D5A80", "#EE6C4D", "#6B8F71", "#8E6C8A", "#C9A227"],
    type: "Categorical",
    use: "Reports with several categories where the colors should stay quiet",
  },
  {
    name: "Tidal Steps",
    colors: ["#F0F7F6", "#D5EAE7", "#A9D4CE", "#76B8B1", "#3E8E8A", "#155E63"],
    type: "Sequential",
    use: "Heatmaps, choropleths, or any ordered value from low to high",
  },
  {
    name: "Amber Steps",
    colors: ["#FFF7E6", "#FBE0B0", "#F2C46D", "#D99A2B", "#A86A12", "#6B3F08"],
    type: "Sequential",
    use: "Warm ordered scales for revenue bands, density, or intensity",
  },
  {
    name: "Target Split",
    colors: ["#B2472F", "#D98263", "#F2D3C2", "#F6F3EC", "#BFD9D6", "#76AAA8", "#2F6F73"],
    type: "Diverging",
    use: "Above/below target, variance from average, or two-direction change",
  },
] as const;

function luminance(hex: string) {
  const value = hex.replace("#", "");
  const [red, green, blue] = [0, 2, 4].map((index) => {
    const channel = parseInt(value.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : ((channel + 0.055) / 1.055) ** 2.4;
  });

  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(first: string, second: string) {
  const [lighter, darker] = [luminance(first), luminance(second)].sort(
    (a, b) => b - a,
  );

  return (lighter + 0.05) / (darker + 0.05);
}

function readableTextColor(background: string) {
  return contrastRatio(background, "#0B1F22") >= 4.5
    ? "#0B1F22"
    : "#FFFFFF";
}

export function CategoricalBarExample() {
  const data = [
    { label: "Direct", value: 42, color: CATEGORICAL_COLORS[0].hex },
    { label: "Marketplace", value: 24, color: CATEGORICAL_COLORS[1].hex },
    { label: "Retail", value: 16, color: CATEGORICAL_COLORS[2].hex },
    { label: "Partners", value: 11, color: CATEGORICAL_COLORS[3].hex },
    { label: "Other", value: 7, color: CATEGORICAL_COLORS[4].hex },
  ];

  return (
    <figure className="my-8 overflow-hidden rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold tracking-tight text-foreground">
            Sales by channel
          </p>
          <p className="text-[11px] text-muted-foreground">
            Illustrative data, share of revenue
          </p>
        </div>

        <div className="flex flex-wrap gap-x-3 gap-y-1 text-[10px] text-muted-foreground">
          {CATEGORICAL_COLORS.map((color) => (
            <span key={color.hex} className="inline-flex items-center gap-1.5">
              <span
                aria-hidden
                className="size-2 rounded-full"
                style={{ backgroundColor: color.hex }}
              />
              {color.name}
            </span>
          ))}
        </div>
      </div>

      <div
        role="img"
        aria-label="Horizontal bar chart of illustrative sales share: Direct 42 percent, Marketplace 24 percent, Retail 16 percent, Partners 11 percent, and Other 7 percent. Each channel has a distinct color and a direct label."
        className="mt-5 space-y-3"
      >
        {data.map((item) => (
          <div
            key={item.label}
            className="grid grid-cols-[4.75rem_minmax(0,1fr)_2rem] items-center gap-2"
          >
            <span className="text-[11px] text-muted-foreground">
              {item.label}
            </span>

            <span className="h-5 overflow-hidden rounded-full bg-muted">
              <span
                className="block h-full rounded-full"
                style={{
                  width: `${item.value}%`,
                  backgroundColor: item.color,
                }}
              />
            </span>

            <span className="text-right font-mono text-[10px] text-foreground">
              {item.value}%
            </span>
          </div>
        ))}
      </div>

      <figcaption className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Categorical color gives each channel a stable identity. Direct labels and
        values mean the reader does not have to decode the legend to compare the
        bars.
      </figcaption>
    </figure>
  );
}

export function SequentialHeatmapExample() {
  const columns = ["W1", "W2", "W3", "W4", "W5", "W6"];
  const rows = [
    { label: "New", values: [18, 27, 41, 56, 68, 82] },
    { label: "Return", values: [32, 38, 52, 64, 73, 88] },
    { label: "Core", values: [55, 61, 67, 76, 84, 94] },
    { label: "Power", values: [71, 77, 82, 86, 91, 97] },
  ];

  const colorForValue = (value: number) => {
    if (value < 35) return SEQUENTIAL_COLORS[0];
    if (value < 50) return SEQUENTIAL_COLORS[1];
    if (value < 65) return SEQUENTIAL_COLORS[2];
    if (value < 78) return SEQUENTIAL_COLORS[3];
    if (value < 90) return SEQUENTIAL_COLORS[4];
    return SEQUENTIAL_COLORS[5];
  };

  return (
    <figure className="my-8 overflow-hidden rounded-xl border bg-card p-4 sm:p-5">
      <p className="text-sm font-semibold tracking-tight text-foreground">
        Weekly sessions by cohort
      </p>
      <p className="text-[11px] text-muted-foreground">
        Illustrative values, indexed from low to high
      </p>

      <div
        role="img"
        aria-label="A four-row by six-column heatmap of illustrative weekly sessions. Values range from 18 to 97, with lighter cells for lower values and darker cells for higher values. The Core and Power cohorts are consistently higher than New and Return."
        className="mt-5"
      >
        <div className="grid grid-cols-[3.25rem_repeat(6,minmax(0,1fr))] gap-1">
          <span />
          {columns.map((column) => (
            <span
              key={column}
              className="text-center text-[9px] text-muted-foreground"
            >
              {column}
            </span>
          ))}

          {rows.map((row) => (
            <div key={row.label} className="contents">
              <span className="flex items-center text-[10px] text-muted-foreground">
                {row.label}
              </span>

              {row.values.map((value, index) => {
                const backgroundColor = colorForValue(value);
                const textColor = readableTextColor(backgroundColor);

                return (
                  <span
                    key={`${row.label}-${columns[index]}`}
                    className="flex aspect-square items-center justify-center rounded-[3px] font-mono text-[9px]"
                    style={{ backgroundColor, color: textColor }}
                  >
                    {value}
                  </span>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-3 flex items-center gap-2 text-[10px] text-muted-foreground">
          <span>Low</span>
          <span className="flex h-2.5 flex-1 overflow-hidden rounded-full">
            {SEQUENTIAL_COLORS.map((color) => (
              <span
                key={color}
                className="flex-1"
                style={{ backgroundColor: color }}
              />
            ))}
          </span>
          <span>High</span>
        </div>
      </div>

      <figcaption className="mt-4 text-xs leading-relaxed text-muted-foreground">
        Sequential color tracks magnitude. The light-to-dark progression gives
        the eye an order to follow before it reads any individual number.
      </figcaption>
    </figure>
  );
}

export function DivergingBarExample() {
  const data = [
    { label: "North", value: -8, color: DIVERGING_COLORS.negativeDark },
    { label: "East", value: -3, color: DIVERGING_COLORS.negativeLight },
    { label: "Central", value: 1, color: DIVERGING_COLORS.neutral },
    { label: "South", value: 4, color: DIVERGING_COLORS.positiveLight },
    { label: "West", value: 9, color: DIVERGING_COLORS.positiveDark },
  ];
  const max = 9;

  return (
    <figure className="my-8 overflow-hidden rounded-xl border bg-card p-4 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold tracking-tight text-foreground">
            Variance from target
          </p>
          <p className="text-[11px] text-muted-foreground">
            Illustrative data, percentage points
          </p>
        </div>

        <div className="flex gap-3 text-[10px] text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden
              className="size-2 rounded-full"
              style={{ backgroundColor: DIVERGING_COLORS.negativeDark }}
            />
            Below target
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              aria-hidden
              className="size-2 rounded-full"
              style={{ backgroundColor: DIVERGING_COLORS.positiveDark }}
            />
            Above target
          </span>
        </div>
      </div>

      <div
        role="img"
        aria-label="Diverging bar chart showing variance from target: North minus 8, East minus 3, Central plus 1, South plus 4, and West plus 9 percentage points. Bars extend left for negative values and right for positive values around a center line."
        className="mt-5 space-y-3"
      >
        {data.map((item) => {
          const width = `${(Math.abs(item.value) / max) * 48}%`;

          return (
            <div
              key={item.label}
              className="grid grid-cols-[4rem_minmax(0,1fr)_2.5rem] items-center gap-2"
            >
              <span className="text-[11px] text-muted-foreground">
                {item.label}
              </span>

              <span className="relative h-5 overflow-hidden rounded bg-muted">
                <span
                  aria-hidden
                  className="absolute inset-y-0 left-1/2 z-10 w-px bg-border"
                />
                <span
                  className="absolute inset-y-0 rounded"
                  style={{
                    width,
                    backgroundColor: item.color,
                    [item.value < 0 ? "right" : "left"]: "50%",
                  }}
                />
              </span>

              <span className="text-right font-mono text-[10px] text-foreground">
                {item.value > 0 ? `+${item.value}` : item.value}
              </span>
            </div>
          );
        })}
      </div>

      <figcaption className="mt-4 text-xs leading-relaxed text-muted-foreground">
        The midpoint is a real reference point. Two color directions show which
        side of the target a value falls on; the labels still carry the exact
        number.
      </figcaption>
    </figure>
  );
}

export function ChartScaleComparison() {
  return (
    <figure className="my-8 overflow-hidden rounded-xl border bg-card p-4 sm:p-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <p className="text-sm font-semibold tracking-tight text-foreground">
            Rainbow scale
          </p>
          <div
            role="img"
            aria-label="A rainbow gradient that changes through purple, blue, cyan, green, yellow, and red without a consistent light-to-dark progression."
            className="mt-3 h-9 rounded-lg ring-1 ring-border"
            style={{
              background:
                "linear-gradient(90deg, #7C3AED 0%, #2563EB 18%, #06B6D4 38%, #22C55E 60%, #EAB308 80%, #EF4444 100%)",
            }}
          />
          <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
            <span>Low</span>
            <span>High</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Hue changes do not give an ordered value a clear magnitude. A
            rainbow scale can make values harder to rank.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold tracking-tight text-foreground">
            Sequential scale
          </p>
          <div
            role="img"
            aria-label="A sequential gradient that moves consistently from pale aqua to deep teal."
            className="mt-3 h-9 rounded-lg ring-1 ring-border"
            style={{
              background:
                "linear-gradient(90deg, #F0F7F6 0%, #D5EAE7 20%, #A9D4CE 42%, #76B8B1 64%, #3E8E8A 82%, #155E63 100%)",
            }}
          />
          <div className="mt-2 flex justify-between text-[10px] text-muted-foreground">
            <span>Low</span>
            <span>High</span>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
            Lightness moves in one direction as the value increases. The
            ordering is visible before the reader checks the numbers.
          </p>
        </div>
      </div>

      <figcaption className="mt-4 text-xs leading-relaxed text-muted-foreground">
        For ordered data, use a scale whose lightness follows the value. A
        rainbow scale changes hue without promising that order.
      </figcaption>
    </figure>
  );
}

export function ChartPaletteTable() {
  return (
    <figure className="my-8 overflow-hidden rounded-xl border bg-card">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[44rem] border-collapse text-left text-sm">
          <caption className="sr-only">
            Five ready-to-use palettes for charts, with hex values, palette type,
            and recommended use cases.
          </caption>
          <thead className="bg-muted/60">
            <tr>
              <th className="border-b border-border px-3 py-2 font-semibold">
                Palette
              </th>
              <th className="border-b border-border px-3 py-2 font-semibold">
                HEX values
              </th>
              <th className="border-b border-border px-3 py-2 font-semibold">
                Type
              </th>
              <th className="border-b border-border px-3 py-2 font-semibold">
                Best use
              </th>
            </tr>
          </thead>
          <tbody>
            {READY_PALETTES.map((palette) => (
              <tr key={palette.name}>
                <td className="border-b border-border px-3 py-3 align-top">
                  <p className="text-xs font-medium text-foreground">
                    {palette.name}
                  </p>
                  <span
                    aria-hidden
                    className="mt-2 flex h-4 overflow-hidden rounded ring-1 ring-border"
                  >
                    {palette.colors.map((color) => (
                      <span
                        key={color}
                        className="flex-1"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </span>
                </td>
                <td className="border-b border-border px-3 py-3 align-top">
                  <code className="block max-w-56 break-words font-mono text-[10px] leading-5 text-muted-foreground">
                    {palette.colors.join(" ")}
                  </code>
                </td>
                <td className="border-b border-border px-3 py-3 align-top text-xs text-muted-foreground">
                  {palette.type}
                </td>
                <td className="border-b border-border px-3 py-3 align-top text-xs leading-5 text-muted-foreground">
                  {palette.use}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <figcaption className="border-t border-border px-3 py-3 text-xs leading-relaxed text-muted-foreground">
        These are starting points, not chart-specific validation. Test the
        colors with your own labels, values, color-vision simulation, and
        grayscale check.
      </figcaption>
    </figure>
  );
}
