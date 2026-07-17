import { notFound } from 'next/navigation'
import Link from 'next/link'
import TagBadge from '@/components/TagBadge'
import MermaidRenderer from '@/components/MermaidRenderer'
import { getPostBySlug, getAllSlugs } from '@/lib/posts'
import type { Metadata } from 'next'
import type { Post } from '@/types'

export async function generateStaticParams() {
  const slugs = getAllSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) return {}
  return {
    title: post.title,
    description: post.description,
  }
}

function PostContent({ post }: { post: Post }) {
  const date = new Date(post.date)
  const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`

  return (
    <article className="prose prose-zinc mx-auto max-w-3xl prose-headings:font-semibold prose-a:text-red-500 prose-img:rounded-xl prose-code:rounded prose-code:bg-zinc-100 prose-code:px-1.5 prose-code:py-0.5 prose-pre:bg-zinc-900 prose-pre:text-zinc-100">
      <header className="not-prose mb-8">
        <h1 className="mb-3 text-3xl font-bold text-zinc-900">{post.title}</h1>
        <time className="text-sm text-zinc-400">{dateStr}</time>
        <div className="mt-3 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <TagBadge key={tag} tag={tag} href={`/tags/${encodeURIComponent(tag)}`} />
          ))}
        </div>
        {post.description && (
          <p className="mt-4 text-zinc-500 italic">{post.description}</p>
        )}
      </header>
      <div dangerouslySetInnerHTML={{ __html: post.content }} />
      <MermaidRenderer />
    </article>
  )
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = getPostBySlug(slug)
  if (!post) notFound()

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <PostContent post={post} />
      <nav className="not-prose mx-auto mt-12 max-w-3xl border-t border-zinc-100 pt-6">
        <Link
          href="/blog"
          className="text-sm font-medium text-red-500 hover:text-red-400"
        >
          ← 返回博客列表
        </Link>
      </nav>
    </div>
  )
}
