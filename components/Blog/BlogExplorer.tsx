"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock } from "lucide-react";

import { cn } from "cn";

import type { BlogPost } from "@/lib/blog";

interface BlogCategoryGroup {
  category: string;
  slug: string;
  posts: BlogPost[];
}

interface BlogExplorerProps {
  categories: BlogCategoryGroup[];
  availableSlugs: string[];
}

const blogDateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export function BlogExplorer({
  categories,
  availableSlugs,
}: BlogExplorerProps) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const availableSlugSet = new Set(availableSlugs);

  const visibleCategories =
    activeCategory === "all"
      ? categories
      : categories.filter((category) => category.slug === activeCategory);

  return (
    <>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          aria-pressed={activeCategory === "all"}
          aria-controls="blog-articles"
          className={cn(
            "rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
            activeCategory === "all"
              ? "border-border bg-muted text-foreground"
              : "border-border text-muted-foreground hover:border-transparent hover:bg-muted hover:text-foreground",
          )}
        >
          All
        </button>

        {categories.map((category) => {
          const isActive = activeCategory === category.slug;

          return (
            <button
              key={category.slug}
              type="button"
              onClick={() =>
                setActiveCategory(isActive ? "all" : category.slug)
              }
              aria-pressed={isActive}
              aria-controls="blog-articles"
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
                isActive
                  ? "border-border bg-muted text-foreground"
                  : "border-border text-muted-foreground hover:border-transparent hover:bg-muted hover:text-foreground",
              )}
            >
              {category.category}
            </button>
          );
        })}
      </div>

      <div id="blog-articles" className="space-y-12">
        {visibleCategories.map((category, categoryIndex) => (
          <section key={category.slug} className="space-y-4">
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-lg font-semibold tracking-tight">
                {category.category}
              </h2>

              <span className="text-xs text-muted-foreground">
                {category.posts.length}{" "}
                {category.posts.length === 1 ? "article" : "articles"}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {category.posts.map((post, postIndex) => (
                <PostCard
                  key={post.slug}
                  post={post}
                  priority={categoryIndex === 0 && postIndex === 0}
                  href={
                    availableSlugSet.has(post.slug)
                      ? `/blog/${post.slug}`
                      : undefined
                  }
                />
              ))}
            </div>
          </section>
        ))}
      </div>
    </>
  );
}

function PostCard({
  post,
  href,
  priority = false,
}: {
  post: BlogPost;
  href?: string;
  priority?: boolean;
}) {
  const card = (
    <article className="h-full overflow-hidden rounded-xl border border-border bg-card transition-colors group-hover:border-foreground/20">
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          priority={priority}
          quality={85}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>

      <div className="space-y-6 p-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-muted-foreground">
            {post.category}
          </p>

          <h3 className="text-base font-semibold tracking-tight leading-snug">
            {post.title}
          </h3>

          <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {post.description}
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <CalendarDays className="size-3.5" />
            {blogDateFormatter.format(new Date(post.publishedAt))}
          </span>

          <span className="flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {post.readingTime} min read
          </span>
        </div>
      </div>
    </article>
  );

  if (!href) {
    return card;
  }

  return (
    <Link
      href={href}
      className="group block rounded-2xl focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
    >
      {card}
    </Link>
  );
}
