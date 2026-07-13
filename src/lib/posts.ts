import fs from 'fs'
import path from 'path'
import { rawToPost, getExcerpt } from './markdown'
import type { Post, PostListItem, GroupedPosts } from '@/types'

const POSTS_DIR = path.join(process.cwd(), 'content', 'posts')

export function getAllSlugs(): string[] {
  if (!fs.existsSync(POSTS_DIR)) return []
  const files = fs.readdirSync(POSTS_DIR)
  return files
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
}

export function getPostBySlug(slug: string): Post | null {
  try {
    const filePath = path.join(POSTS_DIR, `${slug}.md`)
    if (!fs.existsSync(filePath)) return null
    const raw = fs.readFileSync(filePath, 'utf-8')
    return rawToPost(slug, raw)
  } catch {
    return null
  }
}

export function getAllPosts(): Post[] {
  const slugs = getAllSlugs()
  const posts = slugs
    .map((slug) => getPostBySlug(slug))
    .filter((p): p is Post => p !== null)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  return posts
}

export function getPostListItems(): PostListItem[] {
  const posts = getAllPosts()
  return posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    date: p.date,
    description: p.description,
    categories: p.categories,
    tags: p.tags,
    excerpt: getExcerpt(p.content, 160),
  }))
}

export function getAllTags(): string[] {
  const posts = getAllPosts()
  const tagSet = new Set<string>()
  posts.forEach((p) => p.tags.forEach((t) => tagSet.add(t)))
  return Array.from(tagSet).sort()
}

export function getAllCategories(): string[] {
  const posts = getAllPosts()
  const catSet = new Set<string>()
  posts.forEach((p) => p.categories.forEach((c) => catSet.add(c)))
  return Array.from(catSet).sort()
}

export function getPostsByTag(tag: string): PostListItem[] {
  return getPostListItems().filter((p) => p.tags.includes(tag))
}

export function getPostsByCategory(category: string): PostListItem[] {
  return getPostListItems().filter((p) => p.categories.includes(category))
}

export function getPostsGroupedByYear(): GroupedPosts {
  const posts = getPostListItems()
  const grouped: GroupedPosts = {}
  posts.forEach((p) => {
    const year = new Date(p.date).getFullYear().toString()
    if (!grouped[year]) grouped[year] = []
    grouped[year].push(p)
  })
  return grouped
}
