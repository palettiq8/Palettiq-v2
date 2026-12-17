"use client";

import { useMemo, useReducer, useState } from "react";

import type { VisualizerPalette } from "@/lib/types";
import type {
  ColorMapping,
  ColorRole,
  RoleSources,
  TemplateType,
  ThemeMode,
  ViewportSize,
  VisualizerColorInput,
} from "@/lib/visualizer/types";
import { COLOR_ROLES } from "@/lib/visualizer/types";
import { mapPaletteToRoles } from "@/lib/visualizer/color-mapping";
import {
  createInitialHistory,
  DEFAULT_TEMPLATE,
  DEFAULT_THEME,
  reducer,
} from "@/lib/visualizer/history";

const DEFAULT_VIEWPORT: ViewportSize = "desktop";

export function usePaletteVisualizer(palette: VisualizerPalette) {
  const [history, dispatch] = useReducer(
    reducer,
    undefined,
    createInitialHistory,
  );

  // Viewport is a preview setting, not an undoable design change.
  const [viewport, setViewport] = useState<ViewportSize>(DEFAULT_VIEWPORT);

  const { overrides, template, theme } = history.present;

  const paletteColors = useMemo<VisualizerColorInput[]>(
    () =>
      palette.colors.map((color) => ({
        id: color.id,
        hex: color.hex,
        name: color.name,
      })),
    [palette.colors],
  );

  const autoMapping = useMemo(
    () => mapPaletteToRoles(paletteColors, template, theme),
    [paletteColors, template, theme],
  );

  const colors = useMemo<ColorMapping>(
    () => ({ ...autoMapping.colors, ...overrides }),
    [autoMapping.colors, overrides],
  );

  const sources = useMemo<RoleSources>(() => {
    const next = { ...autoMapping.sources };

    for (const role of COLOR_ROLES) {
      if (overrides[role]) {
        next[role] = "manual";
      }
    }

    return next;
  }, [autoMapping.sources, overrides]);

  function shuffleColors() {
    const pool = paletteColors
      .map((color) => color.hex)
      .filter((hex): hex is string => Boolean(hex));

    if (pool.length < 2) return;

    const shuffled = [...pool];

    for (let index = shuffled.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffled[index], shuffled[swapIndex]] = [
        shuffled[swapIndex],
        shuffled[index],
      ];
    }

    const roles: ColorRole[] = ["primary", "secondary", "accent"];
    const next: Partial<ColorMapping> = {};

    for (const [index, role] of roles.entries()) {
      next[role] = shuffled[index % shuffled.length];
    }

    if (roles.every((role) => next[role] === colors[role])) {
      next.primary = shuffled[1] ?? shuffled[0];
      next.secondary = shuffled[2] ?? shuffled[0];
      next.accent = shuffled[0];
    }

    dispatch({ type: "setRoleColors", colors: next });
  }

  const hasManual = Object.keys(overrides).length > 0;
  const canUndo = history.past.length > 0;
  const canRedo = history.future.length > 0;
  const hasChanges =
    hasManual ||
    template !== DEFAULT_TEMPLATE ||
    theme !== DEFAULT_THEME ||
    viewport !== DEFAULT_VIEWPORT;

  return {
    template,
    theme,
    viewport,
    paletteColors,
    colors,
    sources,
    origins: autoMapping.origins,
    hasManual,
    canUndo,
    canRedo,
    hasChanges,
    setTemplate: (value: TemplateType) =>
      dispatch({ type: "setTemplate", template: value }),
    setTheme: (value: ThemeMode) =>
      dispatch({ type: "setTheme", theme: value }),
    setViewport,
    setRoleColor: (role: ColorRole, hex: string) =>
      dispatch({ type: "setRoleColor", role, hex }),
    shuffleColors,
    resetRole: (role: ColorRole) => dispatch({ type: "resetRole", role }),
    resetAll: () => dispatch({ type: "resetAllOverrides" }),
    resetForPalette: () => dispatch({ type: "resetForPalette" }),
    undo: () => dispatch({ type: "undo" }),
    redo: () => dispatch({ type: "redo" }),
    resetVisualizer: () => {
      dispatch({ type: "resetToDefaults" });
      setViewport(DEFAULT_VIEWPORT);
    },
  };
}
