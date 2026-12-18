import type { ReactNode } from "react";
import {
  ArrowUpRight,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  Coffee,
  Flag,
  MoreHorizontal,
  Pause,
  Play,
  Plus,
  Search,
  SlidersHorizontal,
  Sun,
  Target,
  Timer,
} from "lucide-react";

import { MobilePhoneFrame, type MobilePhoneTab } from "./MobilePhoneFrame";

const accentInk =
  "color-mix(in oklch, var(--viz-primary) 35%, var(--viz-text))";
const accentGraphic =
  "color-mix(in oklch, var(--viz-primary) 60%, var(--viz-text))";
const secondaryInk =
  "color-mix(in oklch, var(--viz-secondary) 35%, var(--viz-text))";
const accentAltGraphic =
  "color-mix(in oklch, var(--viz-accent) 60%, var(--viz-text))";

const primarySoft =
  "color-mix(in oklch, var(--viz-primary) 11%, var(--viz-surface))";
const secondarySoft =
  "color-mix(in oklch, var(--viz-secondary) 14%, var(--viz-surface))";
const accentSoft =
  "color-mix(in oklch, var(--viz-accent) 14%, var(--viz-surface))";

const PRODUCTIVITY_TABS: readonly MobilePhoneTab[] = [
  { id: "today", icon: Sun, label: "Today" },
  { id: "tasks", icon: CheckCircle2, label: "Tasks" },
  { id: "plan", icon: CalendarDays, label: "Plan" },
  { id: "focus", icon: Timer, label: "Focus" },
];

const WEEK_DAYS = [
  { day: "M", date: "13", marker: false },
  { day: "T", date: "14", marker: true },
  { day: "W", date: "15", marker: true },
  { day: "T", date: "16", marker: false },
  { day: "F", date: "17", marker: true },
  { day: "S", date: "18", marker: false },
  { day: "S", date: "19", marker: false },
];

interface TodayTask {
  title: string;
  meta: string;
  done: boolean;
  flagged?: boolean;
}

const TODAY_TASKS: TodayTask[] = [
  {
    title: "Send Q4 research summary",
    meta: "Client work · 10:00",
    done: true,
  },
  {
    title: "Prep sprint review notes",
    meta: "Product team · 11:30",
    done: false,
    flagged: true,
  },
  {
    title: "Book studio review",
    meta: "Personal · later",
    done: false,
  },
];

interface TaskItem {
  title: string;
  project: string;
  due: string;
  done: boolean;
  flagged?: boolean;
  dot: "primary" | "secondary" | "accent";
}

interface TaskGroup {
  label: string;
  tasks: TaskItem[];
}

const TASK_GROUPS: TaskGroup[] = [
  {
    label: "Today",
    tasks: [
      {
        title: "Finalize onboarding copy",
        project: "Mobile app",
        due: "10:30",
        done: false,
        flagged: true,
        dot: "primary",
      },
      {
        title: "Review analytics snapshot",
        project: "Growth",
        due: "12:00",
        done: false,
        dot: "secondary",
      },
      {
        title: "Approve Northwind invoice",
        project: "Operations",
        due: "14:00",
        done: false,
        dot: "accent",
      },
      {
        title: "Send standup recap",
        project: "Team",
        due: "Done",
        done: true,
        dot: "secondary",
      },
    ],
  },
  {
    label: "Upcoming",
    tasks: [
      {
        title: "Prepare client workshop",
        project: "Atlas",
        due: "Wed",
        done: false,
        flagged: true,
        dot: "primary",
      },
      {
        title: "Update design tokens",
        project: "Platform",
        due: "Thu",
        done: false,
        dot: "accent",
      },
    ],
  },
];

const DOT_COLORS: Record<TaskItem["dot"], string> = {
  primary: "var(--viz-primary)",
  secondary: "var(--viz-secondary)",
  accent: "var(--viz-accent)",
};

type PlanTone = "primary" | "secondary" | "accent" | "neutral";

