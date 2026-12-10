import type { Metadata } from "next";
import { Suspense } from "react";
import { connection } from "next/server";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock } from "lucide-react";

import { blogPosts } from "@/lib/blog";
import {
  getAvailableBlogSlugs,
  getBlogHeadings,
} from "@/lib/blog-content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { BlogToc } from "@/components/Blog/BlogToc";

const CANONICAL_ORIGIN = "https://www.palettiq.net";

const blogDateFormatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function generateStaticParams() {
  return getAvailableBlogSlugs().map((slug) => ({ slug }));
}

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return {};
  }

  const url = `${CANONICAL_ORIGIN}/blog/${post.slug}`;
  const imageUrl = `${CANONICAL_ORIGIN}${post.coverImage}`;

  return {
    title: post.title,
    description: post.description,
    keywords: post.tags,
    alternates: {
      canonical: url,
    },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.publishedAt,
      authors: ["Ahnaf Shahriar Muiz"],
      tags: post.tags,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${post.title} — cover image`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: [imageUrl],
    },
  };
}

export default function BlogArticlePage({ params }: BlogArticlePageProps) {
  return (
    <Suspense fallback={<BlogArticleSkeleton />}>
      <BlogArticleContent params={params} />
    </Suspense>
  );
}

async function BlogArticleContent({ params }: BlogArticlePageProps) {
  await connection();

  const { slug } = await params;

  const post = blogPosts.find((item) => item.slug === slug);

  if (!post) {
    notFound();
  }

  const { default: Post } = await import(`@/content/blog/${slug}.mdx`);

  const headings = getBlogHeadings(slug);

  return (
    <main className="mx-auto w-full max-w-6xl py-8 sm:py-10 xl:px-6">
      <div className="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,48rem)_14rem] xl:items-start xl:justify-center">
        <div className="mx-auto w-full min-w-0 max-w-3xl px-4 sm:px-6">
          <Link
        href="/blog"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-3.5" />
        Back to blog
      </Link>

      <div className="relative mt-6 aspect-video w-full overflow-hidden rounded-2xl border bg-muted">
        <Image
          src={post.coverImage}
          alt={`${post.title} — cover image`}
          fill
          priority
          sizes="(min-width: 768px) 768px, 100vw"
          className="object-cover"
        />
      </div>

      <header className="mt-8 space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{post.category}</Badge>

          {post.tags.map((tag) => (
            <Badge key={tag} variant="outline">
              {tag}
            </Badge>
          ))}
        </div>

        <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
          {post.title}
        </h1>

        <p className="text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {post.description}
        </p>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5" />
            <time dateTime={post.publishedAt}>
              {blogDateFormatter.format(new Date(post.publishedAt))}
            </time>
          </span>

          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-3.5" />
            {post.readingTime} min read
          </span>
        </div>
      </header>

      <Separator className="my-8" />

      <article>
        <Post />
      </article>

      <Separator className="my-10" />

      <div className="rounded-xl border bg-card p-5 sm:p-6">
        <p className="text-sm font-semibold tracking-tight">
          Explore palettes in context
        </p>

        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Browse palettes by color, mood, and style, then preview them in
          Palettiq&apos;s visualizer to see how they work in a realistic
          interface.
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            size="sm"
            nativeButton={false}
            render={<Link href="/" />}
          >
            Explore palettes
          </Button>

          <Button
            size="sm"
            variant="outline"
            nativeButton={false}
            render={<Link href="/help-center" />}
          >
            Visit the Help Center
          </Button>
        </div>
      </div>
        </div>

        <aside className="hidden xl:sticky xl:top-24 xl:block">
          <BlogToc headings={headings} />
        </aside>
      </div>
    </main>
  );
}

function BlogArticleSkeleton() {
  return (
    <main className="mx-auto w-full max-w-6xl py-8 sm:py-10 xl:px-6">
      <div className="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,48rem)_14rem] xl:items-start xl:justify-center">
        <div className="mx-auto w-full min-w-0 max-w-3xl px-4 sm:px-6">
          <Skeleton className="h-4 w-24 rounded-full" />

      <Skeleton className="mt-6 aspect-video w-full rounded-2xl" />

      <div className="mt-8 space-y-4">
        <div className="flex flex-wrap gap-2">
          <Skeleton className="h-5 w-24 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>

        <Skeleton className="h-8 w-3/4 rounded-lg" />
        <Skeleton className="h-4 w-full rounded-full" />
        <Skeleton className="h-4 w-2/3 rounded-full" />

        <div className="flex gap-4">
          <Skeleton className="h-4 w-32 rounded-full" />
          <Skeleton className="h-4 w-24 rounded-full" />
        </div>
      </div>

      <Skeleton className="my-8 h-px w-full" />

      <div className="space-y-3">
        {Array.from({ length: 10 }).map((_, index) => (
          <Skeleton key={index} className="h-4 w-full rounded-full" />
        ))}
      </div>
        </div>

        <div className="hidden xl:block">
          <Skeleton className="h-3 w-24 rounded-full" />
          <div className="mt-4 space-y-2">
            {Array.from({ length: 8 }).map((_, index) => (
              <Skeleton key={index} className="h-3 w-full rounded-full" />
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
