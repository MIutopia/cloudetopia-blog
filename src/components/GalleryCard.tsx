import Link from 'next/link'
import type { GalleryItem } from '@/types'

export default function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <Link
      href={`/gallery/${item.slug}`}
      className="group block overflow-hidden rounded-xl border border-zinc-100 bg-white transition-all hover:border-red-100 hover:shadow-md"
    >
      <div className="aspect-video overflow-hidden bg-zinc-50">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition-transform group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-3xl text-zinc-200">
            🎨
          </div>
        )}
      </div>
      <div className="p-4">
        <span className="rounded bg-red-50 px-2 py-0.5 text-xs font-medium text-red-500">
          {item.category}
        </span>
        <h3 className="mt-2 font-semibold text-zinc-900 transition-colors group-hover:text-red-600">
          {item.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-zinc-500">
          {item.description}
        </p>
      </div>
    </Link>
  )
}
