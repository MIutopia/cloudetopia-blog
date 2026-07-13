import fs from 'fs'
import path from 'path'
import { parseFrontmatter, parseMarkdown, getExcerpt } from './markdown'
import type { Project, ProjectFrontmatter } from '@/types'

const PROJECTS_DIR = path.join(process.cwd(), 'content', 'projects')

export function getAllProjectSlugs(): string[] {
  if (!fs.existsSync(PROJECTS_DIR)) return []
  const files = fs.readdirSync(PROJECTS_DIR)
  return files
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
}

export function getProjectBySlug(slug: string): Project | null {
  try {
    const filePath = path.join(PROJECTS_DIR, `${slug}.md`)
    if (!fs.existsSync(filePath)) return null
    const raw = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = parseFrontmatter(raw)
    const html = parseMarkdown(content)
    const fm = data as unknown as ProjectFrontmatter
    return {
      slug,
      title: fm.title || slug,
      description: fm.description || '',
      github: fm.github || '',
      demo: fm.demo,
      thumbnail: fm.thumbnail,
      tags: fm.tags || [],
      featured: fm.featured || false,
      category: fm.category || '',
      content: html,
    }
  } catch {
    return null
  }
}

export function getAllProjects(): Project[] {
  const slugs = getAllProjectSlugs()
  return slugs
    .map((slug) => getProjectBySlug(slug))
    .filter((p): p is Project => p !== null)
    .sort((a, b) => {
      // Featured first, then alphabetical
      if (a.featured && !b.featured) return -1
      if (!a.featured && b.featured) return 1
      return a.title.localeCompare(b.title)
    })
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().filter((p) => p.featured)
}
