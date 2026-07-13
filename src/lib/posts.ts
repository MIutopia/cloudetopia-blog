/**
 * 博客文章工具函数
 * Phase 2 中将实现完整的 Markdown 解析逻辑
 */
import fs from "fs";
import path from "path";
import matter from "gray-matter";
import type { Post, PostMeta } from "@/types";

const POSTS_DIR = path.join(process.cwd(), "src", "content", "posts");

/** 获取所有文章元数据（按日期降序） */
export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(POSTS_DIR)) return [];

  const files = fs.readdirSync(POSTS_DIR).filter((f) => f.endsWith(".md"));

  const posts = files.map((file) => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf-8");
    const { data } = matter(raw);
    return {
      slug: file.replace(/\.md$/, ""),
      title: data.title || file,
      date: data.date ? new Date(data.date).toISOString().split("T")[0] : "",
      tags: data.tags || [],
      categories: data.categories || [],
      description: data.description || "",
      author: data.author || "CloudSheep",
    };
  });

  return posts.sort((a, b) => (b.date > a.date ? 1 : -1));
}

/** 根据 slug 获取单篇文章 */
export function getPostBySlug(slug: string): Post | null {
  const filePath = path.join(POSTS_DIR, `${slug}.md`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    meta: {
      slug,
      title: data.title || slug,
      date: data.date ? new Date(data.date).toISOString().split("T")[0] : "",
      tags: data.tags || [],
      categories: data.categories || [],
      description: data.description || "",
      author: data.author || "CloudSheep",
    },
    content,
  };
}

/** 获取所有标签及其文章数量 */
export function getAllTags(): { name: string; count: number }[] {
  const posts = getAllPosts();
  const tagMap = new Map<string, number>();

  posts.forEach((post) => {
    post.tags.forEach((tag) => {
      tagMap.set(tag, (tagMap.get(tag) || 0) + 1);
    });
  });

  return Array.from(tagMap.entries())
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

/** 根据标签筛选文章 */
export function getPostsByTag(tag: string): PostMeta[] {
  return getAllPosts().filter((post) => post.tags.includes(tag));
}
