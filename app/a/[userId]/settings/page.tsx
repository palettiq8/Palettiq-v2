import { Suspense } from "react";
import { connection } from "next/server";

import { createClient } from "@/lib/supabase/server";
import { AccountSettings } from "@/components/Account/AccountSettings";
import { Skeleton } from "@/components/ui/skeleton";

export default function SettingsPage() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Settings</h1>

        <p className="mt-1 text-sm text-muted-foreground">
          Manage your account security and application appearance.
        </p>
      </div>

      <Suspense fallback={<SettingsSkeleton />}>
        <SettingsContent />
      </Suspense>
    </div>
  );
}

async function SettingsContent() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <AccountSettings
      email={user?.email ?? null}
      emailVerified={Boolean(user?.email_confirmed_at)}
    />
  );
}

function SettingsSkeleton() {
  return (
    <div className="space-y-6 sm:space-y-8">
      {Array.from({ length: 3 }).map((_, index) => (
        <div key={index} className="space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-4 w-28 rounded-full" />
            <Skeleton className="h-3 w-56 rounded-full" />
          </div>

          <Skeleton className="h-28 w-full rounded-xl border bg-muted/50" />
        </div>
      ))}
    </div>
  );
}