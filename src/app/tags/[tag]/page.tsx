import { notFound } from 'next/navigation'
import Link from 'next/link'
import PostCard from '@/components/PostCard'
import { getPostsByTag, getAllTags } from '@/lib/posts'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  const tags = getAllTags()
  return tags.map((tag) => ({ tag }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>
}): Promise<Metadata> {
  const { tag } = await params
  return {
    title: `#${tag}`,
    description: `标签 #${tag} 下的所有文章`,
  }
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ tag: string }>
}) {
  const { tag } = await params
  const posts = getPostsByTag(tag)
  if (posts.length === 0) notFound()

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-8">
        <Link
          href="/tags"
          className="text-sm font-medium text-red-500 hover:text-red-400"
        >
          ← 所有标签
        </Link>
        <h1 className="mt-2 text-3xl font-bold text-zinc-900">#{tag}</h1>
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
