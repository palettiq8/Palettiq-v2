import fs from "node:fs";
import path from "node:path";

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

export function getAvailableBlogSlugs() {
  if (!fs.existsSync(CONTENT_DIR)) {
    return [];
  }

  return fs
    .readdirSync(CONTENT_DIR)
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => file.replace(/\.mdx$/, ""));
}

export type BlogHeading = {
  id: string;
  text: string;
  level: 2 | 3;
};

function toHeadingId(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .replace(/\s+/g, "-");
}

export function getBlogHeadings(slug: string): BlogHeading[] {
  const filePath = path.join(CONTENT_DIR, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return [];
  }

  const source = fs.readFileSync(filePath, "utf8");
  const headings: BlogHeading[] = [];
  const seen = new Map<string, number>();
  let inCodeFence = false;

  for (const line of source.split(/\r?\n/)) {
    if (line.trimStart().startsWith("```")) {
      inCodeFence = !inCodeFence;
      continue;
    }

    if (inCodeFence) {
      continue;
    }

    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);

    if (!match) {
      continue;
    }

    const text = match[2].replace(/[*_`]/g, "").trim();

    if (!text) {
      continue;
    }

    const baseId = toHeadingId(text);
    const duplicateCount = seen.get(baseId) ?? 0;

    seen.set(baseId, duplicateCount + 1);

    headings.push({
      id: duplicateCount === 0 ? baseId : `${baseId}-${duplicateCount}`,
      text,
      level: match[1].length as 2 | 3,
    });
  }

  return headings;
}
