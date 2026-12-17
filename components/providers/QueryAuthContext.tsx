"use client";

import { createContext, useContext } from "react";

export type QueryUserId = string | null | undefined;

export const QueryAuthContext = createContext<QueryUserId>(undefined);

export function useQueryUserId(): QueryUserId {
  return useContext(QueryAuthContext);
}
