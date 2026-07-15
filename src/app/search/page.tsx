import { getPostListItems } from '@/lib/posts'
import { getAllProjects } from '@/lib/projects'
import { getAllMembers } from '@/lib/members'
import { getAllGalleryItems } from '@/lib/gallery'
import SearchForm from '@/components/SearchForm'
import Link from 'next/link'
import type { Metadata } from 'next'
import type { PostListItem, Project, Member, GalleryItem } from '@/types'

export const metadata: Metadata = {
  title: '搜索',
  description: '搜索博客文章、项目、成员和作品',
}

/* ── 统一结果卡片 ── */
function ResultCard({
  href,
  tag,
  tagColor,
  title,
  description,
}: {
  href: string
  tag: string
  tagColor: string
  title: string
  description: string
}) {
  return (
    <Link
      href={href}
      className="card-accent group block rounded-xl border border-[var(--eva-border)] bg-[var(--eva-surface)] p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-[var(--eva-crimson)]/30 hover:shadow-lg hover:shadow-[var(--eva-crimson)]/5"
    >
      <div className="flex items-center gap-2">
        <span
          className="rounded-md px-2 py-0.5 text-xs font-semibold"
          style={{ color: tagColor, backgroundColor: `${tagColor}15` }}
        >
          {tag}
        </span>
      </div>
      <h3 className="mt-2 font-semibold text-[var(--eva-text)] transition-colors group-hover:text-[var(--eva-crimson)]">
        {title}
      </h3>
      {description && (
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[var(--eva-text-secondary)]">
          {description}
        </p>
      )}
    </Link>
  )
}

/* ── 搜索结果分组 ── */
function ResultSection({
  title,
  count,
  children,
}: {
  title: string
  count: number
  children: React.ReactNode
}) {
  if (count === 0) return null
  return (
    <section className="mt-10 first:mt-0">
      <h2 className="mb-4 text-sm font-bold tracking-widest text-[var(--eva-crimson)] uppercase">
        {title}
        <span className="ml-2 font-normal text-[var(--eva-text-muted)]">({count})</span>
      </h2>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </section>
  )
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const params = await searchParams
  const q = (typeof params.q === 'string' ? params.q : '').trim()

  if (!q) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--eva-border)] bg-[var(--eva-surface)]">
          <svg
            className="h-7 w-7 text-[var(--eva-text-muted)]"
            viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5}
          >
            <circle cx="11" cy="11" r="8" />
            <path strokeLinecap="round" d="M21 21l-4.35-4.35" />
          </svg>
        </div>
        <h1 className="text-2xl font-bold text-[var(--eva-text)]">搜索</h1>
        <p className="mt-3 text-sm text-[var(--eva-text-muted)]">
          在博客文章、项目、成员和作品中查找内容
        </p>
        <div className="mx-auto mt-8 max-w-md">
          <SearchForm initialQuery="" />
        </div>
      </div>
    )
  }

  const query = q.toLowerCase()

  /* ── 跨模块搜索 ── */
  const posts: (PostListItem & { _type: 'post' })[] = getPostListItems()
    .filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        (p.description || '').toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query)) ||
        p.categories.some((c) => c.toLowerCase().includes(query)),
    )
    .map((p) => ({ ...p, _type: 'post' as const }))

  const projects: (Project & { _type: 'project' })[] = getAllProjects()
    .filter(
      (p) =>
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.tags.some((t) => t.toLowerCase().includes(query)) ||
        p.category.toLowerCase().includes(query),
    )
    .map((p) => ({ ...p, _type: 'project' as const }))

  const members: (Member & { _type: 'member' })[] = getAllMembers()
    .filter(
      (m) =>
        m.name.toLowerCase().includes(query) ||
        m.role.toLowerCase().includes(query) ||
        (m.bio || '').toLowerCase().includes(query) ||
        m.tags.some((t) => t.toLowerCase().includes(query)),
    )
    .map((m) => ({ ...m, _type: 'member' as const }))

  const gallery: (GalleryItem & { _type: 'gallery' })[] = getAllGalleryItems()
    .filter(
      (g) =>
        g.title.toLowerCase().includes(query) ||
        g.description.toLowerCase().includes(query) ||
        g.tags.some((t) => t.toLowerCase().includes(query)) ||
        g.category.toLowerCase().includes(query),
    )
    .map((g) => ({ ...g, _type: 'gallery' as const }))

  const total = posts.length + projects.length + members.length + gallery.length

  return (
    <div className="mx-auto max-w-4xl px-4 py-16">
      {/* 搜索栏（结果页顶端） */}
      <div className="mb-10">
        <SearchForm initialQuery={q} />
      </div>

      {/* 结果统计 */}
      <div className="mb-8 flex items-baseline gap-3">
        <h1 className="text-xl font-bold text-[var(--eva-text)]">
          搜索结果
        </h1>
        <span className="text-sm text-[var(--eva-text-muted)]">
          &ldquo;{q}&rdquo; — 共 {total} 条结果
        </span>
      </div>

      {/* 无结果 */}
      {total === 0 && (
        <div className="py-16 text-center">
          <p className="text-lg text-[var(--eva-text-muted)]">没有找到相关内容</p>
          <p className="mt-2 text-sm text-[var(--eva-text-muted)]">
            请尝试其他关键词，或浏览侧边导航分类
          </p>
        </div>
      )}

      {/* 结果列表 */}
      <div className="space-y-8">
        <ResultSection title="博客文章" count={posts.length}>
          {posts.map((p) => (
            <ResultCard
              key={`post-${p.slug}`}
              href={`/blog/${p.slug}`}
              tag="文章"
              tagColor="var(--eva-crimson)"
              title={p.title}
              description={p.description || p.excerpt}
            />
          ))}
        </ResultSection>

        <ResultSection title="项目" count={projects.length}>
          {projects.map((p) => (
            <ResultCard
              key={`project-${p.slug}`}
              href={`/projects/${p.slug}`}
              tag="项目"
              tagColor="var(--eva-flame)"
              title={p.title}
              description={p.description}
            />
          ))}
        </ResultSection>

        <ResultSection title="成员" count={members.length}>
          {members.map((m) => (
            <ResultCard
              key={`member-${m.slug}`}
              href={`/members/${m.slug}`}
              tag="成员"
              tagColor="var(--eva-magenta)"
              title={m.name}
              description={m.role}
            />
          ))}
        </ResultSection>

        <ResultSection title="作品" count={gallery.length}>
          {gallery.map((g) => (
            <ResultCard
              key={`gallery-${g.slug}`}
              href={`/gallery/${g.slug}`}
              tag="作品"
              tagColor="var(--eva-gold)"
              title={g.title}
              description={g.description}
            />
          ))}
        </ResultSection>
      </div>
    </div>
  )
}

