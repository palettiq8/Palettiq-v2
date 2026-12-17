
"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import type { Session } from "@supabase/supabase-js";

import { createClient } from "@/lib/supabase/client";
import {
  clearUserScopedQueries,
  shouldClearUserScopedQueries,
} from "@/lib/query-keys";
import { QueryAuthContext, type QueryUserId } from "./QueryAuthContext";

interface QueryProviderProps {
  children: React.ReactNode;
}

export default function QueryProvider({ children }: QueryProviderProps) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 1000 * 60 * 5,
            refetchOnWindowFocus: false,
            retry: 1,
          },
        },
      }),
  );

  const [userId, setUserId] = useState<QueryUserId>(undefined);
  const previousUserIdRef = useRef<string | null | undefined>(undefined);

  useEffect(() => {
    const supabase = createClient();
    let active = true;
    let authEventReceived = false;

    const applyAuthSession = (
      event: string,
      session: Session | null,
      applyCacheRule: boolean,
    ) => {
      const nextUserId =
        event === "SIGNED_OUT" ? null : (session?.user?.id ?? null);

      if (
        applyCacheRule &&
        shouldClearUserScopedQueries(
          event,
          previousUserIdRef.current,
          nextUserId,
        )
      ) {
        clearUserScopedQueries(queryClient);
      }

      previousUserIdRef.current = nextUserId;

      if (active) {
        setUserId(nextUserId);
      }
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, session) => {
      authEventReceived = true;
      applyAuthSession(event, session, true);
    });

    void supabase.auth
      .getSession()
      .then(({ data: { session } }) => {
        if (!active || authEventReceived) return;

        applyAuthSession("INITIAL_SESSION", session, false);
      })
      .catch(() => {
        if (!active || authEventReceived) return;

        applyAuthSession("INITIAL_SESSION", null, false);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [queryClient]);

  return (
    <QueryClientProvider client={queryClient}>
      <QueryAuthContext.Provider value={userId}>
        {children}
      </QueryAuthContext.Provider>
    </QueryClientProvider>
  );
}
