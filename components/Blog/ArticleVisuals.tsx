import type { ReactNode } from "react";

const WHEEL_SEGMENTS = [
  { name: "Red", hex: "#E5484D" },
  { name: "Red-orange", hex: "#F76B15" },
  { name: "Orange", hex: "#F59E0B" },
  { name: "Yellow-orange", hex: "#F5C518" },
  { name: "Yellow", hex: "#F5D90A" },
  { name: "Yellow-green", hex: "#A3C92E" },
  { name: "Green", hex: "#46A758" },
  { name: "Blue-green", hex: "#0EA5A5" },
  { name: "Blue", hex: "#0B5CD5" },
  { name: "Blue-violet", hex: "#5B5BD6" },
  { name: "Violet", hex: "#8E4EC6" },
  { name: "Red-violet", hex: "#C13A9B" },
] as const;

const wheelGradient = `conic-gradient(from 0deg, ${WHEEL_SEGMENTS.map(
  (segment, index) =>
    `${segment.hex} ${(index * 360) / 12}deg ${((index + 1) * 360) / 12}deg`,
).join(", ")})`;

export function ColorWheel() {
  return (
    <figure className="my-8 flex flex-col items-center gap-4">
      <div
        role="img"
        aria-label="A twelve-segment color wheel showing red, orange, yellow, green, blue, violet, and the transitional hues between them."
        className="size-60 rounded-full shadow-sm ring-1 ring-border sm:size-72"
        style={{ background: wheelGradient }}
      >
        <div className="flex size-full items-center justify-center">
          <div className="flex size-2/5 items-center justify-center rounded-full bg-background text-center text-[11px] font-medium leading-tight text-muted-foreground">
            Color
            <br />
            wheel
          </div>
        </div>
      </div>

      <figcaption className="max-w-md text-center text-xs leading-relaxed text-muted-foreground">
        A simplified twelve-hue color wheel. Hues next to each other tend to
        feel related, while hues across from each other create the strongest
        contrast.
      </figcaption>
    </figure>
  );
}

interface Swatch {
  name: string;
  hex: string;
}

interface SwatchRowProps {
  label: string;
  colors: readonly Swatch[];
  note?: ReactNode;
}

export function SwatchRow({ label, colors, note }: SwatchRowProps) {
  return (
    <figure className="my-6 overflow-hidden rounded-xl border bg-card p-4">
      <figcaption className="mb-3 text-xs font-semibold tracking-tight text-foreground">
        {label}
      </figcaption>

      <div className="flex overflow-hidden rounded-lg ring-1 ring-border">
        {colors.map((color) => (
          <div
            key={color.hex}
            className="h-14 flex-1"
            style={{ backgroundColor: color.hex }}
            title={`${color.name} ${color.hex}`}
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
        {colors.map((color) => (
          <span key={`${color.hex}-legend`}>
            {color.name}{" "}
            <span className="font-mono text-foreground">{color.hex}</span>
          </span>
        ))}
      </div>

      {note ? (
        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
          {note}
        </p>
      ) : null}
    </figure>
  );
}

const HUE_COLORS = [
  { name: "Red", hex: "#E5484D" },
  { name: "Orange", hex: "#F76B15" },
  { name: "Yellow", hex: "#F5D90A" },
  { name: "Green", hex: "#46A758" },
  { name: "Blue", hex: "#0B5CD5" },
  { name: "Violet", hex: "#8E4EC6" },
] as const;

const SATURATION_COLORS = [
  { name: "Saturated", hex: "#0B5CD5" },
  { name: "Muted", hex: "#4D7FC4" },
  { name: "Softer", hex: "#8AA8D4" },
  { name: "Muted", hex: "#B7C7E2" },
  { name: "Desaturated", hex: "#DCE4F0" },
] as const;

const VALUE_COLORS = [
  { name: "Dark", hex: "#0A2A66" },
  { name: "Darker", hex: "#123E8C" },
  { name: "Mid", hex: "#1B55B3" },
  { name: "Light", hex: "#4C82D4" },
  { name: "Lighter", hex: "#A8C6F4" },
] as const;

export function PropertyDemo() {
  return (
    <div className="my-8 space-y-4">
      <SwatchRow label="Hue changes" colors={HUE_COLORS} />
      <SwatchRow
        label="Saturation changes"
        colors={SATURATION_COLORS}
        note="The hue stays blue while the intensity drops."
      />
      <SwatchRow
        label="Value changes"
        colors={VALUE_COLORS}
        note="The hue and saturation stay similar while brightness changes."
      />
    </div>
  );
}

export function WarmCoolCompare() {
  return (
    <div className="my-8 space-y-4">
      <SwatchRow
        label="Warm"
        colors={[
          { name: "Red", hex: "#E5484D" },
          { name: "Orange", hex: "#F76B15" },
          { name: "Amber", hex: "#F59E0B" },
          { name: "Yellow", hex: "#F5D90A" },
        ]}
        note="Warm colors often feel active, close, or energetic."
      />
      <SwatchRow
        label="Cool"
        colors={[
          { name: "Teal", hex: "#0EA5A5" },
          { name: "Cyan", hex: "#0EA5E9" },
          { name: "Blue", hex: "#0B5CD5" },
          { name: "Violet", hex: "#8E4EC6" },
        ]}
        note="Cool colors often feel calm, distant, or restrained."
      />
    </div>
  );
}
