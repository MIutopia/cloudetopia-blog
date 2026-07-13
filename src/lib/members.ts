import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { parseMarkdown } from './markdown'
import type { Member } from '@/types'

const MEMBERS_DIR = path.join(process.cwd(), 'content', 'members')

export function getAllMemberSlugs(): string[] {
  if (!fs.existsSync(MEMBERS_DIR)) return []
  const files = fs.readdirSync(MEMBERS_DIR)
  return files
    .filter((f) => f.endsWith('.yml') || f.endsWith('.yaml'))
    .map((f) => f.replace(/\.(yml|yaml)$/, ''))
}

export function getMemberBySlug(slug: string): Member | null {
  try {
    // Try .yml first, then .yaml
    let filePath = path.join(MEMBERS_DIR, `${slug}.yml`)
    if (!fs.existsSync(filePath)) {
      filePath = path.join(MEMBERS_DIR, `${slug}.yaml`)
    }
    if (!fs.existsSync(filePath)) return null

    const raw = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = matter(raw)

    const html = content.trim() ? parseMarkdown(content) : ''

    return {
      slug,
      name: data.name || slug,
      role: data.role || '',
      avatar: data.avatar || '',
      github: data.github || '',
      bio: data.bio || '',
      tags: Array.isArray(data.tags) ? data.tags : [],
      social: data.social || undefined,
      content: html,
    }
  } catch {
    return null
  }
}

export function getAllMembers(): Member[] {
  const slugs = getAllMemberSlugs()
  return slugs
    .map((slug) => getMemberBySlug(slug))
    .filter((m): m is Member => m !== null)
}
