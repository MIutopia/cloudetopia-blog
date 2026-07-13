import Link from 'next/link'
import { getAllCategories, getPostListItems } from '@/lib/posts'

export default function CategoriesPage() {
  const categories = getAllCategories()
  const posts = getPostListItems()

  const catCounts: Record<string, number> = {}
  posts.forEach((p) => {
    p.categories.forEach((c) => {
      catCounts[c] = (catCounts[c] || 0) + 1
    })
  })

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-zinc-900">分类</h1>
      <p className="mb-8 text-zinc-500">共 {categories.length} 个分类</p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((cat) => (
          <Link
            key={cat}
            href={`/categories/${encodeURIComponent(cat)}`}
            className="rounded-xl border border-zinc-100 p-5 transition-all hover:border-red-100 hover:shadow-sm"
          >
            <h2 className="text-lg font-semibold text-zinc-800">{cat}</h2>
            <p className="mt-1 text-sm text-zinc-400">{catCounts[cat]} 篇文章</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
