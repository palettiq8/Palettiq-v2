import { Skeleton } from "@/components/ui/skeleton";

export function PaletteDetailsSkeleton() {
  return (
    <main className="mx-auto w-full max-w-7xl space-y-12 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
      {/* Palette Hero */}
      <section className="space-y-6">
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Palette Preview */}
          <div className="space-y-4">
            <div className="overflow-hidden rounded-xl border">
              <div className="grid h-64 grid-cols-5 sm:h-80">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Skeleton key={index} className="rounded-none" />
                ))}
              </div>

              <div className="flex items-center justify-between p-4">
                <Skeleton className="h-4 w-24 rounded" />
                <div className="flex gap-2">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Skeleton key={index} className="size-6 rounded-full" />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Palette Information */}
          <div className="flex flex-col gap-5">
            <div className="flex gap-2">
              <Skeleton className="h-6 w-16 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
            </div>

            <div className="space-y-3">
              <Skeleton className="h-8 w-3/4 rounded-md" />
              <Skeleton className="h-4 w-full rounded" />
              <Skeleton className="h-4 w-5/6 rounded" />
            </div>

            <div className="flex flex-wrap gap-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <Skeleton key={index} className="h-7 w-20 rounded-full" />
              ))}
            </div>

            <div className="mt-auto flex items-center gap-3">
              <Skeleton className="size-9 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-3 w-24 rounded" />
                <Skeleton className="h-3 w-16 rounded" />
              </div>
            </div>
          </div>
        </div>

        {/* Adjustment Controls */}
        <div className="rounded-xl border p-5 sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <Skeleton className="h-6 w-40 rounded" />
            <Skeleton className="h-8 w-20 rounded-md" />
          </div>

          <div className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {Array.from({ length: 7 }).map((_, index) => (
              <div key={index} className="space-y-3">
                <div className="flex justify-between">
                  <Skeleton className="h-4 w-20 rounded" />
                  <Skeleton className="h-4 w-10 rounded" />
                </div>
                <Skeleton className="h-2 w-full rounded-full" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Color Breakdown */}
      <section className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-7 w-52 rounded" />
          <Skeleton className="h-4 w-72 max-w-full rounded" />
        </div>

        {/* Color Tabs */}
        <div className="flex gap-2 overflow-hidden">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-9 w-28 shrink-0 rounded-md" />
          ))}
        </div>

        {/* Main Color & Variations */}
        <div className="grid gap-4 lg:grid-cols-[0.6fr_1.4fr]">
          <div className="overflow-hidden rounded-xl border">
            <Skeleton className="h-52 rounded-none" />
            <div className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-28 rounded" />
                  <Skeleton className="h-3 w-20 rounded" />
                </div>
                <Skeleton className="h-3 w-16 rounded" />
              </div>
              <Skeleton className="h-10 rounded-lg" />
            </div>
          </div>

          <div className="flex flex-col justify-between gap-5">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-20 rounded" />
                  <Skeleton className="h-3 w-16 rounded" />
                </div>
                <div className="grid h-16 grid-cols-8 overflow-hidden rounded-md">
                  {Array.from({ length: 8 }).map((_, colorIndex) => (
                    <Skeleton key={colorIndex} className="rounded-none" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Color Harmonies */}
        <div className="mt-6 space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-5 w-36 rounded" />
            <Skeleton className="h-4 w-80 max-w-full rounded" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl border border-border/60 bg-card p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <Skeleton className="h-4 w-28 rounded" />
                  <Skeleton className="h-3 w-12 rounded" />
                </div>
                <div className="grid h-12 grid-flow-col auto-cols-fr overflow-hidden rounded-md">
                  {Array.from({ length: 4 }).map((_, colorIndex) => (
                    <Skeleton key={colorIndex} className="rounded-none" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Individual Color Vision Simulation */}
        <div className="mt-6 space-y-4">
          <div className="space-y-2">
            <Skeleton className="h-5 w-48 rounded" />
            <Skeleton className="h-4 w-96 max-w-full rounded" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="rounded-xl border border-border/60 bg-card p-4"
              >
                <div className="mb-3 flex items-center justify-between">
                  <Skeleton className="h-4 w-28 rounded" />
                  <Skeleton className="h-3 w-14 rounded" />
                </div>
                <div className="grid h-24 grid-flow-col auto-cols-fr overflow-hidden rounded-md">
                  <Skeleton className="rounded-none" />
                  <Skeleton className="rounded-none" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Palette Color Vision Overview */}
      <section className="space-y-5">
        <div className="space-y-2">
          <Skeleton className="h-5 w-52 rounded" />
          <Skeleton className="h-4 w-96 max-w-full rounded" />
        </div>

        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-9 w-28 rounded-md" />
          ))}
        </div>

        <div className="grid grid-cols-5 overflow-hidden rounded-lg">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-24 rounded-none" />
          ))}
        </div>

        {/* Potential Color Confusion */}
        <div className="space-y-4 rounded-xl border p-4">
          <div className="space-y-2">
            <Skeleton className="h-5 w-48 rounded" />
            <Skeleton className="h-4 w-80 max-w-full rounded" />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 2 }).map((_, index) => (
              <Skeleton
                key={index}
                className="h-20 rounded-lg bg-muted/60"
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contrast Analysis */}
      <section className="space-y-5">
        <div className="space-y-2">
          <Skeleton className="h-6 w-44 rounded" />
          <Skeleton className="h-4 w-96 max-w-full rounded" />
        </div>

        {/* Summary */}
        <div className="grid gap-3 sm:grid-cols-3">
          {Array.from({ length: 3 }).map((_, index) => (
            <div
              key={index}
              className="space-y-2 rounded-xl border border-border/60 bg-card p-4"
            >
              <Skeleton className="h-3 w-28 rounded" />
              <Skeleton className="h-7 w-12 rounded" />
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex gap-2">
          {Array.from({ length: 3 }).map((_, index) => (
            <Skeleton key={index} className="h-8 w-28 rounded-full" />
          ))}
        </div>

        {/* Contrast Pair Cards */}
        <div className="grid gap-3 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-border/60 bg-card"
            >
              <div className="flex items-center justify-between gap-3 border-b p-4">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-36 rounded" />
                  <Skeleton className="h-3 w-24 rounded" />
                </div>
                <Skeleton className="h-5 w-16 rounded-full" />
              </div>

              <div className="space-y-4 p-4">
                <Skeleton className="h-28 rounded-lg" />

                <div className="flex items-center justify-between gap-3">
                  <Skeleton className="h-7 w-28 rounded-md" />
                  <Skeleton className="h-4 w-5 rounded" />
                  <Skeleton className="h-7 w-28 rounded-md" />
                </div>

                <Skeleton className="h-10 rounded-lg bg-muted/60" />

                <div className="space-y-3">
                  {Array.from({ length: 5 }).map((_, checkIndex) => (
                    <div
                      key={checkIndex}
                      className="flex items-center justify-between"
                    >
                      <Skeleton className="h-3 w-32 rounded" />
                      <Skeleton className="h-5 w-12 rounded-full" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="space-y-4">
        <Skeleton className="h-7 w-48 rounded" />
        <div className="space-y-3">
          <Skeleton className="h-4 w-full rounded" />
          <Skeleton className="h-4 w-11/12 rounded" />
          <Skeleton className="h-4 w-4/5 rounded" />
        </div>
      </section>

      {/* Characteristics */}
      <section className="space-y-5">
        <Skeleton className="h-7 w-56 rounded" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-24 rounded-xl border bg-muted/40"
            />
          ))}
        </div>
      </section>

      {/* Design Context */}
      <section className="space-y-5">
        <Skeleton className="h-7 w-48 rounded" />
        <div className="grid gap-4 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton
              key={index}
              className="h-28 rounded-xl border bg-muted/40"
            />
          ))}
        </div>
      </section>

      {/* Similar Palettes */}
      <section className="space-y-6">
        <div className="space-y-2">
          <Skeleton className="h-7 w-48 rounded" />
          <Skeleton className="h-4 w-80 max-w-full rounded" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <div key={index} className="overflow-hidden rounded-xl border">
              <div className="grid h-40 grid-cols-5">
                {Array.from({ length: 5 }).map((_, colorIndex) => (
                  <Skeleton key={colorIndex} className="rounded-none" />
                ))}
              </div>

              <div className="space-y-3 p-4">
                <Skeleton className="h-4 w-32 rounded" />
                <Skeleton className="h-3 w-48 max-w-full rounded" />
                <div className="flex gap-2">
                  {Array.from({ length: 4 }).map((_, tagIndex) => (
                    <Skeleton
                      key={tagIndex}
                      className="h-5 w-14 rounded-full"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center pt-2">
          <Skeleton className="h-10 w-32 rounded-md" />
        </div>
      </section>
    </main>
  );
}
