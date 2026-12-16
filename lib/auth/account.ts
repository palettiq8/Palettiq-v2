import "server-only";

import { cache } from "react";
import { redirect } from "next/navigation";
import type { User } from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/server";

const getAuthenticatedUser = cache(async (): Promise<User | null> => {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  return error ? null : user;
});

export async function requireAccountUser(userId: string): Promise<User> {
  const user = await getAuthenticatedUser();

  if (!user) {
    redirect("/");
  }

  if (user.id !== userId) {
    redirect(`/a/${user.id}`);
  }

  return user;
}
