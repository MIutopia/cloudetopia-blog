import matter from 'gray-matter'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import rehypeSlug from 'rehype-slug'
import rehypeHighlight from 'rehype-highlight'
import type { Post, PostFrontmatter } from '@/types'

const parser = remark()
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeSlug)
  .use(rehypeHighlight)
  .use(rehypeStringify, { allowDangerousHtml: true })

export function parseMarkdown(content: string): string {
  // We'll do sync processing for simplicity in static generation
  const result = parser.processSync(content)
  return String(result)
}

/** 将各种日期格式统一转为 YYYY-MM-DD，避免 ISO 字符串 */
function formatDate(date: unknown): string {
  if (date instanceof Date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }
  if (typeof date === 'string' || typeof date === 'number') {
    const d = new Date(date)
    if (isNaN(d.getTime())) return String(date)
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
  }
  return ''
}

export interface ParsedFrontmatter {
  data: PostFrontmatter
  content: string
}

export function parseFrontmatter(raw: string): ParsedFrontmatter {
  const { data, content } = matter(raw)
  return {
    data: {
      title: data.title || '',
      date: data.date ? formatDate(data.date) : '',
      description: data.description || '',
      categories: Array.isArray(data.categories) ? data.categories : [],
      tags: Array.isArray(data.tags) ? data.tags : [],
    },
    content,
  }
}

export function rawToPost(slug: string, raw: string): Post {
  const { data, content } = parseFrontmatter(raw)
  const html = parseMarkdown(content)
  return {
    slug,
    ...data,
    content: html,
  }
}

export function getExcerpt(content: string, maxLength = 200): string {
  const plain = content
    .replace(/<[^>]+>/g, '')
    .replace(/[#*`~\[\]()!>-]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
  if (plain.length <= maxLength) return plain
  return plain.slice(0, maxLength).replace(/\s+\S*$/, '') + '…'
}
