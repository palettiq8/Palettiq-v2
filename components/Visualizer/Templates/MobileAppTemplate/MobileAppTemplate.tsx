import type { ReactNode } from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Bell,
  ChevronRight,
  CircleHelp,
  CreditCard,
  Download,
  Eye,
  Lock,
  Plus,
  Send,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Snowflake,
  TrendingDown,
  User,
  Wallet,
} from "lucide-react";

import { MobilePhoneFrame } from "./MobilePhoneFrame";
import { MobileProductivityScreens } from "./MobileProductivityScreens";

const accentInk =
  "color-mix(in oklch, var(--viz-primary) 35%, var(--viz-text))";
const accentGraphic =
  "color-mix(in oklch, var(--viz-primary) 60%, var(--viz-text))";
const accentAltInk =
  "color-mix(in oklch, var(--viz-accent) 35%, var(--viz-text))";
const accentAltGraphic =
  "color-mix(in oklch, var(--viz-accent) 60%, var(--viz-text))";
const secondaryGraphic =
  "color-mix(in oklch, var(--viz-secondary) 60%, var(--viz-text))";
const secondaryInk =
  "color-mix(in oklch, var(--viz-secondary) 35%, var(--viz-text))";

const HOME_BARS = [34, 42, 38, 50, 46, 59, 54, 68, 62, 76];

const HOME_TRANSACTIONS = [
  {
    name: "Acme Studio",
    meta: "Income · Today",
    amount: "+$1,240.00",
    incoming: true,
    letter: "A",
  },
  {
    name: "Figma",
    meta: "Subscription · Yesterday",
    amount: "-$15.00",
    incoming: false,
    letter: "F",
  },
  {
    name: "Whole Foods",
    meta: "Groceries · 12 Oct",
    amount: "-$84.20",
    incoming: false,
    letter: "W",
  },
];

const SPENDING = [
  { label: "Housing", pct: 42, amount: "$1,310", color: "var(--viz-primary)" },
  { label: "Food", pct: 27, amount: "$842", color: "var(--viz-secondary)" },
  { label: "Transport", pct: 18, amount: "$562", color: "var(--viz-accent)" },
  { label: "Other", pct: 13, amount: "$406", color: "var(--viz-muted)" },
];

const INSIGHT_BARS = [42, 54, 46, 62, 51, 68, 58, 74, 63, 79, 70, 86];

const CARD_ACTIONS = [
  { icon: Snowflake, label: "Freeze" },
  { icon: SlidersHorizontal, label: "Limit" },
  { icon: Eye, label: "Details" },
];

const CARD_ACTIVITY = [
  { name: "Blue Bottle", meta: "Today · 09:24", amount: "-$6.50" },
  { name: "Acme Studio", meta: "Yesterday · 16:10", amount: "+$1,240.00" },
  { name: "Muji", meta: "12 Oct · 13:02", amount: "-$28.00" },
];

const PROFILE_ROWS = [
  { icon: User, label: "Personal details" },
  { icon: ShieldCheck, label: "Security and passcode" },
  { icon: Bell, label: "Notifications" },
  { icon: CircleHelp, label: "Help and support" },
];

function ScreenHeader({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between px-4 pb-2 pt-1">
      <p className="text-[13px] font-semibold tracking-[-0.03em]">{title}</p>
      {action}
    </div>
  );
}

