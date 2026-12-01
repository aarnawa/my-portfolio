import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { z } from "zod";

export { formatDate } from "./format";

export const coverTones = ["ink", "red", "paper", "blush"] as const;

const postSchema = z.object({
  title: z.string(),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  summary: z.string(),
  tags: z.array(z.string()).default([]),
  // The card cover is type, not an image: a short line of code or text.
  cover: z.object({
    glyph: z.string(),
    tone: z.enum(coverTones).default("ink"),
  }),
  draft: z.boolean().default(false),
  pinned: z.boolean().default(false),
});

export type Post = z.infer<typeof postSchema> & {
  body: string;
  readingMinutes: number;
};

export type PostCard = Omit<Post, "body" | "draft">;

const contentDir = path.join(process.cwd(), "content", "blog");

export function getAllPosts(): Post[] {
  if (!fs.existsSync(contentDir)) return [];
  return fs
    .readdirSync(contentDir)
    .filter((f) => f.endsWith(".mdx") && !f.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(contentDir, file), "utf8");
      const { data, content } = matter(raw);
      const parsed = postSchema.parse(data);
      if (`${parsed.slug}.mdx` !== file) {
        throw new Error(`Slug "${parsed.slug}" does not match filename "${file}"`);
      }
      const words = content.split(/\s+/).filter(Boolean).length;
      return {
        ...parsed,
        body: content,
        readingMinutes: Math.max(1, Math.round(words / 220)),
      };
    })
    .filter((p) => !p.draft)
    .sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
    });
}

export function getPostBySlug(slug: string): Post | undefined {
  return getAllPosts().find((p) => p.slug === slug);
}

export function toCard(post: Post): PostCard {
  return {
    title: post.title,
    slug: post.slug,
    date: post.date,
    summary: post.summary,
    tags: post.tags,
    cover: post.cover,
    pinned: post.pinned,
    readingMinutes: post.readingMinutes,
  };
}
