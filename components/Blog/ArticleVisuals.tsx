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

interface ProportionColor {
  name: string;
  hex: string;
  weight: number;
}

interface ProportionBarProps {
  label: string;
  colors: readonly ProportionColor[];
  note?: ReactNode;
}

export function ProportionBar({ label, colors, note }: ProportionBarProps) {
  const total = colors.reduce((sum, color) => sum + color.weight, 0);

  return (
    <figure className="my-6 overflow-hidden rounded-xl border bg-card p-4">
      <figcaption className="mb-3 text-xs font-semibold tracking-tight text-foreground">
        {label}
      </figcaption>

      <div className="flex h-14 overflow-hidden rounded-lg ring-1 ring-border">
        {colors.map((color) => (
          <div
            key={color.hex}
            className="basis-0"
            style={{
              backgroundColor: color.hex,
              flexGrow: color.weight,
            }}
            title={`${color.name} ${color.hex}`}
          />
        ))}
      </div>

      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
        {colors.map((color) => (
          <span key={`${color.hex}-legend`}>
            {color.name}{" "}
            <span className="font-mono text-foreground">
              {Math.round((color.weight / total) * 100)}%
            </span>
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

export function TemperatureScale() {
  return (
    <figure className="my-8 overflow-hidden rounded-xl border bg-card p-4">
      <figcaption className="mb-3 text-xs font-semibold tracking-tight text-foreground">
        Color temperature
      </figcaption>

      <div
        className="h-16 rounded-lg ring-1 ring-border"
        style={{
          background:
            "linear-gradient(90deg, #0EA5E9 0%, #2563EB 18%, #14B8A6 36%, #A3A3A3 50%, #F59E0B 64%, #F97316 82%, #DC2626 100%)",
        }}
      />

      <div className="mt-2 flex justify-between text-[11px] font-medium text-muted-foreground">
        <span>Cool</span>
        <span>Neutral</span>
        <span>Warm</span>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Most colors sit somewhere on a scale rather than in a strict category.
      </p>
    </figure>
  );
}

export function RelativeTemperature() {
  const swatch = "#7C3AED";

  return (
    <figure className="my-8 grid gap-4 sm:grid-cols-2">
      <div className="rounded-xl border bg-[#EFF6FF] p-4">
        <div
          className="h-16 rounded-lg ring-1 ring-black/5"
          style={{ backgroundColor: swatch }}
        />

        <p className="mt-3 text-xs font-semibold text-[#1E3A8A]">
          Same violet on a cool surface
        </p>

        <p className="mt-1 text-xs leading-relaxed text-[#1E3A8A]/80">
          The violet reads warmer by comparison.
        </p>
      </div>

      <div className="rounded-xl border bg-[#FFF7ED] p-4">
        <div
          className="h-16 rounded-lg ring-1 ring-black/5"
          style={{ backgroundColor: swatch }}
        />

        <p className="mt-3 text-xs font-semibold text-[#7C2D12]">
          Same violet on a warm surface
        </p>

        <p className="mt-1 text-xs leading-relaxed text-[#7C2D12]/80">
          The violet reads cooler by comparison.
        </p>
      </div>

      <figcaption className="text-center text-xs leading-relaxed text-muted-foreground sm:col-span-2">
        Temperature is relative: the surrounding colors change how the same
        swatch appears.
      </figcaption>
    </figure>
  );
}

interface ColorScaleStep {
  step: string;
  hex: string;
}

interface ColorScaleProps {
  label: string;
  steps: readonly ColorScaleStep[];
}

export function ColorScale({ label, steps }: ColorScaleProps) {
  const description = steps
    .map((step) => `${step.step} ${step.hex}`)
    .join(", ");

  return (
    <figure className="my-6 overflow-hidden rounded-xl border bg-card p-4">
      <figcaption className="mb-3 text-xs font-semibold tracking-tight text-foreground">
        {label}
      </figcaption>

      <div
        role="img"
        aria-label={`${label}: ${description}`}
        className="flex overflow-hidden rounded-lg ring-1 ring-border"
      >
        {steps.map((step) => (
          <div
            key={step.step}
            className="h-12 flex-1 basis-0"
            style={{ backgroundColor: step.hex }}
            title={`${step.step} ${step.hex}`}
          />
        ))}
      </div>

      <div className="mt-2 flex gap-1 text-[10px] text-muted-foreground">
        {steps.map((step) => (
          <span
            key={`${step.step}-label`}
            className="flex-1 text-center font-mono"
          >
            {step.step}
          </span>
        ))}
      </div>
    </figure>
  );
}
