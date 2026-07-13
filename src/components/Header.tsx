import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-red-100 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-red-600 transition-colors hover:text-red-500"
        >
          <span className="inline-block h-6 w-1.5 rounded-full bg-red-500" />
          CloudEtopya
        </Link>
        <nav className="flex items-center gap-5 text-sm font-medium text-zinc-600">
          <Link href="/blog" className="transition-colors hover:text-red-500">
            博客
          </Link>
          <Link href="/projects" className="transition-colors hover:text-red-500">
            项目
          </Link>
          <Link href="/gallery" className="transition-colors hover:text-red-500">
            作品
          </Link>
          <Link href="/members" className="transition-colors hover:text-red-500">
            成员
          </Link>
          <Link href="/archives" className="transition-colors hover:text-red-500">
            归档
          </Link>
          <Link href="/about" className="transition-colors hover:text-red-500">
            关于
          </Link>
        </nav>
      </div>
    </header>
  )
}
