import type { ReactNode } from "react";
import {
  BatteryFull,
  CreditCard,
  Home,
  PieChart,
  Signal,
  User,
  Wifi,
  type LucideIcon,
} from "lucide-react";

export type MobileTab = "home" | "insights" | "cards" | "profile";

export interface MobilePhoneTab {
  id: string;
  icon: LucideIcon;
  label: string;
}

const activeInk =
  "color-mix(in oklch, var(--viz-primary) 45%, var(--viz-text))";

const TABS: MobilePhoneTab[] = [
  { id: "home", icon: Home, label: "Home" },
  { id: "insights", icon: PieChart, label: "Insights" },
  { id: "cards", icon: CreditCard, label: "Cards" },
  { id: "profile", icon: User, label: "Profile" },
];

interface MobilePhoneFrameProps {
  active: string;
  caption: string;
  children: ReactNode;
  tabs?: readonly MobilePhoneTab[];
}

export function MobilePhoneFrame({
  active,
  caption,
  children,
  tabs = TABS,
}: MobilePhoneFrameProps) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-3">
      <div className="w-[min(270px,100%)]">
        <div
          className="overflow-hidden rounded-[2.35rem] border-[7px]"
          style={{
            borderColor: "var(--viz-text)",
            backgroundColor: "var(--viz-background)",
            boxShadow:
              "0 24px 50px -28px color-mix(in oklch, var(--viz-text) 42%, transparent)",
          }}
        >
          <div className="relative flex h-135 flex-col">
            <div
              className="absolute left-1/2 top-2 z-10 h-4.5 w-18 -translate-x-1/2 rounded-full"
              style={{ backgroundColor: "var(--viz-text)" }}
            />
            <div
              className="absolute right-4 top-2 z-10 size-1.5 rounded-full"
              style={{ backgroundColor: activeInk }}
            />

            <div
              className="flex shrink-0 items-center justify-between px-4 pb-1 pt-2.5 text-[9px] font-semibold"
              style={{ color: "var(--viz-text)" }}
            >
              <span>9:41</span>
              <div className="flex items-center gap-1">
                <Signal className="size-2.5" />
                <Wifi className="size-2.5" />
                <BatteryFull className="size-3" />
              </div>
            </div>

            <div className="min-h-0 flex-1 overflow-hidden">{children}</div>

            <div
              className="flex shrink-0 items-center justify-around border-t px-2 pb-2 pt-2"
              style={{
                borderColor: "var(--viz-border)",
                backgroundColor: "var(--viz-background)",
              }}
            >
              {tabs.map(({ id, icon: Icon, label }) => {
                const isActive = id === active;
                return (
                  <div
                    key={id}
                    className="relative flex w-11 flex-col items-center gap-0.5"
                    style={{
                      color: isActive
                        ? activeInk
                        : "var(--viz-muted)",
                    }}
                  >
                    <Icon
                      className="size-3.5"
                      strokeWidth={isActive ? 2.4 : 1.8}
                    />
                    <span className="text-[8px] font-medium">{label}</span>
                    {isActive && (
                      <span
                        className="absolute -top-2 h-0.5 w-5 rounded-full"
                        style={{ backgroundColor: activeInk }}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <p
        className="text-[10px] font-medium tracking-[0.02em]"
        style={{ color: "var(--viz-muted)" }}
      >
        {caption}
      </p>
    </div>
  );
}
