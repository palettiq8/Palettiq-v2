import type { MetadataRoute } from "next";

import { blogPosts } from "@/lib/blog";
import { getAvailableBlogSlugs } from "@/lib/blog-content";
import { SITE_URL } from "@/lib/seo";

const BASE_URL = SITE_URL;

export default function sitemap(): MetadataRoute.Sitemap {
  const availableSlugs = new Set(getAvailableBlogSlugs());
  const publishedPosts = blogPosts.filter((post) =>
    availableSlugs.has(post.slug),
  );

  const latestUpdate = publishedPosts.reduce(
    (latest, post) => (post.updatedAt > latest ? post.updatedAt : latest),
    publishedPosts[0]?.updatedAt ?? "2026-12-12",
  );

  return [
    {
      url: `${BASE_URL}/blog`,
      lastModified: latestUpdate,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...publishedPosts.map((post) => ({
      url: `${BASE_URL}/blog/${post.slug}`,
      lastModified: post.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}
