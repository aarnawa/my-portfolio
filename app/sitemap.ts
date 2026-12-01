import type { MetadataRoute } from "next";
import { getAllProjects } from "@/lib/projects";
import { getAllPosts } from "@/lib/blog";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    { url: `${base}/projects`, priority: 0.8 },
    { url: `${base}/advent`, priority: 0.8 },
    { url: `${base}/blog`, priority: 0.7 },
    { url: `${base}/resume`, priority: 0.7 },
    { url: `${base}/links`, priority: 0.5 },
    ...getAllPosts().map((p) => ({
      url: `${base}/blog/${p.slug}`,
      priority: 0.6,
    })),
    ...getAllProjects().map((p) => ({
      url: `${base}/projects/${p.slug}`,
      priority: 0.6,
    })),
  ];
}
