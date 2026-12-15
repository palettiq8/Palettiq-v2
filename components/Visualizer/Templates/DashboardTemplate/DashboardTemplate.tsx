import {
  Bell,
  CalendarDays,
  ChevronDown,
  CircleHelp,
  CreditCard,
  Download,
  LayoutGrid,
  Menu,
  Package,
  Search,
  Settings,
  ShoppingBag,
  Users,
  type LucideIcon,
} from "lucide-react";

const accentInk =
  "color-mix(in oklch, var(--viz-primary) 35%, var(--viz-text))";
const accentGraphic =
  "color-mix(in oklch, var(--viz-primary) 60%, var(--viz-text))";
const secondaryGraphic =
  "color-mix(in oklch, var(--viz-secondary) 60%, var(--viz-text))";
const secondaryInk =
  "color-mix(in oklch, var(--viz-secondary) 35%, var(--viz-text))";
const accentAltGraphic =
  "color-mix(in oklch, var(--viz-accent) 60%, var(--viz-text))";
const accentAltInk =
  "color-mix(in oklch, var(--viz-accent) 35%, var(--viz-text))";

const NAV_SECTIONS: {
  label: string;
  items: { icon: LucideIcon; label: string; active?: boolean }[];
}[] = [
  {
    label: "Overview",
    items: [
      { icon: LayoutGrid, label: "Overview", active: true },
      { icon: ShoppingBag, label: "Orders" },
      { icon: Users, label: "Customers" },
      { icon: Package, label: "Products" },
    ],
  },
  {
    label: "Finance",
    items: [
      { icon: CreditCard, label: "Payouts" },
      { icon: Download, label: "Reports" },
    ],
  },
];

const METRICS = [
  {
    label: "Net revenue",
    value: "$248,320",
    delta: "+12.4%",
    positive: true,
    color: accentGraphic,
    points: [28, 31, 29, 36, 33, 42, 40, 49, 54, 61],
  },
  {
    label: "Orders",
    value: "1,284",
    delta: "+8.2%",
    positive: true,
    color: secondaryGraphic,
    points: [34, 32, 36, 39, 37, 43, 42, 47, 45, 51],
  },
  {
    label: "Average order",
    value: "$193.40",
    delta: "-1.8%",
    positive: false,
    color: accentAltGraphic,
    points: [48, 46, 49, 47, 44, 46, 43, 45, 42, 41],
  },
  {
    label: "Returning customers",
    value: "38.6%",
    delta: "+2.1%",
    positive: true,
    color: accentGraphic,
    points: [26, 28, 30, 29, 33, 35, 34, 38, 40, 42],
  },
];

const CHANNELS = [
  {
    label: "Online store",
    value: "$142.8k",
    pct: 58,
    color: "var(--viz-primary)",
  },
  {
    label: "Marketplace",
    value: "$54.2k",
    pct: 22,
    color: "var(--viz-secondary)",
  },
  { label: "Wholesale", value: "$36.9k", pct: 15, color: "var(--viz-accent)" },
  { label: "Social", value: "$12.3k", pct: 5, color: "var(--viz-muted)" },
];

const REVENUE_POINTS = [36, 42, 39, 48, 44, 56, 52, 63, 58, 70, 66, 79];

const COHORT = [
  [100, 78, 66, 58, 52, 47],
  [100, 74, 63, 54, 49, 0],
  [100, 81, 69, 61, 0, 0],
  [100, 76, 64, 0, 0, 0],
  [100, 72, 0, 0, 0, 0],
];

const ORDERS = [
  {
    id: "#10482",
    customer: "Sara Ahmed",
    email: "sara@northwind.io",
    date: "14 Oct",
    total: "$182.00",
    status: "Paid" as const,
  },
  {
    id: "#10481",
    customer: "Michael Chen",
    email: "michael@vertex.co",
    date: "14 Oct",
    total: "$96.40",
    status: "Paid" as const,
  },
  {
    id: "#10480",
    customer: "Emily Davis",
    email: "emily@kanso.app",
    date: "13 Oct",
    total: "$248.00",
    status: "Pending" as const,
  },
  {
    id: "#10479",
    customer: "Omar Haddad",
    email: "omar@orbit.dev",
    date: "13 Oct",
    total: "$54.20",
    status: "Refunded" as const,
  },
  {
    id: "#10478",
    customer: "Lina Park",
    email: "lina@helio.io",
    date: "12 Oct",
    total: "$310.00",
    status: "Paid" as const,
  },
];

