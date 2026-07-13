import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero 区 - Phase 3 将替换为明日香主题动画 */}
      <section className="w-full bg-gradient-to-b from-[var(--bg-tertiary)] to-[var(--bg-primary)]">
        <div className="max-w-5xl mx-auto px-4 py-24 md:py-32 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-[var(--text-primary)] mb-4">
            CloudSheep&#39;s Blog
          </h1>
          <p className="text-lg md:text-xl text-[var(--text-secondary)] mb-8 max-w-2xl mx-auto">
            云原生 &amp; DevOps 技术笔记
          </p>
          {/* 明日香装饰线 */}
          <div className="asuka-divider w-24 mx-auto mb-8" />
          <div className="flex gap-4 justify-center">
            <Link
              href="/blog"
              className="px-6 py-3 rounded-full bg-[var(--asuka-red)] text-white hover:bg-[var(--asuka-red-dark)] transition-colors font-medium"
            >
              查看博客
            </Link>
            <Link
              href="/about"
              className="px-6 py-3 rounded-full border border-[var(--border-light)] text-[var(--text-secondary)] hover:border-[var(--asuka-red)] hover:text-[var(--asuka-red)] transition-colors"
            >
              关于我
            </Link>
          </div>
        </div>
      </section>

      {/* 最新文章预览 - Phase 2 将展示实际文章 */}
      <section className="max-w-5xl mx-auto px-4 py-16 w-full">
        <h2 className="text-2xl font-bold text-[var(--text-primary)] mb-8 flex items-center gap-2">
          <span className="text-[var(--asuka-red)]">✦</span>
          最新文章
        </h2>
        <div className="grid gap-6 md:grid-cols-2">
          {[1, 2, 3, 4].map((i) => (
            <article
              key={i}
              className="p-6 rounded-xl border border-[var(--border-light)] bg-[var(--bg-primary)] hover:shadow-md transition-shadow"
            >
              <div className="text-sm text-[var(--text-muted)] mb-2">--</div>
              <h3 className="text-lg font-semibold text-[var(--text-primary)] mb-2">
                文章加载中...
              </h3>
              <p className="text-sm text-[var(--text-secondary)] line-clamp-2">
                博文将在 Phase 2 中迁移
              </p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
