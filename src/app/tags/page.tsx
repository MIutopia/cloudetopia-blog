import Link from 'next/link'
import { getAllTags, getPostListItems } from '@/lib/posts'

export default function TagsPage() {
  const tags = getAllTags()
  const posts = getPostListItems()

  const tagCounts: Record<string, number> = {}
  posts.forEach((p) => {
    p.tags.forEach((t) => {
      tagCounts[t] = (tagCounts[t] || 0) + 1
    })
  })

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-zinc-900">标签</h1>
      <p className="mb-8 text-zinc-500">共 {tags.length} 个标签</p>
      <div className="flex flex-wrap gap-3">
        {tags.map((tag) => (
          <Link
            key={tag}
            href={`/tags/${encodeURIComponent(tag)}`}
            className="inline-block rounded-full bg-red-50 px-4 py-2 text-sm font-medium text-red-600 transition-colors hover:bg-red-100"
          >
            #{tag}
            <span className="ml-1.5 text-red-400">{tagCounts[tag]}</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