const ACTIVITY = [
  { name: "Sara", action: "approved a $1,240 wholesale invoice", time: "4m" },
  { name: "Michael", action: "published the autumn collection", time: "22m" },
  {
    name: "System",
    action: "flagged 3 high-risk orders for review",
    time: "1h",
  },
  { name: "Emily", action: "updated shipping rates for EU orders", time: "3h" },
];

function sparklinePath(points: number[], width = 72, height = 22) {
  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  return points
    .map((point, index) => {
      const x = (index / (points.length - 1)) * width;
      const y = height - ((point - min) / range) * (height - 4) - 2;
      return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

function panelStyle() {
  return {
    backgroundColor: "var(--viz-surface)",
    borderColor: "var(--viz-border)",
  };
}

function DashboardSidebar() {
  return (
    <aside
      className="hidden w-52 shrink-0 flex-col border-r @lg:flex"
      style={{
        backgroundColor: "var(--viz-surface)",
        borderColor: "var(--viz-border)",
      }}
    >
      <div
        className="flex h-14 items-center gap-2.5 border-b px-4"
        style={{ borderColor: "var(--viz-border)" }}
      >
        <span
          className="relative flex size-6 shrink-0 items-center justify-center"
          style={{ backgroundColor: "var(--viz-primary)" }}
        >
          <span
            className="absolute right-1 top-1 size-2"
            style={{ backgroundColor: "var(--viz-accent)" }}
          />
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold tracking-[-0.02em]">
            Lumen
          </p>
          <p className="text-[9px]" style={{ color: "var(--viz-muted)" }}>
            Commerce
          </p>
        </div>
      </div>

      <div className="flex-1 space-y-5 px-2.5 py-4">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label}>
            <p
              className="px-2 pb-1.5 text-[10px] font-medium"
              style={{ color: "var(--viz-muted)" }}
            >
              {section.label}
            </p>
            <div className="space-y-0.5">
              {section.items.map(({ icon: Icon, label, active }) => (
                <div
                  key={label}
                  className="flex cursor-default items-center gap-2.5 rounded-md px-2.5 py-2 text-[11px] font-medium"
                  style={
                    active
                      ? {
                          backgroundColor:
                            "color-mix(in oklch, var(--viz-primary) 12%, var(--viz-surface))",
                          color: "var(--viz-text)",
                        }
                      : { color: "var(--viz-muted)" }
                  }
                >
                  <Icon
                    className="size-3.5 shrink-0"
                    style={{
                      color: active ? accentInk : "var(--viz-muted)",
                    }}
                  />
                  {label}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div
        className="space-y-0.5 border-t px-2.5 py-3"
        style={{ borderColor: "var(--viz-border)" }}
      >
        <div
          className="flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[11px]"
          style={{ color: "var(--viz-muted)" }}
        >
          <CircleHelp className="size-3.5" />
          Help
        </div>
        <div
          className="flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[11px]"
          style={{ color: "var(--viz-muted)" }}
        >
          <Settings className="size-3.5" />
          Settings
        </div>

        <div
          className="mt-3 flex items-center gap-2.5 border-t px-1 pt-3"
          style={{ borderColor: "var(--viz-border)" }}
        >
          <span
            className="flex size-7 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold"
            style={{
              backgroundColor: "var(--viz-secondary)",
              color: "var(--viz-on-secondary)",
            }}
          >
            AR
          </span>
          <div className="min-w-0">
            <p className="truncate text-[10px] font-medium">Ava Ruiz</p>
            <p
              className="truncate text-[9px]"
              style={{ color: "var(--viz-muted)" }}
            >
              ava@lumen.app
            </p>
          </div>
        </div>
      </div>
    </aside>
  );
}

function DashboardTopbar() {
  return (
    <header
      className="flex h-14 shrink-0 items-center justify-between gap-3 border-b px-4 @lg:px-5"
      style={{
        backgroundColor: "var(--viz-background)",
        borderColor: "var(--viz-border)",
      }}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <Menu className="size-4 shrink-0 @lg:hidden" />
        <span
          className="hidden text-[11px] @sm:inline"
          style={{ color: "var(--viz-muted)" }}
        >
          Commerce
        </span>
        <span
          className="hidden text-[11px] @sm:inline"
          style={{ color: "var(--viz-border)" }}
        >
          /
        </span>
        <span className="truncate text-xs font-medium">Overview</span>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <div
          className="hidden items-center gap-2 rounded-md border px-2.5 py-1.5 text-[10px] @md:flex"
          style={{
            borderColor: "var(--viz-border)",
            color: "var(--viz-muted)",
          }}
        >
          <Search className="size-3" />
          Search
          <span
            className="ml-4 rounded border px-1 text-[9px]"
            style={{ borderColor: "var(--viz-border)" }}
          >
            ⌘K
          </span>
        </div>

        <span
          className="hidden items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[10px] font-medium @sm:inline-flex"
          style={{
            borderColor: "var(--viz-border)",
            color: "var(--viz-text)",
          }}
        >
          <CalendarDays
            className="size-3"
            style={{ color: "var(--viz-muted)" }}
          />
          Last 30 days
          <ChevronDown
            className="size-3"
            style={{ color: "var(--viz-muted)" }}
          />
        </span>

        <span
          className="flex size-8 items-center justify-center rounded-full border"
          style={{
            borderColor: "var(--viz-border)",
            color: "var(--viz-muted)",
          }}
        >
          <Bell className="size-3.5" />
        </span>

        <span
          className="flex size-7 items-center justify-center rounded-full text-[9px] font-semibold"
          style={{
            backgroundColor: "var(--viz-primary)",
            color: "var(--viz-on-primary)",
          }}
        >
          AR
        </span>
      </div>
    </header>
  );
}

function MetricStrip() {
  return (
    <section
      className="grid overflow-hidden rounded-lg border @sm:grid-cols-2 @3xl:grid-cols-4"
      style={panelStyle()}
    >
      {METRICS.map((metric, index) => (
        <div
          key={metric.label}
          className={`min-w-0 px-4 py-3.5 ${
            index > 0 ? "@3xl:border-l" : ""
          } ${index % 2 === 1 ? "@sm:border-l @3xl:border-l" : ""} ${
            index >= 2 ? "@sm:border-t @3xl:border-t-0" : ""
          }`}
          style={{ borderColor: "var(--viz-border)" }}
        >
          <p
            className="text-[10px] font-medium"
            style={{ color: "var(--viz-muted)" }}
          >
            {metric.label}
          </p>
          <div className="mt-1 flex items-end justify-between gap-2">
            <p className="text-xl font-semibold tracking-[-0.04em] tabular-nums">
              {metric.value}
            </p>
            <svg
              width="68"
              height="22"
              viewBox="0 0 72 22"
              fill="none"
              aria-hidden="true"
              className="shrink-0"
            >
              <path
                d={sparklinePath(metric.points)}
                stroke={metric.color}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="mt-1.5 flex items-center gap-1.5 text-[10px]">
            <span
              className="font-semibold"
              style={{
                color: metric.positive ? accentInk : "var(--viz-muted)",
              }}
            >
              {metric.delta}
            </span>
            <span style={{ color: "var(--viz-muted)" }}>
              vs previous period
            </span>
          </div>
        </div>
      ))}
    </section>
  );
}

function RevenueChart() {
  const width = 560;
  const height = 190;
  const min = 20;
  const max = 90;
  const points = REVENUE_POINTS.map((value, index) => ({
    x: (index / (REVENUE_POINTS.length - 1)) * width,
    y: height - ((value - min) / (max - min)) * (height - 20) - 10,
  }));
  const line = points
    .map(
      (p, index) =>
        `${index === 0 ? "M" : "L"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`,
    )
    .join(" ");
  const area = `${line} L${width} ${height} L0 ${height} Z`;
  const last = points[points.length - 1];

  return (
    <section className="rounded-lg border p-4" style={panelStyle()}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xs font-semibold">Revenue</h2>
          <p
            className="mt-0.5 text-[10px]"
            style={{ color: "var(--viz-muted)" }}
          >
            Gross revenue by week
          </p>
        </div>
        <div
          className="flex items-center gap-4 text-[10px]"
          style={{ color: "var(--viz-muted)" }}
        >
          <span className="inline-flex items-center gap-1.5">
            <span
              className="size-1.5 rounded-full"
              style={{ backgroundColor: accentGraphic }}
            />
            This period
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="size-1.5 rounded-full"
              style={{ backgroundColor: "var(--viz-border)" }}
            />
            Previous
          </span>
        </div>
      </div>

      <div className="mt-4">
        <svg
          viewBox={`0 0 ${width} ${height + 18}`}
          className="h-44 w-full overflow-visible"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {[0, 1, 2, 3].map((lineIndex) => {
            const y = (lineIndex / 3) * height;
            return (
              <line
                key={lineIndex}
                x1="0"
                x2={width}
                y1={y}
                y2={y}
                stroke="var(--viz-border)"
                strokeWidth="1"
              />
            );
          })}
          <path
            d="M0 158 C70 148 90 132 150 140 C210 148 230 116 290 120 C350 124 380 82 440 88 C490 93 525 60 560 52"
            fill="none"
            stroke="var(--viz-border)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path d={area} fill="var(--viz-primary)" fillOpacity="0.1" />
          <path
            d={line}
            fill="none"
            stroke={accentGraphic}
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx={last.x} cy={last.y} r="3.5" fill="var(--viz-accent)" />
        </svg>
        <div
          className="flex justify-between text-[9px]"
          style={{ color: "var(--viz-muted)" }}
        >
          {["W1", "W2", "W3", "W4", "W5", "W6"].map((week) => (
            <span key={week}>{week}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ChannelMix() {
  return (
    <section
      className="flex flex-col rounded-lg border p-4"
      style={panelStyle()}
    >
      <div>
        <h2 className="text-xs font-semibold">Sales by channel</h2>
        <p className="mt-0.5 text-[10px]" style={{ color: "var(--viz-muted)" }}>
          Share of net revenue
        </p>
      </div>

      <div className="mt-4 space-y-3">
        {CHANNELS.map((channel) => (
          <div key={channel.label}>
            <div className="flex items-center justify-between text-[10px]">
              <span style={{ color: "var(--viz-text)" }}>{channel.label}</span>
              <span className="font-medium tabular-nums">{channel.value}</span>
            </div>
            <div
              className="mt-1.5 h-1.5 overflow-hidden rounded-full"
              style={{ backgroundColor: "var(--viz-border)" }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${channel.pct}%`,
                  backgroundColor: `color-mix(in oklch, ${channel.color} 55%, var(--viz-text))`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-4">
        <div
          className="flex items-center justify-between border-t pt-3 text-[10px]"
          style={{ borderColor: "var(--viz-border)" }}
        >
          <span style={{ color: "var(--viz-muted)" }}>Total</span>
          <span className="font-semibold tabular-nums">$246.2k</span>
        </div>
      </div>
    </section>
  );
}

function RetentionPanel() {
  return (
    <section className="rounded-lg border p-4" style={panelStyle()}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xs font-semibold">Customer retention</h2>
          <p
            className="mt-0.5 text-[10px]"
            style={{ color: "var(--viz-muted)" }}
          >
            Returning customers by signup month
          </p>
        </div>
        <span className="text-[10px] font-medium" style={{ color: accentInk }}>
          38.6% avg
        </span>
      </div>

      <div className="mt-4 overflow-x-auto">
        <div className="min-w-65">
          <div
            className="grid grid-cols-[52px_repeat(6,1fr)] gap-1 text-[9px]"
            style={{ color: "var(--viz-muted)" }}
          >
            <span />
            {["W1", "W2", "W3", "W4", "W5", "W6"].map((week) => (
              <span key={week} className="text-center">
                {week}
              </span>
            ))}
          </div>
          <div className="mt-1 space-y-1">
            {COHORT.map((row, rowIndex) => (
              <div
                key={rowIndex}
                className="grid grid-cols-[52px_repeat(6,1fr)] items-center gap-1"
              >
                <span
                  className="text-[9px]"
                  style={{ color: "var(--viz-muted)" }}
                >
                  {["Jul", "Aug", "Sep", "Oct", "Nov"][rowIndex]}
                </span>
                {row.map((value, cellIndex) => (
                  <span
                    key={cellIndex}
                    className="flex h-6 items-center justify-center rounded-[3px] text-[9px] font-medium tabular-nums"
                    style={
                      value === 0
                        ? { backgroundColor: "var(--viz-background)" }
                        : value >= 95
                          ? {
                              backgroundColor: "var(--viz-primary)",
                              color: "var(--viz-on-primary)",
                            }
                          : {
                              backgroundColor: `color-mix(in oklch, var(--viz-primary) ${Math.round(
                                value * 0.38,
                              )}%, var(--viz-surface))`,
                              color: "var(--viz-text)",
                            }
                    }
                  >
                    {value === 0 ? "" : `${value}%`}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StatusLabel({
  status,
}: {
  status: (typeof ORDERS)[number]["status"];
}) {
  const color =
    status === "Paid"
      ? accentInk
      : status === "Pending"
        ? accentAltInk
        : "var(--viz-muted)";

  return (
    <span className="inline-flex items-center gap-1.5 text-[10px]">
      <span
        className="size-1.5 rounded-full"
        style={{ backgroundColor: color }}
      />
      <span style={{ color }}>{status}</span>
    </span>
  );
}

function OrdersTable() {
  return (
    <section className="overflow-hidden rounded-lg border" style={panelStyle()}>
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <div>
          <h2 className="text-xs font-semibold">Recent orders</h2>
          <p
            className="mt-0.5 text-[10px]"
            style={{ color: "var(--viz-muted)" }}
          >
            Last updated 2 minutes ago
          </p>
        </div>
        <span className="text-[10px] font-medium" style={{ color: accentInk }}>
          View all
        </span>
      </div>

      <div
        className="grid grid-cols-[1fr_84px_78px] gap-3 border-t px-4 py-2 text-[9px] font-medium @md:grid-cols-[1fr_90px_90px_70px]"
        style={{ borderColor: "var(--viz-border)", color: "var(--viz-muted)" }}
      >
        <span>Customer</span>
        <span className="hidden @md:block">Date</span>
        <span>Status</span>
        <span className="text-right">Total</span>
      </div>

      <div>
        {ORDERS.map((order) => (
          <div
            key={order.id}
            className="grid grid-cols-[1fr_84px_78px] items-center gap-3 border-t px-4 py-2.5 @md:grid-cols-[1fr_90px_90px_70px]"
            style={{ borderColor: "var(--viz-border)" }}
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                className="flex size-7 shrink-0 items-center justify-center rounded-full text-[9px] font-semibold"
                style={{
                  backgroundColor:
                    "color-mix(in oklch, var(--viz-secondary) 18%, var(--viz-surface))",
                  color: secondaryInk,
                }}
              >
                {order.customer
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </span>
              <div className="min-w-0">
                <p className="truncate text-[10px] font-medium">
                  {order.customer}
                </p>
                <p
                  className="truncate text-[9px]"
                  style={{ color: "var(--viz-muted)" }}
                >
                  {order.email}
                </p>
              </div>
            </div>
            <span
              className="hidden text-[10px] @md:block"
              style={{ color: "var(--viz-muted)" }}
            >
              {order.date}
            </span>
            <StatusLabel status={order.status} />
            <span className="text-right text-[10px] font-medium tabular-nums">
              {order.total}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function ActivityPanel() {
  return (
    <section className="rounded-lg border p-4" style={panelStyle()}>
      <div>
        <h2 className="text-xs font-semibold">Team activity</h2>
        <p className="mt-0.5 text-[10px]" style={{ color: "var(--viz-muted)" }}>
          Latest updates across the store
        </p>
      </div>

      <div className="mt-3">
        {ACTIVITY.map((item, index) => (
          <div
            key={item.action}
            className={`flex gap-2.5 py-2.5 ${index === 0 ? "" : "border-t"}`}
            style={{ borderColor: "var(--viz-border)" }}
          >
            <span
              className="mt-1 size-1.5 shrink-0 rounded-full"
              style={{
                backgroundColor:
                  index % 2 === 0 ? accentGraphic : accentAltGraphic,
              }}
            />
            <div className="min-w-0 flex-1 text-[10px] leading-4">
              <span className="font-medium">{item.name}</span>{" "}
              <span style={{ color: "var(--viz-muted)" }}>{item.action}</span>
            </div>
            <span
              className="shrink-0 text-[9px]"
              style={{ color: "var(--viz-muted)" }}
            >
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function DashboardTemplate() {
  return (
    <div className="flex min-h-full flex-1">
      <DashboardSidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardTopbar />

        <main className="flex-1 space-y-4 p-4 @lg:p-5">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <h1 className="text-lg font-semibold tracking-[-0.03em]">
                Overview
              </h1>
              <p
                className="mt-0.5 text-[10px]"
                style={{ color: "var(--viz-muted)" }}
              >
                Tuesday, 14 October · All channels
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-[10px] font-medium"
                style={{
                  borderColor: "var(--viz-border)",
                  backgroundColor: "var(--viz-surface)",
                }}
              >
                <Download className="size-3" />
                Export
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[10px] font-semibold"
                style={{
                  backgroundColor: "var(--viz-primary)",
                  color: "var(--viz-on-primary)",
                }}
              >
                New report
              </span>
            </div>
          </div>

          <MetricStrip />

          <div className="grid gap-4 @3xl:grid-cols-[1.75fr_1fr]">
            <RevenueChart />
            <ChannelMix />
          </div>

          <div className="grid gap-4 @3xl:grid-cols-[1.45fr_1fr]">
            <OrdersTable />
            <div className="space-y-4">
              <RetentionPanel />
              <ActivityPanel />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
