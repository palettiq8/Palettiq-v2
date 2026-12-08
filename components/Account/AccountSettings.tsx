"use client";

import { useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  Check,
  KeyRound,
  LogOut,
  Mail,
  Monitor,
  Moon,
  ShieldAlert,
  ShieldCheck,
  Sun,
  Trash2,
} from "lucide-react";
import { toast } from "sonner";
import { cn } from "cn";
import { useAuth } from "@/hooks/useAuth";
import { deleteAccount } from "@/app/actions/account";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface AccountSettingsProps {
  email: string | null;
  emailVerified: boolean;
}

const THEME_OPTIONS = [
  {
    value: "light",
    label: "Light",
    description: "Use a light appearance",
    icon: Sun,
  },
  {
    value: "dark",
    label: "Dark",
    description: "Use a dark appearance",
    icon: Moon,
  },
  {
    value: "system",
    label: "System",
    description: "Match your device settings",
    icon: Monitor,
  },
] as const;

const subscribeToNothing = () => () => {};
const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

export function AccountSettings({
  email,
  emailVerified,
}: AccountSettingsProps) {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { signOut } = useAuth();

  const mounted = useSyncExternalStore(
    subscribeToNothing,
    getClientSnapshot,
    getServerSnapshot,
  );
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleSignOut() {
    if (isSigningOut) return;

    setIsSigningOut(true);

    try {
      await signOut();
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Failed to sign out. Please try again.");
      setIsSigningOut(false);
    }
  }

  async function handleDeleteAccount() {
    if (isDeleting) return;

    setIsDeleting(true);

    try {
      const result = await deleteAccount();

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success("Your account has been deleted.");

      setTimeout(() => {
        window.location.replace("/");
      }, 1500);

      return;
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsDeleting(false);
      setDeleteOpen(false);
    }
  }

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Account */}
      <section className="space-y-4">
        <SectionHeader
          title="Account"
          description="Your account information and how you sign in."
        />

        <div className="overflow-hidden rounded-xl border bg-card">
          <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="flex min-w-0 items-start gap-3">
              <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
                <Mail className="size-4 text-muted-foreground" />
              </div>

              <div className="min-w-0 space-y-1">
                <p className="text-sm font-medium">Email address</p>
                <p className="break-all text-sm text-muted-foreground">
                  {email ?? "Unavailable"}
                </p>
              </div>
            </div>

            <span
              className={cn(
                "flex w-fit shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium",
                emailVerified
                  ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                  : "bg-amber-500/10 text-amber-600 dark:text-amber-400",
              )}
            >
              {emailVerified ? (
                <ShieldCheck className="size-3.5" />
              ) : (
                <ShieldAlert className="size-3.5" />
              )}
              {emailVerified ? "Verified" : "Not verified"}
            </span>
          </div>

          <Separator />

          <div className="flex items-start gap-3 p-5 sm:p-6">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
              <KeyRound className="size-4 text-muted-foreground" />
            </div>

            <div className="min-w-0 space-y-1">
              <p className="text-sm font-medium">Authentication method</p>
              <p className="text-sm text-muted-foreground">Magic link</p>
              <p className="text-xs text-muted-foreground">
                Sign in securely using a one-time link sent to your email
                address.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Appearance */}
      <section className="space-y-4">
        <SectionHeader
          title="Appearance"
          description="Customize how Palettiq looks on your device."
        />

        <div className="rounded-xl border bg-card p-5 sm:p-6">
          <div className="space-y-1">
            <p className="text-sm font-medium">Theme preference</p>
            <p className="text-sm text-muted-foreground">
              Select your preferred application appearance.
            </p>
          </div>

          <div
            role="group"
            aria-label="Theme preference"
            className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {THEME_OPTIONS.map((option) => {
              const Icon = option.icon;
              const isActive = mounted && theme === option.value;

              return (
                <button
                  key={option.value}
                  type="button"
                  disabled={!mounted}
                  onClick={() => setTheme(option.value)}
                  aria-pressed={isActive}
                  className={cn(
                    "relative flex min-h-28 flex-col items-start gap-3 rounded-xl border p-4 text-left transition-colors",
                    isActive
                      ? "border-primary bg-primary/5"
                      : "border-border hover:bg-muted/50",
                    !mounted && "cursor-wait opacity-60",
                  )}
                >
                  <div className="flex w-full items-center justify-between">
                    <Icon
                      className={cn(
                        "size-5",
                        isActive ? "text-primary" : "text-muted-foreground",
                      )}
                    />

                    {isActive && (
                      <span className="flex size-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                        <Check className="size-3" />
                      </span>
                    )}
                  </div>

                  <div className="space-y-0.5">
                    <p className="text-sm font-medium">{option.label}</p>
                    <p className="text-xs text-muted-foreground">
                      {option.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Session */}
      <section className="space-y-4">
        <SectionHeader
          title="Session"
          description="Manage your active session on this device."
        />

        <div className="flex flex-col gap-4 rounded-xl border bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
              <LogOut className="size-4 text-muted-foreground" />
            </div>

            <div className="min-w-0 space-y-1">
              <p className="text-sm font-medium">Sign out</p>
              <p className="text-sm text-muted-foreground">
                Sign out of this device. You can sign back in anytime.
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            className="w-full shrink-0 sm:w-auto"
            type="button"
            disabled={isSigningOut}
            onClick={() => void handleSignOut()}
          >
            <LogOut className="size-4" />
            {isSigningOut ? "Signing out..." : "Sign out"}
          </Button>
        </div>
      </section>

      {/* Danger zone */}
      <section className="space-y-4">
        <SectionHeader
          title="Delete account"
          description="Permanently remove your account and all associated data."
        />

        <div className="flex flex-col gap-4 rounded-xl border border-destructive/30 bg-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-destructive/10">
              <Trash2 className="size-4 text-destructive" />
            </div>

            <div className="min-w-0 space-y-1">
              <p className="text-sm font-medium">Delete your account</p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                This removes your profile, saved palettes, favorites, and
                projects. This action is permanent and cannot be undone.
              </p>
            </div>
          </div>

          <Button
            variant="destructive"
            className="w-full shrink-0 sm:w-auto"
            type="button"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="size-4" />
            Delete account
          </Button>
        </div>
      </section>

      <AlertDialog
        open={deleteOpen}
        onOpenChange={(open) => {
          if (!isDeleting) setDeleteOpen(open);
        }}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogMedia className="bg-destructive/10 text-destructive">
              <Trash2 />
            </AlertDialogMedia>

            <AlertDialogTitle>Delete your account?</AlertDialogTitle>

            <AlertDialogDescription>
              This permanently deletes your account along with your saved
              palettes, favorites, and projects. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>

            <AlertDialogAction
              variant="destructive"
              disabled={isDeleting}
              onClick={(event) => {
                event.preventDefault();
                void handleDeleteAccount();
              }}
            >
              {isDeleting ? "Deleting..." : "Delete account"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

interface SectionHeaderProps {
  title: string;
  description: string;
}

function SectionHeader({ title, description }: SectionHeaderProps) {
  return (
    <div className="space-y-1">
      <h2 className="text-base font-semibold tracking-tight">{title}</h2>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
