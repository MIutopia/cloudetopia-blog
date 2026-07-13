import Link from 'next/link'

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-red-100 bg-white/80 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4">
        <Link
          href="/"
          className="flex items-center gap-2 text-xl font-bold text-red-600 transition-colors hover:text-red-500"
        >
          <span className="inline-block h-6 w-1.5 rounded-full bg-red-500" />
          CloudEtopya
        </Link>
        <nav className="flex items-center gap-6 text-sm font-medium text-zinc-600">
          <Link href="/blog" className="transition-colors hover:text-red-500">
            博客
          </Link>
          <Link href="/tags" className="transition-colors hover:text-red-500">
            标签
          </Link>
          <Link href="/categories" className="transition-colors hover:text-red-500">
            分类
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
