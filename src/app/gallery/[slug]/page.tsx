import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getGalleryItemBySlug, getAllGallerySlugs } from '@/lib/gallery'
import type { Metadata } from 'next'

export async function generateStaticParams() {
  const slugs = getAllGallerySlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const item = getGalleryItemBySlug(slug)
  if (!item) return {}
  return {
    title: item.title,
    description: item.description,
  }
}

export default async function GalleryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const item = getGalleryItemBySlug(slug)
  if (!item) notFound()

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link
        href="/gallery"
        className="mb-8 inline-block text-sm font-medium text-red-500 hover:text-red-400"
      >
        ← 所有作品
      </Link>

      <article>
        <header className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded bg-red-50 px-2 py-0.5 text-xs font-medium text-red-500">
              {item.category}
            </span>
          </div>
          <h1 className="mb-3 text-3xl font-bold text-zinc-900">{item.title}</h1>
          <p className="mb-4 text-lg text-zinc-500">{item.description}</p>

          <div className="flex flex-wrap items-center gap-3">
            {item.demo && (
              <a
                href={item.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-4 py-1.5 text-sm text-zinc-600 transition-colors hover:border-red-200 hover:text-red-500"
              >
                🔗 在线演示
              </a>
            )}
            {item.date && (
              <span className="text-sm text-zinc-400">{item.date}</span>
            )}
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-zinc-50 px-3 py-1 text-xs text-zinc-500"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Image */}
        {item.image && (
          <div className="mb-8 overflow-hidden rounded-xl bg-zinc-50">
            <img
              src={item.image}
              alt={item.title}
              className="w-full object-cover"
            />
          </div>
        )}

        {/* Content */}
        {item.content && (
          <div
            className="prose prose-zinc mx-auto max-w-none prose-a:text-red-500"
            dangerouslySetInnerHTML={{ __html: item.content }}
          />
        )}
      </article>
    </div>
  )
}
