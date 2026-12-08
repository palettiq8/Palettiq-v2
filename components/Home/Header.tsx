"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  BookmarkIcon,
  EllipsisVertical,
  LogOutIcon,
  MessageSquareWarning,
  Monitor,
  Moon,
  Palette,
  Settings,
  SlidersHorizontal,
  StarIcon,
  Sun,
  User2Icon,
} from "lucide-react";
import { useTheme } from "next-themes";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/hooks/useAuth";
import { useAuthDialogStore } from "@/store/useAuthDialogStore";
import { useFiltersDrawerStore } from "@/store/useFiltersDrawerStore";
import SavePalettesDialog from "@/components/Auth/SavePalettesDialog";
import { ThemeToggle } from "../ThemeToggle";
import {
  HeaderSearch,
  HeaderFilters,
  arePaletteControlsHidden,
} from "./HeaderNavigation";

export default function Header() {
  const { user, isAuthenticated, isLoading, signOut } = useAuth();
  const router = useRouter();

  return (
    <Suspense fallback={null}>
      <header className="sticky top-0 z-50 flex h-14 w-full shrink-0 items-center gap-2 border-b bg-background/80 px-3 backdrop-blur-xl sm:px-4">
        <div className="flex shrink-0 items-center gap-2">
          <Link href={"/"}>
            <Image
              src="/logo.svg"
              alt="Palettiq Logo"
              width={32}
              height={32}
              priority
            />
          </Link>

          {!isLoading && isAuthenticated && user && (
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar>
                      <AvatarImage
                        src={user.user_metadata?.avatar_url ?? ""}
                        alt="Profile"
                      />
                      <AvatarFallback>
                        {user.email?.charAt(0).toUpperCase() ?? "U"}
                      </AvatarFallback>
                    </Avatar>
                  </Button>
                }
              />

              <DropdownMenuContent align="start" className="w-56">
                <DropdownMenuGroup>
                  <DropdownMenuItem
                    disabled={!user}
                    render={<Link href={user ? `/a/${user.id}` : "#"} />}
                  >
                    <User2Icon />
                    Account
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    render={<Link href={user ? `/a/${user.id}/saved` : "#"} />}
                  >
                    <BookmarkIcon />
                    Saved
                  </DropdownMenuItem>

                  <DropdownMenuItem
                    render={
                      <Link href={user ? `/a/${user.id}/favorites` : "#"} />
                    }
                  >
                    <StarIcon />
                    Favorites
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    render={
                      <Link href={user ? `/a/${user.id}/settings` : "#"} />
                    }
                  >
                    <Settings />
                    Settings
                  </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  variant="destructive"
                  onClick={() => {
                    void signOut()
                      .then(() => {
                        router.push("/");
                        router.refresh();
                      })
                      .catch(() => {
                        toast.error("Failed to sign out. Please try again.");
                      });
                  }}
                >
                  <LogOutIcon />
                  Sign Out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>

        <div className="min-w-0 flex-1">
          <HeaderSearch />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <Link href={"/"} className="hidden xl:inline-flex">
            <Button variant={"ghost"}>Palettes</Button>
          </Link>

          <div className="hidden lg:inline-flex">
            <ThemeToggle />
          </div>

          <Button
            size={"icon"}
            variant={"outline"}
            aria-label="Feedback"
            className="hidden md:inline-flex"
          >
            <MessageSquareWarning />
          </Button>

          {!isLoading && !isAuthenticated && (
            <div className="hidden sm:inline-flex">
              <SavePalettesDialog />
            </div>
          )}

          <div className="hidden min-[480px]:inline-flex">
            <HeaderFilters />
          </div>

          <div className="xl:hidden">
            <MoreMenu isLoading={isLoading} isAuthenticated={isAuthenticated} />
          </div>
        </div>
      </header>
    </Suspense>
  );
}

function MoreMenu({
  isLoading,
  isAuthenticated,
}: {
  isLoading: boolean;
  isAuthenticated: boolean;
}) {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  const openAuthDialog = useAuthDialogStore((state) => state.openAuthDialog);
  const openFiltersDrawer = useFiltersDrawerStore(
    (state) => state.openFiltersDrawer,
  );

  const showFilters = !arePaletteControlsHidden(pathname);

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

      <DropdownMenuContent align="end" className="w-56">
        <DropdownMenuGroup>
          <DropdownMenuItem className="xl:hidden" render={<Link href={"/"} />}>
            <Palette />
            Palettes
          </DropdownMenuItem>

          <DropdownMenuItem className="lg:hidden" onClick={toggleTheme}>
            <ThemeIcon />
            Appearance
          </DropdownMenuItem>

          <DropdownMenuItem className="md:hidden">
            <MessageSquareWarning />
            Feedback
          </DropdownMenuItem>

          {!isLoading && !isAuthenticated && (
            <DropdownMenuItem className="sm:hidden" onClick={openAuthDialog}>
              <User2Icon />
              Login
            </DropdownMenuItem>
          )}

          {showFilters && (
            <DropdownMenuItem
              className="min-[480px]:hidden"
              onClick={openFiltersDrawer}
            >
              <SlidersHorizontal />
              Filters
            </DropdownMenuItem>
          )}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
