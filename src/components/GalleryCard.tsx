import Link from 'next/link'
import type { GalleryItem } from '@/types'

export default function GalleryCard({ item }: { item: GalleryItem }) {
  return (
    <Link
      href={`/gallery/${item.slug}`}
      className="card-accent group block overflow-hidden rounded-xl border border-zinc-100 bg-white shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-100 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-red-900"
    >
      <div className="relative aspect-video overflow-hidden bg-zinc-50 dark:bg-zinc-800">
        {item.image ? (
          <>
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover transition-all duration-500 group-hover:scale-110"
            />
            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          </>
        ) : (
          <div className="flex h-full w-full items-center justify-center text-3xl text-zinc-200 dark:text-zinc-700">
            🎨
          </div>
        )}
      </div>
      <div className="p-4">
        <span className="rounded bg-red-50 px-2 py-0.5 text-xs font-medium text-red-500 dark:bg-red-900/30 dark:text-red-400">
          {item.category}
        </span>
        <h3 className="mt-2 font-semibold text-zinc-900 transition-colors group-hover:text-red-600 dark:text-zinc-100 dark:group-hover:text-red-400">
          {item.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-zinc-500 dark:text-zinc-400">
          {item.description}
        </p>
      </div>
    </Link>
  )
}
