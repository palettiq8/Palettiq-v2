"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { createClient } from "@/lib/supabase/client";

export function AuthSessionHandler() {
  const router = useRouter();

  useEffect(() => {
    const hash = window.location.hash;

    if (!hash || !hash.includes("access_token")) return;

    const params = new URLSearchParams(hash.replace(/^#/, ""));
    const accessToken = params.get("access_token");
    const refreshToken = params.get("refresh_token");

    if (!accessToken || !refreshToken) return;

    const errorCode = params.get("error_code");

    if (errorCode) {
      window.history.replaceState(null, "", window.location.pathname);
      router.replace(`/?authError=${errorCode}`);
      return;
    }

    const supabase = createClient();

    void supabase.auth
      .setSession({ access_token: accessToken, refresh_token: refreshToken })
      .then(({ error }) => {
        window.history.replaceState(null, "", window.location.pathname);

        if (error) {
          console.error("Auth session error:", error.message);
          router.replace("/?authError=verification_failed");
          return;
        }

        router.replace(window.location.pathname);
        router.refresh();
      });
  }, [router]);

  return null;
}
