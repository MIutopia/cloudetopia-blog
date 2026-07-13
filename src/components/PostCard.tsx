import Link from 'next/link'
import TagBadge from './TagBadge'
import type { PostListItem } from '@/types'

export default function PostCard({ post }: { post: PostListItem }) {
  const date = new Date(post.date)
  const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

  return (
    <article className="group rounded-xl border border-zinc-100 bg-white p-6 transition-all hover:border-red-100 hover:shadow-md">
      <Link href={`/blog/${post.slug}`} className="block">
        <time className="text-sm text-zinc-400">{dateStr}</time>
        <h2 className="mt-1 text-xl font-semibold text-zinc-900 transition-colors group-hover:text-red-600">
          {post.title}
        </h2>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">
          {post.description || post.excerpt}
        </p>
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {post.tags.map((tag) => (
          <TagBadge key={tag} tag={tag} href={`/tags/${encodeURIComponent(tag)}`} />
        ))}
      </div>
    </article>
  )
}
