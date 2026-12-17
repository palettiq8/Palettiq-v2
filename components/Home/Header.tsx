"use client";

import { Suspense, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  BookmarkIcon,
  Eye,
  LogOutIcon,
  Menu,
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
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useAuth } from "@/hooks/useAuth";
import { useLandingHomeLinkReset } from "@/hooks/useLandingHomeLinkReset";
import { useAuthDialogStore } from "@/store/useAuthDialogStore";
import { useFiltersDrawerStore } from "@/store/useFiltersDrawerStore";
import SavePalettesDialog from "@/components/Auth/SavePalettesDialog";
import { ThemeToggle } from "../ThemeToggle";
import {
  HeaderSearch,
  HeaderFilters,
  arePaletteControlsHidden,
} from "./HeaderNavigation";

const menuRowClassName =
  "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-foreground transition-colors hover:bg-muted";

export default function Header() {
  const { user, isAuthenticated, isLoading, signOut } = useAuth();
  const router = useRouter();
  const handleHomeLinkClick = useLandingHomeLinkReset();

  return (
    <Suspense fallback={null}>
      <header className="sticky top-0 z-50 flex h-14 w-full shrink-0 items-center gap-2 border-b bg-background/80 px-3 backdrop-blur-xl sm:px-4">
        <div className="flex shrink-0 items-center gap-2">
          <Link href={"/"} onClick={handleHomeLinkClick}>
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
                        handleHomeLinkClick();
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
          <Button
            variant={"ghost"}
            nativeButton={false}
            className="hidden xl:inline-flex"
            render={<Link href={"/"} onClick={handleHomeLinkClick} />}
          >
            Palettes
          </Button>

          <Button
            variant={"ghost"}
            nativeButton={false}
            className="hidden xl:inline-flex"
            render={<Link href={"/visualizer"} />}
          >
            Visualizer
          </Button>

          <div className="hidden lg:inline-flex">
            <ThemeToggle />
          </div>

          <Button
            size={"icon"}
            variant={"outline"}
            aria-label="Feedback"
            nativeButton={false}
            className="hidden md:inline-flex"
            render={<Link href="/feedback" />}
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
            <MobileMenu
              user={user}
              isLoading={isLoading}
              isAuthenticated={isAuthenticated}
            />
          </div>
        </div>
      </header>
    </Suspense>
  );
}

function MobileMenu({
  user,
  isLoading,
  isAuthenticated,
}: {
  user: ReturnType<typeof useAuth>["user"];
  isLoading: boolean;
  isAuthenticated: boolean;
}) {
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  const [open, setOpen] = useState(false);

  const handleHomeLinkClick = useLandingHomeLinkReset();
  const openAuthDialog = useAuthDialogStore((state) => state.openAuthDialog);
  const openFiltersDrawer = useFiltersDrawerStore(
    (state) => state.openFiltersDrawer,
  );

  const showFilters = !arePaletteControlsHidden(pathname);

  const ThemeIcon = theme === "dark" ? Moon : theme === "light" ? Sun : Monitor;

  const themeLabel =
    theme === "dark" ? "Dark" : theme === "light" ? "Light" : "System";

  const toggleTheme = () => {
    setTheme(
      theme === "light" ? "dark" : theme === "dark" ? "system" : "light",
    );
  };

  const closeMenu = () => setOpen(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button variant="outline" size="icon" aria-label="Open menu">
            <Menu />
          </Button>
        }
      />

      <SheetContent
        side="right"
        className="data-[side=right]:w-full sm:data-[side=right]:w-80"
      >
        <SheetHeader className="border-b px-5 py-4">
          <SheetTitle>Menu</SheetTitle>
        </SheetHeader>

        <nav className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto p-3">
          <Link
            href="/"
            onClick={(event) => {
              handleHomeLinkClick(event);
              closeMenu();
            }}
            className={menuRowClassName}
          >
            <Palette className="size-4 shrink-0" />
            <span className="flex-1">Palettes</span>
          </Link>

          <Link
            href="/visualizer"
            onClick={closeMenu}
            className={menuRowClassName}
          >
            <Eye className="size-4 shrink-0" />
            <span className="flex-1">Visualizer</span>
          </Link>

          <button
            type="button"
            onClick={toggleTheme}
            className={menuRowClassName}
          >
            <ThemeIcon className="size-4 shrink-0" />
            <span className="flex-1">Appearance</span>
            <span className="text-xs font-normal text-muted-foreground">
              {themeLabel}
            </span>
          </button>

          <Link
            href="/feedback"
            onClick={closeMenu}
            className={menuRowClassName}
          >
            <MessageSquareWarning className="size-4 shrink-0" />
            <span className="flex-1">Feedback</span>
          </Link>

          {showFilters && (
            <button
              type="button"
              onClick={() => {
                closeMenu();
                openFiltersDrawer();
              }}
              className={menuRowClassName}
            >
              <SlidersHorizontal className="size-4 shrink-0" />
              <span className="flex-1">Filters</span>
            </button>
          )}
        </nav>

        {!isLoading && (
          <SheetFooter className="border-t p-4">
            {isAuthenticated && user ? (
              <Button
                nativeButton={false}
                render={<Link href={`/a/${user.id}`} onClick={closeMenu} />}
              >
                <User2Icon />
                Account
              </Button>
            ) : (
              <Button
                onClick={() => {
                  closeMenu();
                  openAuthDialog();
                }}
              >
                <User2Icon />
                Login
              </Button>
            )}
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}
