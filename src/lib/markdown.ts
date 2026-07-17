import matter from 'gray-matter'
import { remark } from 'remark'
import remarkGfm from 'remark-gfm'
import remarkRehype from 'remark-rehype'
import rehypeStringify from 'rehype-stringify'
import rehypeSlug from 'rehype-slug'
import rehypeHighlight from 'rehype-highlight'
import type { Root, Element } from 'hast'
import type { Post, PostFrontmatter } from '@/types'

/**
 * 自定义 rehype 插件：将 ```mermaid 代码块（<pre><code class="language-mermaid">）
 * 转为 <div class="mermaid">，让客户端 Mermaid.js 能识别渲染。
 * 必须在 rehypeHighlight 之前运行，避免 highlight 污染 mermaid 源码。
 */
function rehypeMermaid() {
  return (tree: Root) => {
    const replacements: Array<{ parent: Element; index: number; div: Element }> = []

    function findMermaidBlocks(node: Element, parent: Element | Root): void {
      if (
        node.tagName === 'pre' &&
        Array.isArray(node.children)
      ) {
        const code = node.children[0]
        if (
          code &&
          code.type === 'element' &&
          code.tagName === 'code' &&
          Array.isArray(code.properties?.className) &&
          (code.properties.className as string[]).includes('language-mermaid')
        ) {
          // 提取 mermaid 源码
          const source = (code.children as Array<{ type: string; value?: string }>)
            .filter((c) => c.type === 'text')
            .map((c) => c.value || '')
            .join('')
            .trim()

          const div: Element = {
            type: 'element',
            tagName: 'div',
            properties: { className: ['mermaid'] },
            children: [{ type: 'text', value: source }],
          }

          // 记录替换位置（避免遍历时修改树）
          if (parent.type === 'element') {
            replacements.push({ parent: parent as Element, index: (parent as Element).children.indexOf(node), div })
          }
        }
      }
      if (node.children) {
        node.children.forEach((child) => {
          if (child.type === 'element') findMermaidBlocks(child as Element, node)
        })
      }
    }

    tree.children.forEach((child) => {
      if (child.type === 'element') findMermaidBlocks(child as Element, tree)
    })

    // 执行替换
    for (const { parent, index, div } of replacements) {
      parent.children[index] = div
    }
  }
}

const parser = remark()
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeMermaid)  // ⭐ 在 highlight 之前转换 mermaid 代码块
  .use(rehypeSlug)
  .use(rehypeHighlight, { detect: false, ignoreMissing: true })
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
