import type { Metadata } from "next";

import { blogPosts, type BlogPost } from "@/lib/blog";
import { getAvailableBlogSlugs } from "@/lib/blog-content";
import { BlogExplorer } from "@/components/Blog/BlogExplorer";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Guides and articles about color theory, color psychology, UI/UX color design, accessibility, and practical color tutorials from Palettiq.",
  alternates: {
    canonical: "https://www.palettiq.net/blog",
  },
};

function toCategorySlug(category: string) {
  return category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function groupByCategory(posts: BlogPost[]) {
  const groups = new Map<string, BlogPost[]>();

  for (const post of posts) {
    const group = groups.get(post.category);

    if (group) {
      group.push(post);
    } else {
      groups.set(post.category, [post]);
    }
  }

  return Array.from(groups, ([category, items]) => ({
    category,
    slug: toCategorySlug(category),
    posts: items,
  }));
}

export default function BlogPage() {
  const categories = groupByCategory(blogPosts);
  const availableSlugs = getAvailableBlogSlugs();

  return (
    <div className="relative isolate mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-32 right-0 size-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute top-1/3 -left-32 size-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/2 size-80 -translate-x-1/2 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="space-y-10">
        <header className="space-y-3">
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            Blog
          </h1>

          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
            Guides and articles about color theory, color psychology, UI/UX
            color design, accessibility, and practical color tutorials.
          </p>
        </header>

        <BlogExplorer
          categories={categories}
          availableSlugs={availableSlugs}
        />
      </div>
    </div>
  );
}
