import Link from 'next/link'
import PostCard from '@/components/PostCard'
import { getPostListItems } from '@/lib/posts'

export default function BlogPage() {
  const posts = getPostListItems()

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-zinc-900">博客</h1>
      <p className="mb-8 text-zinc-500">共 {posts.length} 篇文章</p>
      <div className="grid gap-4 sm:grid-cols-2">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  )
}
