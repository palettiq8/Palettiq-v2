import type { Metadata } from "next";
import { Suspense } from "react";

import { FeedbackClient } from "@/components/Feedback/FeedbackClient";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Feedback",
  description:
    "Share your thoughts, report a bug, or request a feature to help us improve Palettiq.",
  alternates: {
    canonical: "https://www.palettiq.net/feedback",
  },
};

export default function FeedbackPage() {
  return (
    <Suspense fallback={<FeedbackSkeleton />}>
      <FeedbackClient />
    </Suspense>
  );
}

function FeedbackSkeleton() {
  return (
    <div className="mx-auto w-full max-w-2xl space-y-6 px-4 py-8 sm:space-y-8">
      <div className="space-y-2">
        <Skeleton className="h-6 w-32 rounded-full" />
        <Skeleton className="h-4 w-72 max-w-full rounded-full" />
      </div>

      <div className="space-y-4">
        <Skeleton className="h-4 w-64 max-w-full rounded-full" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    </div>
  );
}
