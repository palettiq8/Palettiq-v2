"use client";

import { Dices, Loader2, Shuffle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { getRandomPaletteAction } from "@/app/actions/palettes";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Palette } from "@/lib/types";
import type {
  ColorMapping,
  ColorRole,
  MappedColorOrigin,
  RoleSources,
  TemplateType,
  ThemeMode,
  ViewportSize,
  VisualizerColorInput,
} from "@/lib/visualizer/types";

import { ColorMappingPanel } from "./Controls/ColorMappingPanel";
import { TemplateSelector } from "./Controls/TemplateSelector";
import { ThemeSelector } from "./Controls/ThemeSelector";
import { ViewportSelector } from "./Controls/ViewportSelector";

interface VisualizerSidebarProps {
  className?: string;
  paletteId: number;
  colors: ColorMapping;
  sources: RoleSources;
  origins: Record<ColorRole, MappedColorOrigin>;
  paletteColors: VisualizerColorInput[];
  hasManual: boolean;
  template: TemplateType;
  theme: ThemeMode;
  viewport: ViewportSize;
  onChangeRole: (role: ColorRole, hex: string) => void;
  onResetRole: (role: ColorRole) => void;
  onResetAll: () => void;
  onShuffleColors: () => void;
  onPaletteChange: (palette: Palette) => void;
  onTemplateChange: (template: TemplateType) => void;
  onThemeChange: (theme: ThemeMode) => void;
  onViewportChange: (viewport: ViewportSize) => void;
}

export function VisualizerSidebar({
  className,
  paletteId,
  colors,
  sources,
  origins,
  paletteColors,
  hasManual,
  template,
  theme,
  viewport,
  onChangeRole,
  onResetRole,
  onResetAll,
  onShuffleColors,
  onPaletteChange,
  onTemplateChange,
  onThemeChange,
  onViewportChange,
}: VisualizerSidebarProps) {
  const [isLoadingRandom, setIsLoadingRandom] = useState(false);
  const canShuffle =
    paletteColors.filter((color) => Boolean(color.hex)).length > 1;

  async function handleRandomPalette() {
    if (isLoadingRandom) return;

    setIsLoadingRandom(true);

    try {
      const palette = await getRandomPaletteAction(paletteId);

      if (!palette) {
        toast("No other published palette is available.");
        return;
      }

      if (palette.id === paletteId) {
        toast("You are viewing the only published palette.");
        return;
      }

      onPaletteChange(palette);
    } catch {
      toast.error("Could not load a random palette. Try again.");
    } finally {
      setIsLoadingRandom(false);
    }
  }

  return (
    <aside
      className={`h-[70vh] w-full shrink-0 border-b bg-background lg:h-full lg:w-72 lg:border-b-0 lg:border-r ${className ?? ""}`}
    >
      <ScrollArea className="h-full">
        <div className="space-y-5 p-4">
          <section className="flex items-center space-x-4">
            <h2 className="text-xs font-semibold">Palette</h2>

            <div className="flex h-7 w-full overflow-hidden rounded-full border border-border/60">
              {paletteColors.map((color) => (
                <span
                  key={color.id}
                  className="flex-1"
                  style={{ backgroundColor: color.hex ?? "transparent" }}
                  title={color.hex ?? undefined}
                />
              ))}
            </div>
          </section>

          <div className="grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              className="w-full gap-1.5 px-2"
              disabled={!canShuffle}
              onClick={onShuffleColors}
              title="Shuffle primary, secondary, and accent colors"
            >
              <Shuffle className="size-4" />
              Shuffle
            </Button>

            <Button
              variant="outline"
              className="w-full gap-1.5 px-2"
              disabled={isLoadingRandom}
              onClick={handleRandomPalette}
              aria-busy={isLoadingRandom}
              aria-label="Load a random published palette"
              title="Load a random published palette"
            >
              {isLoadingRandom ? (
                <Loader2 className="size-4 animate-spin" />
              ) : (
                <Dices className="size-4" />
              )}
              {isLoadingRandom ? "Loading" : "Random"}
            </Button>
          </div>

          <ColorMappingPanel
            colors={colors}
            sources={sources}
            origins={origins}
            paletteColors={paletteColors}
            hasManual={hasManual}
            onChangeRole={onChangeRole}
            onResetRole={onResetRole}
            onResetAll={onResetAll}
          />

          <p className="text-xs leading-relaxed text-muted-foreground">
            Select a role to override its color. Roles marked Auto follow the
            palette automatically.
          </p>

          <TemplateSelector value={template} onChange={onTemplateChange} />

          <ThemeSelector value={theme} onChange={onThemeChange} />

          <p className="text-xs leading-relaxed text-muted-foreground">
            Custom overrides apply to both Light and Dark themes.
          </p>

          {template !== "mobile" && (
            <ViewportSelector value={viewport} onChange={onViewportChange} />
          )}
        </div>
      </ScrollArea>
    </aside>
  );
}