function BalanceVisual() {
  const width = 190;
  const height = 36;
  const min = Math.min(...HOME_BARS);
  const max = Math.max(...HOME_BARS);
  const path = HOME_BARS.map((value, index) => {
    const x = (index / (HOME_BARS.length - 1)) * width;
    const y = height - ((value - min) / (max - min)) * (height - 6) - 3;
    return `${index === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="h-8 w-full"
      fill="none"
      aria-hidden="true"
    >
      <path
        d={`${path} L${width} ${height} L0 ${height} Z`}
        fill="var(--viz-on-primary)"
        opacity="0.12"
      />
      <path
        d={path}
        stroke="var(--viz-on-primary)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MobileScreenHome() {
  return (
    <div className="flex h-full flex-col px-3 pb-2">
      <div className="flex items-center justify-between pb-2.5 pt-1">
        <div className="flex items-center gap-2">
          <span
            className="flex size-7 items-center justify-center rounded-full text-[9px] font-semibold"
            style={{
              backgroundColor: "var(--viz-secondary)",
              color: "var(--viz-on-secondary)",
            }}
          >
            AR
          </span>
          <div>
            <p className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
              Tuesday, 14 October
            </p>
            <p className="text-[11px] font-semibold">Good morning, Ava</p>
          </div>
        </div>
        <span
          className="relative flex size-7 items-center justify-center rounded-full border"
          style={{ borderColor: "var(--viz-border)" }}
        >
          <Bell className="size-3" />
          <span
            className="absolute right-1 top-1 size-1.5 rounded-full"
            style={{ backgroundColor: "var(--viz-accent)" }}
          />
        </span>
      </div>

      <div
        className="relative overflow-hidden rounded-2xl px-3.5 pb-3 pt-3.5"
        style={{
          backgroundColor: "var(--viz-primary)",
          color: "var(--viz-on-primary)",
        }}
      >
        <div
          className="absolute -right-7 -top-7 size-24 rounded-full"
          style={{ backgroundColor: "var(--viz-secondary)", opacity: 0.55 }}
        />
        <div className="relative flex items-start justify-between">
          <div>
            <p className="text-[8px] font-medium opacity-75">Total balance</p>
            <p className="mt-0.5 text-[22px] font-semibold leading-none tracking-[-0.04em] tabular-nums">
              $24,860.00
            </p>
            <p className="mt-1.5 text-[8px] opacity-80">+$624.20 this month</p>
          </div>
          <Wallet className="size-4 opacity-80" />
        </div>

        <div className="relative mt-2">
          <BalanceVisual />
        </div>

        <div className="relative mt-2.5 flex gap-1.5">
          <span
            className="flex flex-1 items-center justify-center gap-1 rounded-lg py-1.5 text-[9px] font-semibold"
            style={{
              backgroundColor: "var(--viz-on-primary)",
              color: "var(--viz-primary)",
            }}
          >
            <Plus className="size-3" />
            Add money
          </span>
          <span
            className="flex flex-1 items-center justify-center gap-1 rounded-lg border py-1.5 text-[9px] font-semibold"
            style={{
              borderColor:
                "color-mix(in oklch, var(--viz-on-primary) 45%, transparent)",
              color: "var(--viz-on-primary)",
            }}
          >
            <Send className="size-3" />
            Send
          </span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {[
          { icon: ArrowDownLeft, label: "Request" },
          { icon: Download, label: "Top up" },
          { icon: CreditCard, label: "Cards" },
        ].map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex items-center justify-center gap-1.5 rounded-lg border py-1.5 text-[8px] font-medium"
            style={{
              borderColor: "var(--viz-border)",
              backgroundColor: "var(--viz-surface)",
            }}
          >
            <Icon className="size-3" style={{ color: accentGraphic }} />
            {label}
          </div>
        ))}
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between">
          <p className="text-[9px] font-semibold">October spending</p>
          <span className="text-[8px] font-medium" style={{ color: accentInk }}>
            $3,120
          </span>
        </div>
        <div className="mt-1.5 flex h-1.5 overflow-hidden rounded-full">
          {SPENDING.map((item) => (
            <span
              key={item.label}
              style={{
                width: `${item.pct}%`,
                backgroundColor: `color-mix(in oklch, ${item.color} 58%, var(--viz-text))`,
              }}
            />
          ))}
        </div>
      </div>

      <div className="mt-3 min-h-0 flex-1">
        <div className="flex items-center justify-between">
          <p className="text-[9px] font-semibold">Recent activity</p>
          <span className="text-[8px] font-medium" style={{ color: accentInk }}>
            See all
          </span>
        </div>
        <div className="mt-1">
          {HOME_TRANSACTIONS.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-2 border-t py-2 first:border-t-0"
              style={{ borderColor: "var(--viz-border)" }}
            >
              <span
                className="flex size-6 shrink-0 items-center justify-center rounded-full text-[8px] font-semibold"
                style={{
                  backgroundColor:
                    "color-mix(in oklch, var(--viz-secondary) 18%, var(--viz-surface))",
                  color: secondaryInk,
                }}
              >
                {item.letter}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[9px] font-medium">{item.name}</p>
                <p
                  className="truncate text-[8px]"
                  style={{ color: "var(--viz-muted)" }}
                >
                  {item.meta}
                </p>
              </div>
              <p
                className="shrink-0 text-[9px] font-semibold tabular-nums"
                style={{
                  color: item.incoming
                    ? "var(--viz-primary)"
                    : "var(--viz-text)",
                }}
              >
                {item.amount}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MobileScreenInsights() {
  return (
    <div className="flex h-full flex-col px-3 pb-2">
      <ScreenHeader
        title="Insights"
        action={
          <span
            className="rounded-md border px-2 py-0.5 text-[8px] font-medium"
            style={{
              borderColor: "var(--viz-border)",
              color: "var(--viz-muted)",
            }}
          >
            October
          </span>
        }
      />

      <div>
        <p className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
          Total spent
        </p>
        <div className="mt-0.5 flex items-baseline gap-2">
          <p className="text-[23px] font-semibold leading-none tracking-[-0.04em] tabular-nums">
            $3,120
          </p>
          <span
            className="text-[8px] font-semibold"
            style={{ color: accentInk }}
          >
            +8.2%
          </span>
        </div>
        <p className="mt-1 text-[8px]" style={{ color: "var(--viz-muted)" }}>
          vs $2,884 last month
        </p>
      </div>

      <div className="mt-3 flex h-24 items-end gap-1">
        {INSIGHT_BARS.map((height, index) => (
          <span
            key={index}
            className="flex-1 rounded-sm"
            style={{
              height: `${height}%`,
              backgroundColor:
                index === INSIGHT_BARS.length - 1
                  ? accentAltGraphic
                  : accentGraphic,
              opacity:
                index === INSIGHT_BARS.length - 1
                  ? 1
                  : 0.4 + (index % 3) * 0.16,
            }}
          />
        ))}
      </div>
      <div
        className="mt-1 flex justify-between text-[7px]"
        style={{ color: "var(--viz-muted)" }}
      >
        <span>Jul</span>
        <span>Aug</span>
        <span>Sep</span>
        <span>Oct</span>
      </div>

      <div className="mt-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[9px] font-semibold">By category</p>
          <span className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
            4 groups
          </span>
        </div>
        <div className="mt-2 space-y-2">
          {SPENDING.map((category) => (
            <div key={category.label}>
              <div className="flex items-center justify-between text-[8px]">
                <span>{category.label}</span>
                <span className="font-medium tabular-nums">
                  {category.amount}
                </span>
              </div>
              <div
                className="mt-1 h-1.5 overflow-hidden rounded-full"
                style={{ backgroundColor: "var(--viz-border)" }}
              >
                <span
                  className="block h-full rounded-full"
                  style={{
                    width: `${category.pct}%`,
                    backgroundColor: `color-mix(in oklch, ${category.color} 58%, var(--viz-text))`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        className="mt-3 flex items-start gap-2 rounded-xl px-2.5 py-2"
        style={{
          backgroundColor:
            "color-mix(in oklch, var(--viz-secondary) 14%, var(--viz-surface))",
        }}
      >
        <TrendingDown
          className="mt-0.5 size-3.5 shrink-0"
          style={{ color: secondaryGraphic }}
        />
        <p className="text-[8px] leading-4">
          Dining out is down $240 from September. Keep it up.
        </p>
      </div>
    </div>
  );
}

function MobileScreenCards() {
  return (
    <div className="flex h-full flex-col px-3 pb-2">
      <ScreenHeader
        title="Cards"
        action={
          <span
            className="flex size-6 items-center justify-center rounded-full"
            style={{
              backgroundColor: "var(--viz-primary)",
              color: "var(--viz-on-primary)",
            }}
          >
            <Plus className="size-3.5" />
          </span>
        }
      />

      <div
        className="relative h-33 overflow-hidden rounded-2xl px-3.5 py-3"
        style={{
          backgroundColor: "var(--viz-primary)",
          color: "var(--viz-on-primary)",
        }}
      >
        <div
          className="absolute -bottom-10 -right-6 size-32 rounded-full"
          style={{ backgroundColor: "var(--viz-secondary)", opacity: 0.75 }}
        />
        <div
          className="absolute right-3 top-0 h-full w-3"
          style={{ backgroundColor: "var(--viz-accent)" }}
        />
        <div className="relative flex items-start justify-between">
          <span className="text-[9px] font-semibold tracking-[0.08em]">
            LUMEN PAY
          </span>
          <CreditCard className="size-4 opacity-85" />
        </div>
        <p className="relative mt-7 text-[11px] font-semibold tracking-[0.16em] tabular-nums">
          •••• 4821
        </p>
        <div className="relative mt-2.5 flex items-end justify-between">
          <div>
            <p className="text-[7px] opacity-65">Card holder</p>
            <p className="text-[8px] font-semibold tracking-[0.08em]">
              AVA RUIZ
            </p>
          </div>
          <div className="text-right">
            <p className="text-[7px] opacity-65">Expires</p>
            <p className="text-[8px] font-semibold">09/28</p>
          </div>
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
        {CARD_ACTIONS.map(({ icon: Icon, label }) => (
          <div
            key={label}
            className="flex flex-col items-center gap-1 rounded-xl border py-2"
            style={{
              borderColor: "var(--viz-border)",
              backgroundColor: "var(--viz-surface)",
            }}
          >
            <Icon className="size-3.5" style={{ color: accentGraphic }} />
            <span className="text-[8px] font-medium">{label}</span>
          </div>
        ))}
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between">
          <p className="text-[9px] font-semibold">Card activity</p>
          <span className="text-[8px] font-medium" style={{ color: accentInk }}>
            See all
          </span>
        </div>
        <div className="mt-1">
          {CARD_ACTIVITY.map((item) => (
            <div
              key={item.name}
              className="flex items-center gap-2 border-t py-2 first:border-t-0"
              style={{ borderColor: "var(--viz-border)" }}
            >
              <span
                className="flex size-6 items-center justify-center rounded-full"
                style={{
                  backgroundColor:
                    "color-mix(in oklch, var(--viz-primary) 12%, var(--viz-surface))",
                  color: accentGraphic,
                }}
              >
                <ArrowUpRight className="size-3" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[9px] font-medium">{item.name}</p>
                <p className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
                  {item.meta}
                </p>
              </div>
              <span className="text-[9px] font-semibold tabular-nums">
                {item.amount}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div
        className="mt-auto flex items-center justify-between rounded-xl border px-2.5 py-2"
        style={{
          borderColor: "var(--viz-border)",
          backgroundColor: "var(--viz-surface)",
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="h-5 w-8 rounded-sm"
            style={{ backgroundColor: "var(--viz-muted)" }}
          />
          <div>
            <p className="text-[8px] font-medium">Virtual card</p>
            <p className="text-[7px]" style={{ color: "var(--viz-muted)" }}>
              •••• 9077
            </p>
          </div>
        </div>
        <span
          className="text-[8px] font-medium"
          style={{ color: "var(--viz-muted)" }}
        >
          Frozen
        </span>
      </div>
    </div>
  );
}

function MobileScreenProfile() {
  return (
    <div className="flex h-full flex-col px-3 pb-2">
      <ScreenHeader
        title="Profile"
        action={
          <Settings
            className="size-3.5"
            style={{ color: "var(--viz-muted)" }}
          />
        }
      />

      <div
        className="flex items-center gap-3 border-b pb-3"
        style={{ borderColor: "var(--viz-border)" }}
      >
        <span
          className="flex size-12 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold"
          style={{
            backgroundColor: "var(--viz-primary)",
            color: "var(--viz-on-primary)",
          }}
        >
          AR
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[12px] font-semibold tracking-[-0.02em]">
            Ava Ruiz
          </p>
          <p className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
            ava@lumen.app
          </p>
          <p
            className="mt-1 text-[8px] font-medium"
            style={{ color: accentAltInk }}
          >
            Lumen Plus member
          </p>
        </div>
        <span
          className="rounded-lg border px-2 py-1 text-[8px] font-medium"
          style={{ borderColor: "var(--viz-border)" }}
        >
          Edit
        </span>
      </div>

      <div
        className="grid grid-cols-2 border-b py-3"
        style={{ borderColor: "var(--viz-border)" }}
      >
        <div>
          <p className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
            Member since
          </p>
          <p className="mt-0.5 text-[10px] font-semibold">March 2022</p>
        </div>
        <div>
          <p className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
            This month
          </p>
          <p className="mt-0.5 text-[10px] font-semibold">42 payments</p>
        </div>
      </div>

      <div className="mt-2">
        {PROFILE_ROWS.map(({ icon: Icon, label }, index) => (
          <div
            key={label}
            className={`flex items-center gap-2.5 py-2.5 ${
              index === 0 ? "" : "border-t"
            }`}
            style={{ borderColor: "var(--viz-border)" }}
          >
            <span
              className="flex size-7 items-center justify-center rounded-lg"
              style={{
                backgroundColor:
                  "color-mix(in oklch, var(--viz-primary) 12%, var(--viz-surface))",
                color: accentGraphic,
              }}
            >
              <Icon className="size-3.5" />
            </span>
            <span className="flex-1 text-[9px] font-medium">{label}</span>
            <ChevronRight
              className="size-3"
              style={{ color: "var(--viz-muted)" }}
            />
          </div>
        ))}
      </div>

      <div
        className="mt-auto flex items-center justify-between border-t pt-3"
        style={{ borderColor: "var(--viz-border)" }}
      >
        <div className="flex items-center gap-2">
          <Lock className="size-3" style={{ color: "var(--viz-muted)" }} />
          <span className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
            Two-factor protection on
          </span>
        </div>
        <span className="text-[8px] font-semibold" style={{ color: accentInk }}>
          Sign out
        </span>
      </div>
    </div>
  );
}

export function MobileAppTemplate() {
  return (
    <div
      className="p-4 @lg:p-6"
      style={{
        backgroundColor:
          "color-mix(in oklch, var(--viz-primary) 4%, var(--viz-background))",
      }}
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid max-w-6xl grid-cols-1 gap-4 @md:grid-cols-2 @4xl:grid-cols-4">
          <MobilePhoneFrame active="home" caption="Home">
            <MobileScreenHome />
          </MobilePhoneFrame>
          <MobilePhoneFrame active="insights" caption="Insights">
            <MobileScreenInsights />
          </MobilePhoneFrame>
          <MobilePhoneFrame active="cards" caption="Cards">
            <MobileScreenCards />
          </MobilePhoneFrame>
          <MobilePhoneFrame active="profile" caption="Profile">
            <MobileScreenProfile />
          </MobilePhoneFrame>
        </div>

        <MobileProductivityScreens />
      </div>
    </div>
  );
}
