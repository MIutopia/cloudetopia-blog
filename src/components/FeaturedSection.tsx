import Link from 'next/link'
import TagBadge from './TagBadge'
import type { PostListItem } from '@/types'
import type { Project } from '@/types'

interface FeaturedSectionProps {
  featuredPost: PostListItem
  featuredProject?: Project | null
}

/** 格式化日期为友好的中文格式 */
function formatDate(dateStr: string): string {
  const d = new Date(dateStr)
  if (isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default function FeaturedSection({ featuredPost, featuredProject }: FeaturedSectionProps) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-12">
      {/* 区块标题 */}
      <div className="mb-6 flex items-center gap-2">
        <span className="h-6 w-1 rounded-full bg-red-500" />
        <h2 className="text-lg font-bold text-zinc-800">精选 · 热点</h2>
      </div>

      {/* 两列布局 */}
      <div className="grid gap-5 md:grid-cols-5">
        {/* 左侧：精选文章 - 占3列 */}
        <article className="group relative md:col-span-3 flex flex-col rounded-xl border border-zinc-100 bg-white p-6 transition-all hover:border-red-100 hover:shadow-md">
          {/* FEATURED 标签 */}
          <div className="mb-3">
            <span className="inline-flex items-center gap-1 rounded bg-amber-50 px-2.5 py-1 text-xs font-semibold text-amber-700">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14l-5-4.87 6.91-1.01z" />
              </svg>
              FEATURED
            </span>
          </div>

          {/* 标题 */}
          <Link href={`/blog/${featuredPost.slug}`} className="block">
            <h3 className="text-xl font-bold leading-snug text-zinc-900 transition-colors group-hover:text-red-600">
              {featuredPost.title}
            </h3>
          </Link>

          {/* 描述 */}
          <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-500 line-clamp-3">
            {featuredPost.description || featuredPost.excerpt}
          </p>

          {/* 底部信息：日期 + 作者 */}
          <div className="mt-4 flex items-center gap-3 border-t border-zinc-50 pt-3">
            <span className="text-xs text-zinc-400">
              {formatDate(featuredPost.date)}
            </span>
            {featuredPost.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {featuredPost.tags.map((tag) => (
                  <TagBadge key={tag} tag={tag} href={`/tags/${encodeURIComponent(tag)}`} />
                ))}
              </div>
            )}
          </div>
        </article>

        {/* 右侧：项目/成员信息 - 占2列 */}
        <div className="md:col-span-2 flex flex-col gap-4">
          {featuredProject && (
            <Link
              href={`/projects/${featuredProject.slug}`}
              className="flex-1 rounded-xl border border-zinc-100 bg-white p-5 transition-all hover:border-red-100 hover:shadow-md"
            >
              <div className="mb-2 flex items-center gap-2">
                <span className="rounded bg-red-50 px-2 py-0.5 text-xs font-medium text-red-500">
                  {featuredProject.category}
                </span>
                {featuredProject.featured && (
                  <span className="rounded bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-600">
                    精选
                  </span>
                )}
              </div>
              <h3 className="text-base font-semibold text-zinc-900">
                {featuredProject.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-zinc-500">
                {featuredProject.description}
              </p>
              {featuredProject.github && (
                <div className="mt-3 flex items-center gap-1.5 text-xs text-zinc-400">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                  </svg>
                  <span>{featuredProject.github}</span>
                </div>
              )}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {featuredProject.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-zinc-50 px-2 py-0.5 text-xs text-zinc-500"
                  >
                    {tag}
                  </span>
                ))}
                {featuredProject.tags.length > 3 && (
                  <span className="text-xs text-zinc-400">+{featuredProject.tags.length - 3}</span>
                )}
              </div>
            </Link>
          )}

          {/* 如果没有项目，显示提示卡片 */}
          {!featuredProject && (
            <div className="flex-1 flex items-center justify-center rounded-xl border border-dashed border-zinc-200 bg-zinc-50 p-5">
              <p className="text-sm text-zinc-400">精选项目即将上线</p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
