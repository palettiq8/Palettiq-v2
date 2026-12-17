"use client";

import { useRef, useState } from "react";

import { getRandomPalettePoolAction } from "@/app/actions/palettes";
import type { VisualizerPalette } from "@/lib/types";
import { getPaletteVisualizeHref } from "@/lib/utils/palette-route";

import { usePaletteVisualizer } from "@/hooks/usePaletteVisualizer";
import { VisualizerHeader } from "./VisualizerHeader";
import { VisualizerPreview } from "./VisualizerPreview";
import { VisualizerSidebar } from "./VisualizerSidebar";

interface PaletteVisualizerProps {
  palette: VisualizerPalette;
  initialRandomPalettes?: VisualizerPalette[];
}

interface PaletteHistory {
  past: VisualizerPalette[];
  present: VisualizerPalette;
  future: VisualizerPalette[];
}

const MAX_PALETTE_HISTORY = 30;
const RANDOM_POOL_SIZE = 8;

function isDifferentPalette(
  candidate: VisualizerPalette,
  palette: VisualizerPalette,
) {
  return candidate.id !== palette.id;
}

export function PaletteVisualizer({
  palette,
  initialRandomPalettes = [],
}: PaletteVisualizerProps) {
  const [paletteHistory, setPaletteHistory] = useState<PaletteHistory>({
    past: [],
    present: palette,
    future: [],
  });
  const [randomPool, setRandomPool] = useState<VisualizerPalette[]>(() =>
    initialRandomPalettes.filter((candidate) =>
      isDifferentPalette(candidate, palette),
    ),
  );
  const isRefilling = useRef(false);

  const activePalette = paletteHistory.present;
  const visualizer = usePaletteVisualizer(activePalette);

  function syncUrl(nextPalette: VisualizerPalette) {
    const slug = nextPalette.identity?.slug;

    if (!slug) return;

    window.history.replaceState(
      window.history.state,
      "",
      getPaletteVisualizeHref(nextPalette.id, slug),
    );
    document.title = `${nextPalette.identity?.name ?? "Palette"} Palette Visualizer | Palettiq`;
  }

  function refillRandomPool(excludePaletteId: number) {
    if (isRefilling.current) return;

    isRefilling.current = true;

    getRandomPalettePoolAction(RANDOM_POOL_SIZE, excludePaletteId)
      .then((palettes) => {
        setRandomPool((current) => {
          const ids = new Set(current.map((item) => item.id));

          return [
            ...current,
            ...palettes.filter(
              (item) => item.id !== excludePaletteId && !ids.has(item.id),
            ),
          ].slice(0, RANDOM_POOL_SIZE * 2);
        });
      })
      .catch(() => {
        // Keep the current pool; the next click can retry the refill.
      })
      .finally(() => {
        isRefilling.current = false;
      });
  }

  function handleRandomPalette() {
    const candidates = randomPool.filter(
      (candidate) => candidate.id !== activePalette.id,
    );

    if (candidates.length === 0) return;

    const nextPalette =
      candidates[Math.floor(Math.random() * candidates.length)];

    visualizer.resetForPalette();
    setRandomPool((current) =>
      current.filter((item) => item.id !== nextPalette.id),
    );
    setPaletteHistory((current) => ({
      past: [...current.past, current.present].slice(-MAX_PALETTE_HISTORY),
      present: nextPalette,
      future: [],
    }));
    syncUrl(nextPalette);
    refillRandomPool(nextPalette.id);
  }

  function undoPalette() {
    if (paletteHistory.past.length === 0) return;

    const previous = paletteHistory.past[paletteHistory.past.length - 1];

    if (previous.id !== activePalette.id) {
      visualizer.resetForPalette();
    }

    setPaletteHistory({
      past: paletteHistory.past.slice(0, -1),
      present: previous,
      future: [paletteHistory.present, ...paletteHistory.future],
    });
    syncUrl(previous);
  }

  function redoPalette() {
    if (paletteHistory.future.length === 0) return;

    const next = paletteHistory.future[0];

    if (next.id !== activePalette.id) {
      visualizer.resetForPalette();
    }

    setPaletteHistory({
      past: [...paletteHistory.past, paletteHistory.present],
      present: next,
      future: paletteHistory.future.slice(1),
    });
    syncUrl(next);
  }

  return (
    <PaletteVisualizerSession
      palette={activePalette}
      visualizer={visualizer}
      canRandomPalette={randomPool.some(
        (candidate) => candidate.id !== activePalette.id,
      )}
      canUndoPalette={paletteHistory.past.length > 0}
      canRedoPalette={paletteHistory.future.length > 0}
      onRandomPalette={handleRandomPalette}
      onUndoPalette={undoPalette}
      onRedoPalette={redoPalette}
    />
  );
}

interface PaletteVisualizerSessionProps {
  palette: VisualizerPalette;
  visualizer: ReturnType<typeof usePaletteVisualizer>;
  canRandomPalette: boolean;
  canUndoPalette: boolean;
  canRedoPalette: boolean;
  onRandomPalette: () => void;
  onUndoPalette: () => void;
  onRedoPalette: () => void;
}

function PaletteVisualizerSession({
  palette,
  visualizer,
  canRandomPalette,
  canUndoPalette,
  canRedoPalette,
  onRandomPalette,
  onUndoPalette,
  onRedoPalette,
}: PaletteVisualizerSessionProps) {
  const [controlsOpen, setControlsOpen] = useState(false);

  function handleUndo() {
    if (visualizer.canUndo) {
      visualizer.undo();
      return;
    }

    onUndoPalette();
  }

  function handleRedo() {
    if (visualizer.canRedo) {
      visualizer.redo();
      return;
    }

    onRedoPalette();
  }

  return (
    <div className="flex h-svh flex-col overflow-hidden bg-muted/20">
      <VisualizerHeader
        palette={palette}
        canUndo={visualizer.canUndo || canUndoPalette}
        canRedo={visualizer.canRedo || canRedoPalette}
        onUndo={handleUndo}
        onRedo={handleRedo}
        canReset={visualizer.hasChanges}
        onReset={visualizer.resetVisualizer}
        controlsOpen={controlsOpen}
        onToggleControls={() => setControlsOpen((open) => !open)}
      />

      <div className="flex min-h-0 flex-1 flex-col overflow-hidden lg:flex-row">
        <VisualizerSidebar
          className={`${controlsOpen ? "block" : "hidden"} lg:block`}
          colors={visualizer.colors}
          sources={visualizer.sources}
          origins={visualizer.origins}
          paletteColors={visualizer.paletteColors}
          hasManual={visualizer.hasManual}
          template={visualizer.template}
          theme={visualizer.theme}
          viewport={visualizer.viewport}
          onChangeRole={visualizer.setRoleColor}
          onResetRole={visualizer.resetRole}
          onResetAll={visualizer.resetAll}
          onShuffleColors={visualizer.shuffleColors}
          canRandomPalette={canRandomPalette}
          onRandomPalette={onRandomPalette}
          onTemplateChange={visualizer.setTemplate}
          onThemeChange={visualizer.setTheme}
          onViewportChange={visualizer.setViewport}
        />

        <VisualizerPreview
          colors={visualizer.colors}
          template={visualizer.template}
          theme={visualizer.theme}
          viewport={visualizer.viewport}
        />
      </div>
    </div>
  );
}
