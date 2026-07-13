import { getAllGalleryItems } from '@/lib/gallery'
import GalleryCard from '@/components/GalleryCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '作品集',
  description: 'CloudEtopya 的作品展示',
}

export default function GalleryPage() {
  const items = getAllGalleryItems()

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-zinc-900">作品集</h1>
      <p className="mb-8 text-zinc-500">共 {items.length} 件作品</p>

      {/* Gallery categories filter could be added here */}

      <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
        {items.map((item) => (
          <div key={item.slug} className="mb-5 break-inside-avoid">
            <GalleryCard item={item} />
          </div>
        ))}
        {items.length === 0 && (
          <p className="col-span-full py-12 text-center text-zinc-400">
            暂无作品
          </p>
        )}
      </div>
    </div>
  )
}
