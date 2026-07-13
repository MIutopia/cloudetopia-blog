import Link from 'next/link'

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-red-50 via-white to-orange-50 py-24">
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-red-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-orange-100/50 blur-3xl" />

      <div className="relative mx-auto max-w-4xl px-4 text-center">
        <div className="mb-6 inline-flex h-20 w-20 items-center justify-center rounded-2xl bg-red-50 text-4xl">
          🌸
        </div>
        <h1 className="mb-4 text-5xl font-bold tracking-tight text-zinc-900">
          Cloud<span className="text-red-500">E</span>topya
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-zinc-500">
          明日香的云端小窝 · 探索云原生技术，展示精彩项目，汇聚社区成员
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/projects"
            className="rounded-full bg-red-500 px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-400"
          >
            探索项目
          </Link>
          <Link
            href="/blog"
            className="rounded-full border border-zinc-200 px-6 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:border-red-200 hover:text-red-500"
          >
            浏览博客
          </Link>
          <Link
            href="/members"
            className="rounded-full border border-zinc-200 px-6 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:border-red-200 hover:text-red-500"
          >
            认识成员
          </Link>
        </div>
      </div>
    </section>
  )
}
