"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  EllipsisVertical,
  Monitor,
  Moon,
  Redo2,
  RotateCcw,
  SlidersHorizontal,
  Sun,
  Undo2,
  View,
} from "lucide-react";
import { useTheme } from "next-themes";

import { Badge } from "../ui/badge";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import type { VisualizerPalette } from "@/lib/types";
import { getPaletteHref } from "@/lib/utils/palette-route";

interface VisualizerHeaderProps {
  palette: VisualizerPalette;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  canReset: boolean;
  onReset: () => void;
  controlsOpen: boolean;
  onToggleControls: () => void;
}

export function VisualizerHeader({
  palette,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  canReset,
  onReset,
  controlsOpen,
  onToggleControls,
}: VisualizerHeaderProps) {
  const paletteHref = getPaletteHref(palette.id, palette.identity?.slug ?? "");
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const router = useRouter();

  function handleBack() {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
      return;
    }

    router.push(paletteHref);
  }

  return (
    <header className="flex h-14 shrink-0 items-center justify-between gap-2 border-b bg-background px-2 sm:gap-3 sm:px-4">
      <div className="flex min-w-0 items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          aria-label="Go back"
          title="Go back"
          onClick={handleBack}
        >
          <ArrowLeft />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="lg:hidden"
          aria-label={controlsOpen ? "Hide controls" : "Show controls"}
          aria-expanded={controlsOpen}
          title="Controls"
          onClick={onToggleControls}
        >
          <SlidersHorizontal />
        </Button>

        <Link href={"/"}>
          <span className="hidden text-sm font-semibold md:inline">
            Palettiq
          </span>
        </Link>
        <span className="hidden text-muted-foreground md:inline">/</span>

        <span className="truncate text-sm font-medium">
          {palette.identity?.name ?? "Untitled palette"}
        </span>

        <Badge
          variant={"secondary"}
          className="hidden text-muted-foreground sm:inline-flex"
        >
          Visualizer
        </Badge>
      </div>

      <div className="flex shrink-0 items-center gap-1.5">
        <div className="hidden sm:inline-flex">
          <ThemeToggle />
        </div>

        <Button
          variant="outline"
          size="icon"
          disabled={!canUndo}
          onClick={onUndo}
          aria-label="Undo"
          title="Undo"
        >
          <Undo2 />
        </Button>

        <Button
          variant="outline"
          size="icon"
          disabled={!canRedo}
          onClick={onRedo}
          aria-label="Redo"
          title="Redo"
        >
          <Redo2 />
        </Button>

        <Button
          variant="outline"
          className="hidden sm:inline-flex"
          disabled={!canReset}
          onClick={() => setConfirmResetOpen(true)}
          aria-label="Reset visualizer"
          title="Reset visualizer"
        >
          <RotateCcw />
          <span className="hidden md:inline">Reset</span>
        </Button>

        <Button
          variant="outline"
          className="hidden sm:inline-flex"
          nativeButton={false}
          aria-label="View details"
          title="View details"
          render={<Link href={paletteHref} />}
        >
          <View />
          <span className="hidden md:inline">View details</span>
        </Button>

        <div className="sm:hidden">
          <MobileActions
            canReset={canReset}
            paletteHref={paletteHref}
            onReset={() => setConfirmResetOpen(true)}
          />
        </div>
      </div>

      <AlertDialog open={confirmResetOpen} onOpenChange={setConfirmResetOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset visualizer?</AlertDialogTitle>

            <AlertDialogDescription>
              This restores the automatic color mapping and the default
              template, theme, and viewport. Your manual overrides will be
              removed.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>

            <AlertDialogAction
              onClick={() => {
                onReset();
                setConfirmResetOpen(false);
              }}
            >
              Reset
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </header>
  );
}

function MobileActions({
  canReset,
  paletteHref,
  onReset,
}: {
  canReset: boolean;
  paletteHref: string;
  onReset: () => void;
}) {
  const { theme, setTheme } = useTheme();

  const ThemeIcon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;

  const toggleTheme = () => {
    setTheme(
      theme === "light" ? "dark" : theme === "dark" ? "system" : "light",
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button variant="outline" size="icon" aria-label="More options">
            <EllipsisVertical />
          </Button>
        }
      />

      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={toggleTheme}>
            <ThemeIcon />
            Appearance
          </DropdownMenuItem>

          <DropdownMenuItem disabled={!canReset} onClick={onReset}>
            <RotateCcw />
            Reset
          </DropdownMenuItem>

          <DropdownMenuItem render={<Link href={paletteHref} />}>
            <View />
            View details
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