interface PlanEvent {
  time: string;
  title: string;
  meta: string;
  tone: PlanTone;
  focus?: boolean;
}

const PLAN_EVENTS: PlanEvent[] = [
  {
    time: "09:00",
    title: "Morning review",
    meta: "15 min · Inbox and priorities",
    tone: "neutral",
  },
  {
    time: "09:30",
    title: "Onboarding flow",
    meta: "90 min · Deep work",
    tone: "primary",
    focus: true,
  },
  {
    time: "11:15",
    title: "Sprint sync",
    meta: "30 min · Product team",
    tone: "secondary",
  },
  {
    time: "13:30",
    title: "Research synthesis",
    meta: "60 min · Deep work",
    tone: "primary",
    focus: true,
  },
  {
    time: "15:00",
    title: "Client follow-ups",
    meta: "30 min · External",
    tone: "accent",
  },
];

const PLAN_TONES: Record<
  PlanTone,
  { backgroundColor: string; borderColor: string }
> = {
  primary: {
    backgroundColor: primarySoft,
    borderColor:
      "color-mix(in oklch, var(--viz-primary) 28%, var(--viz-border))",
  },
  secondary: {
    backgroundColor: secondarySoft,
    borderColor:
      "color-mix(in oklch, var(--viz-secondary) 28%, var(--viz-border))",
  },
  accent: {
    backgroundColor: accentSoft,
    borderColor:
      "color-mix(in oklch, var(--viz-accent) 28%, var(--viz-border))",
  },
  neutral: {
    backgroundColor: "var(--viz-surface)",
    borderColor: "var(--viz-border)",
  },
};

const FOCUS_QUEUE = [
  {
    title: "Research synthesis",
    meta: "45 min · Deep work",
    tone: "primary" as const,
  },
  {
    title: "Inbox sweep",
    meta: "15 min · Admin",
    tone: "accent" as const,
  },
];

const FOCUS_STATS = [
  { label: "Focused", value: "2h 10m" },
  { label: "Sessions", value: "3 of 4" },
  { label: "Tasks closed", value: "9" },
];

