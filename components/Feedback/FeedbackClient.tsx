"use client";

import { useSearchParams } from "next/navigation";

import { FeedbackForm } from "@/components/Feedback/FeedbackForm";

export function FeedbackClient() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type");

  return <FeedbackForm key={type ?? "default"} initialType={type ?? undefined} />;
}
