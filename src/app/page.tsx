import Link from 'next/link'
import PostCard from '@/components/PostCard'
import { getPostListItems } from '@/lib/posts'

export default function Home() {
  const posts = getPostListItems()
  const latestPosts = posts.slice(0, 6)

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      {/* Hero */}
      <section className="mb-16 text-center">
        <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-red-50 text-4xl">
          🌸
        </div>
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-zinc-900">
          CloudEtopya
        </h1>
        <p className="mx-auto max-w-xl text-lg leading-relaxed text-zinc-500">
          明日香的云端小窝 · 云原生技术笔记与日常
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <Link
            href="/blog"
            className="rounded-full bg-red-500 px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-red-400"
          >
            浏览博客
          </Link>
          <Link
            href="/about"
            className="rounded-full border border-zinc-200 px-6 py-2 text-sm font-medium text-zinc-600 transition-colors hover:border-red-200 hover:text-red-500"
          >
            关于我
          </Link>
        </div>
      </section>

      {/* Latest posts */}
      <section>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-zinc-900">最新文章</h2>
          <Link
            href="/blog"
            className="text-sm font-medium text-red-500 hover:text-red-400"
          >
            查看全部 →
          </Link>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {latestPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </div>
  )
}