function ScreenHeader({
  title,
  action,
  subtitle,
}: {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-2 px-1 pb-2 pt-1">
      <div className="min-w-0">
        <p className="text-[13px] font-semibold tracking-[-0.03em]">
          {title}
        </p>
        {subtitle && (
          <p
            className="mt-0.5 truncate text-[8px]"
            style={{ color: "var(--viz-muted)" }}
          >
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

function TodayScreen() {
  return (
    <div className="flex h-full flex-col px-3 pb-2">
      <div className="flex items-start justify-between gap-2 px-1 pb-2.5 pt-1">
        <div className="min-w-0">
          <p className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
            Tuesday, 14 October
          </p>
          <p className="mt-0.5 truncate text-[12px] font-semibold tracking-[-0.03em]">
            Good morning, Mira
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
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
          <span
            className="flex size-7 items-center justify-center rounded-full text-[8px] font-semibold"
            style={{
              backgroundColor: "var(--viz-secondary)",
              color: "var(--viz-on-secondary)",
            }}
          >
            MC
          </span>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {WEEK_DAYS.map((day, index) => {
          const isToday = day.date === "14";

          return (
            <div
              key={`${day.day}-${day.date}`}
              className="flex flex-col items-center justify-center gap-0.5 rounded-lg py-1.5"
              style={
                isToday
                  ? {
                      backgroundColor: "var(--viz-primary)",
                      color: "var(--viz-on-primary)",
                    }
                  : {
                      color:
                        index > 4 ? "var(--viz-muted)" : "var(--viz-text)",
                    }
              }
            >
              <span className="text-[7px] font-medium opacity-75">
                {day.day}
              </span>
              <span className="text-[9px] font-semibold tabular-nums">
                {day.date}
              </span>
              <span
                className="size-1 rounded-full"
                style={{
                  backgroundColor: isToday
                    ? "var(--viz-on-primary)"
                    : day.marker
                      ? "var(--viz-accent)"
                      : "transparent",
                  opacity: isToday ? 0.65 : 1,
                }}
              />
            </div>
          );
        })}
      </div>

      <div className="mt-3">
        <div className="flex items-center justify-between px-1">
          <p className="text-[9px] font-semibold">Up next</p>
          <span className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
            in 15 min
          </span>
        </div>
        <div
          className="mt-1.5 rounded-xl border p-2.5"
          style={{
            backgroundColor: "var(--viz-surface)",
            borderColor: "var(--viz-border)",
          }}
        >
          <div className="flex items-center justify-between gap-2">
            <span
              className="text-[8px] font-semibold tabular-nums"
              style={{ color: accentInk }}
            >
              09:30 – 10:45
            </span>
            <span
              className="rounded-md px-1.5 py-0.5 text-[7px] font-semibold"
              style={{ backgroundColor: primarySoft, color: accentInk }}
            >
              Deep work
            </span>
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-[10px] font-semibold">
                Review onboarding flow
              </p>
              <p
                className="mt-0.5 truncate text-[7px]"
                style={{ color: "var(--viz-muted)" }}
              >
                Product design · 3 open notes
              </p>
            </div>
            <span
              className="flex size-6 shrink-0 items-center justify-center rounded-full"
              style={{ backgroundColor: secondarySoft, color: secondaryInk }}
            >
              <ArrowUpRight className="size-3" />
            </span>
          </div>
        </div>
      </div>

      <div className="mt-3 min-h-0 flex-1">
        <div className="flex items-center justify-between px-1">
          <p className="text-[9px] font-semibold">Top priorities</p>
          <span className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
            2 of 4 done
          </span>
        </div>
        <div className="mt-1">
          {TODAY_TASKS.map((task) => (
            <div
              key={task.title}
              className="flex items-center gap-2 border-t py-2 first:border-t-0"
              style={{ borderColor: "var(--viz-border)" }}
            >
              <span
                className="flex size-4 shrink-0 items-center justify-center rounded-full border"
                style={
                  task.done
                    ? {
                        backgroundColor: "var(--viz-primary)",
                        borderColor: "var(--viz-primary)",
                        color: "var(--viz-on-primary)",
                      }
                    : {
                        borderColor: "var(--viz-border)",
                      }
                }
              >
                {task.done && <Check className="size-2.5" />}
              </span>
              <div className="min-w-0 flex-1">
                <p
                  className={`truncate text-[9px] ${
                    task.done ? "line-through" : "font-medium"
                  }`}
                  style={
                    task.done ? { color: "var(--viz-muted)" } : undefined
                  }
                >
                  {task.title}
                </p>
                <p
                  className="mt-0.5 truncate text-[7px]"
                  style={{ color: "var(--viz-muted)" }}
                >
                  {task.meta}
                </p>
              </div>
              {task.flagged && (
                <Flag
                  className="size-2.5 shrink-0"
                  style={{ color: "var(--viz-accent)" }}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        className="mt-auto flex items-center justify-between rounded-xl border px-2.5 py-2"
        style={{
          backgroundColor: "var(--viz-surface)",
          borderColor: "var(--viz-border)",
        }}
      >
        <div className="flex items-center gap-2">
          <span
            className="flex size-5 items-center justify-center rounded-full"
            style={{
              backgroundColor: "var(--viz-primary)",
              color: "var(--viz-on-primary)",
            }}
          >
            <Plus className="size-3" />
          </span>
          <span className="text-[8px] font-medium">Quick capture</span>
        </div>
        <span className="text-[7px]" style={{ color: "var(--viz-muted)" }}>
          New task
        </span>
      </div>
    </div>
  );
}

function TasksScreen() {
  return (
    <div className="flex h-full flex-col px-3 pb-2">
      <ScreenHeader
        title="Tasks"
        subtitle="8 open · 2 due today"
        action={
          <span
            className="flex size-7 shrink-0 items-center justify-center rounded-full"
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
        className="flex items-center gap-2 rounded-lg border px-2 py-1.5"
        style={{
          backgroundColor: "var(--viz-surface)",
          borderColor: "var(--viz-border)",
        }}
      >
        <Search className="size-3 shrink-0" style={{ color: "var(--viz-muted)" }} />
        <span
          className="flex-1 text-[8px]"
          style={{ color: "var(--viz-muted)" }}
        >
          Search tasks
        </span>
        <SlidersHorizontal
          className="size-3 shrink-0"
          style={{ color: "var(--viz-muted)" }}
        />
      </div>

      <div className="mt-2 flex items-center gap-1">
        {["All", "Today", "Flagged"].map((filter, index) => (
          <span
            key={filter}
            className="rounded-full px-2 py-1 text-[7px] font-medium"
            style={
              index === 0
                ? {
                    backgroundColor: primarySoft,
                    color: accentInk,
                  }
                : {
                    border: "1px solid var(--viz-border)",
                    color: "var(--viz-muted)",
                  }
            }
          >
            {filter}
          </span>
        ))}
      </div>

      <div className="mt-3 min-h-0 flex-1">
        {TASK_GROUPS.map((group) => (
          <div key={group.label} className="mb-2 last:mb-0">
            <div className="flex items-center justify-between">
              <p className="text-[9px] font-semibold">{group.label}</p>
              <span
                className="text-[7px] tabular-nums"
                style={{ color: "var(--viz-muted)" }}
              >
                {group.tasks.length}
              </span>
            </div>
            <div className="mt-1">
              {group.tasks.map((task) => (
                <div
                  key={task.title}
                  className="flex items-start gap-2 border-t py-2 first:border-t-0"
                  style={{ borderColor: "var(--viz-border)" }}
                >
                  <span
                    className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full border"
                    style={
                      task.done
                        ? {
                            backgroundColor: "var(--viz-primary)",
                            borderColor: "var(--viz-primary)",
                            color: "var(--viz-on-primary)",
                          }
                        : { borderColor: "var(--viz-border)" }
                    }
                  >
                    {task.done && <Check className="size-2.5" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <p
                        className={`truncate text-[9px] ${
                          task.done ? "line-through" : "font-medium"
                        }`}
                        style={
                          task.done
                            ? { color: "var(--viz-muted)" }
                            : undefined
                        }
                      >
                        {task.title}
                      </p>
                      {task.flagged && (
                        <Flag
                          className="mt-0.5 size-2.5 shrink-0"
                          style={{ color: "var(--viz-accent)" }}
                        />
                      )}
                    </div>
                    <div
                      className="mt-1 flex items-center gap-1.5 text-[7px]"
                      style={{ color: "var(--viz-muted)" }}
                    >
                      <span
                        className="size-1.5 rounded-full"
                        style={{ backgroundColor: DOT_COLORS[task.dot] }}
                      />
                      <span className="truncate">{task.project}</span>
                      <span>·</span>
                      <span className="shrink-0">{task.due}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function PlanScreen() {
  const days = [
    { day: "Mon", date: "13" },
    { day: "Tue", date: "14" },
    { day: "Wed", date: "15" },
    { day: "Thu", date: "16" },
    { day: "Fri", date: "17" },
  ];

  return (
    <div className="flex h-full flex-col px-3 pb-2">
      <ScreenHeader
        title="Plan"
        subtitle="Week of 14 October"
        action={
          <span
            className="inline-flex items-center gap-1 rounded-md border px-1.5 py-1 text-[8px] font-medium"
            style={{
              borderColor: "var(--viz-border)",
              color: "var(--viz-muted)",
            }}
          >
            Week
            <ChevronRight className="size-2.5 rotate-90" />
          </span>
        }
      />

      <div
        className="grid grid-cols-5 gap-1 rounded-xl border p-1.5"
        style={{
          backgroundColor: "var(--viz-surface)",
          borderColor: "var(--viz-border)",
        }}
      >
        {days.map((day) => {
          const isToday = day.date === "14";

          return (
            <div
              key={day.date}
              className="flex flex-col items-center gap-0.5 rounded-lg py-1.5"
              style={
                isToday
                  ? {
                      backgroundColor: "var(--viz-primary)",
                      color: "var(--viz-on-primary)",
                    }
                  : { color: "var(--viz-text)" }
              }
            >
              <span className="text-[7px] font-medium opacity-75">
                {day.day}
              </span>
              <span className="text-[10px] font-semibold tabular-nums">
                {day.date}
              </span>
            </div>
          );
        })}
      </div>

      <div className="mt-3 min-h-0 flex-1 space-y-2">
        {PLAN_EVENTS.map((event) => (
          <div
            key={`${event.time}-${event.title}`}
            className="grid grid-cols-[30px_1fr] items-start gap-2"
          >
            <span
              className="pt-1.5 text-[7px] font-medium tabular-nums"
              style={{ color: "var(--viz-muted)" }}
            >
              {event.time}
            </span>
            <div
              className="rounded-xl border px-2.5 py-2"
              style={PLAN_TONES[event.tone]}
            >
              <div className="flex items-start justify-between gap-2">
                <p className="min-w-0 truncate text-[9px] font-semibold">
                  {event.title}
                </p>
                {event.focus && (
                  <span
                    className="shrink-0 rounded px-1 py-0.5 text-[6px] font-semibold"
                    style={{
                      backgroundColor: "var(--viz-primary)",
                      color: "var(--viz-on-primary)",
                    }}
                  >
                    Focus
                  </span>
                )}
              </div>
              <p
                className="mt-0.5 truncate text-[7px]"
                style={{ color: "var(--viz-muted)" }}
              >
                {event.meta}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div
        className="mt-auto flex items-center justify-between rounded-xl border px-2.5 py-2"
        style={{
          backgroundColor: "var(--viz-surface)",
          borderColor: "var(--viz-border)",
        }}
      >
        <div className="flex items-center gap-1.5">
          <Coffee
            className="size-3 shrink-0"
            style={{ color: accentAltGraphic }}
          />
          <span className="text-[8px]">45 min unscheduled</span>
        </div>
        <span className="text-[8px] font-medium" style={{ color: accentInk }}>
          Find a slot
        </span>
      </div>
    </div>
  );
}

function FocusScreen() {
  return (
    <div className="flex h-full flex-col px-3 pb-2">
      <ScreenHeader
        title="Focus"
        subtitle="Tuesday afternoon"
        action={
          <span
            className="flex size-7 shrink-0 items-center justify-center rounded-full border"
            style={{
              borderColor: "var(--viz-border)",
              color: "var(--viz-muted)",
            }}
          >
            <MoreHorizontal className="size-3.5" />
          </span>
        }
      />

      <div
        className="mt-1 rounded-2xl border p-3"
        style={{
          backgroundColor: "var(--viz-surface)",
          borderColor: "var(--viz-border)",
        }}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className="text-[8px] font-semibold"
            style={{ color: accentInk }}
          >
            Deep work · Session 2 of 4
          </span>
          <span
            className="flex size-6 items-center justify-center rounded-full"
            style={{ backgroundColor: secondarySoft, color: secondaryInk }}
          >
            <Target className="size-3" />
          </span>
        </div>

        <p className="mt-3 text-center text-[31px] font-semibold leading-none tracking-[-0.055em] tabular-nums">
          24:18
        </p>
        <p className="mt-2 text-center text-[10px] font-semibold">
          Onboarding flow
        </p>
        <p
          className="mt-0.5 text-center text-[7px]"
          style={{ color: "var(--viz-muted)" }}
        >
          Wireframe and edge cases
        </p>

        <div className="mt-3 flex gap-1">
          {[0, 1, 2, 3].map((index) => (
            <span
              key={index}
              className="h-1 flex-1 rounded-full"
              style={{
                backgroundColor:
                  index < 2
                    ? "var(--viz-primary)"
                    : index === 2
                      ? "var(--viz-accent)"
                      : "var(--viz-border)",
              }}
            />
          ))}
        </div>

        <div className="mt-3 flex items-center gap-1.5">
          <span
            className="flex flex-1 items-center justify-center gap-1.5 rounded-lg py-2 text-[8px] font-semibold"
            style={{
              backgroundColor: "var(--viz-primary)",
              color: "var(--viz-on-primary)",
            }}
          >
            <Pause className="size-3" />
            Pause session
          </span>
          <span
            className="flex size-8 items-center justify-center rounded-lg border"
            style={{
              borderColor: "var(--viz-border)",
              color: "var(--viz-muted)",
            }}
          >
            <MoreHorizontal className="size-3.5" />
          </span>
        </div>
      </div>

      <div
        className="mt-3 grid grid-cols-3 border-y py-2.5"
        style={{ borderColor: "var(--viz-border)" }}
      >
        {FOCUS_STATS.map((stat) => (
          <div key={stat.label} className="min-w-0 px-1 text-center">
            <p className="text-[10px] font-semibold tabular-nums">
              {stat.value}
            </p>
            <p
              className="mt-0.5 text-[7px]"
              style={{ color: "var(--viz-muted)" }}
            >
              {stat.label}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 min-h-0 flex-1">
        <div className="flex items-center justify-between">
          <p className="text-[9px] font-semibold">Up next</p>
          <span className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
            2 blocks
          </span>
        </div>
        <div className="mt-1">
          {FOCUS_QUEUE.map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-2 border-t py-2.5 first:border-t-0"
              style={{ borderColor: "var(--viz-border)" }}
            >
              <span
                className="flex size-6 shrink-0 items-center justify-center rounded-full"
                style={{
                  backgroundColor:
                    item.tone === "primary" ? primarySoft : accentSoft,
                  color:
                    item.tone === "primary"
                      ? accentGraphic
                      : accentAltGraphic,
                }}
              >
                <Play className="size-2.5" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[9px] font-medium">{item.title}</p>
                <p
                  className="mt-0.5 text-[7px]"
                  style={{ color: "var(--viz-muted)" }}
                >
                  {item.meta}
                </p>
              </div>
              <ChevronRight
                className="size-3 shrink-0"
                style={{ color: "var(--viz-border)" }}
              />
            </div>
          ))}
        </div>
      </div>

      <div
        className="mt-auto flex items-center gap-2 border-t pt-2.5"
        style={{ borderColor: "var(--viz-border)" }}
      >
        <span
          className="size-1.5 shrink-0 rounded-full"
          style={{ backgroundColor: "var(--viz-secondary)" }}
        />
        <p className="text-[8px]" style={{ color: "var(--viz-muted)" }}>
          18 minutes left to reach your daily focus target.
        </p>
      </div>
    </div>
  );
}

export function MobileProductivityScreens() {
  return (
    <section
      aria-label="Productivity app UI"
      className="mt-8 border-t pt-6"
      style={{ borderColor: "var(--viz-border)" }}
    >
      <div className="grid grid-cols-1 gap-4 @md:grid-cols-2 @4xl:grid-cols-4">
        <MobilePhoneFrame
          active="today"
          caption="Today"
          tabs={PRODUCTIVITY_TABS}
        >
          <TodayScreen />
        </MobilePhoneFrame>
        <MobilePhoneFrame
          active="tasks"
          caption="Tasks"
          tabs={PRODUCTIVITY_TABS}
        >
          <TasksScreen />
        </MobilePhoneFrame>
        <MobilePhoneFrame
          active="plan"
          caption="Plan"
          tabs={PRODUCTIVITY_TABS}
        >
          <PlanScreen />
        </MobilePhoneFrame>
        <MobilePhoneFrame
          active="focus"
          caption="Focus"
          tabs={PRODUCTIVITY_TABS}
        >
          <FocusScreen />
        </MobilePhoneFrame>
      </div>
    </section>
  );
}
