import Link from 'next/link'
import { getPostsGroupedByYear } from '@/lib/posts'

export default function ArchivesPage() {
  const grouped = getPostsGroupedByYear()
  const years = Object.keys(grouped).sort((a, b) => Number(b) - Number(a))

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-zinc-900">归档</h1>
      <p className="mb-8 text-zinc-500">
        共 {Object.values(grouped).reduce((sum, arr) => sum + arr.length, 0)} 篇文章
      </p>
      <div className="space-y-10">
        {years.map((year) => (
          <section key={year}>
            <h2 className="mb-4 text-2xl font-bold text-zinc-800">{year}</h2>
            <ul className="space-y-3">
              {grouped[year].map((post) => {
                const date = new Date(post.date)
                const dateStr = `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
                return (
                  <li key={post.slug} className="flex items-baseline gap-4">
                    <time className="shrink-0 text-sm tabular-nums text-zinc-400">
                      {dateStr}
                    </time>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="text-zinc-700 transition-colors hover:text-red-500"
                    >
                      {post.title}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
