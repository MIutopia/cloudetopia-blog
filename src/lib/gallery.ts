import fs from 'fs'
import path from 'path'
import { parseFrontmatter, parseMarkdown } from './markdown'
import type { GalleryItem, GalleryItemFrontmatter } from '@/types'

const GALLERY_DIR = path.join(process.cwd(), 'content', 'gallery')

export function getAllGallerySlugs(): string[] {
  if (!fs.existsSync(GALLERY_DIR)) return []
  const files = fs.readdirSync(GALLERY_DIR)
  return files
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
}

export function getGalleryItemBySlug(slug: string): GalleryItem | null {
  try {
    const filePath = path.join(GALLERY_DIR, `${slug}.md`)
    if (!fs.existsSync(filePath)) return null
    const raw = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = parseFrontmatter(raw)
    const html = parseMarkdown(content)
    const fm = data as unknown as GalleryItemFrontmatter
    return {
      slug,
      title: fm.title || slug,
      description: fm.description || '',
      image: fm.image || '',
      tags: fm.tags || [],
      category: fm.category || '',
      demo: fm.demo,
      date: fm.date || '',
      featured: fm.featured || false,
      content: html,
    }
  } catch {
    return null
  }
}

export function getAllGalleryItems(): GalleryItem[] {
  const slugs = getAllGallerySlugs()
  return slugs
    .map((slug) => getGalleryItemBySlug(slug))
    .filter((item): item is GalleryItem => item !== null)
    .sort((a, b) => {
      if (a.featured && !b.featured) return -1
      if (!a.featured && b.featured) return 1
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })
}

export function getFeaturedGalleryItems(): GalleryItem[] {
  return getAllGalleryItems().filter((item) => item.featured)
}

export function getGalleryCategories(): string[] {
  const items = getAllGalleryItems()
  const catSet = new Set<string>()
  items.forEach((item) => catSet.add(item.category))
  return Array.from(catSet).sort()
}
