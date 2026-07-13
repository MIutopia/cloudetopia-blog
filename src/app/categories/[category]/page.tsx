import { notFound } from 'next/navigation'
import Link from 'next/link'
import PostCard from '@/components/PostCard'
import { getPostsByCategory, getAllCategories } from '@/lib/posts'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  const categories = getAllCategories()
  return categories.map((category) => ({ category }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>
}): Promise<Metadata> {
  const { category } = await params
  return {
    title: category,
    description: `分类「${category}」下的所有文章`,
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category } = await params
  const posts = getPostsByCategory(category)
  if (posts.length === 0) notFound()

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-8">
        <Link
          href="/categories"
          className="text-sm font-medium text-red-500 hover:text-red-400"
        >
          ← 所有分类
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-zinc-900">{category}</h1>
        <p className="mt-1 text-zinc-500">共 {posts.length} 篇文章</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  )
}
