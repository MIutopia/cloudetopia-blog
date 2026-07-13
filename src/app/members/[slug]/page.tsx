import { notFound } from 'next/navigation'
import Link from 'next/link'
import GitHubStats from '@/components/GitHubStats'
import GitHubLanguageBar from '@/components/GitHubLanguageBar'
import { getMemberBySlug, getAllMemberSlugs } from '@/lib/members'
import { getAllPosts } from '@/lib/posts'
import { fetchUserStats, fetchUserTopRepos } from '@/lib/github'
import type { Metadata } from 'next'

export const revalidate = 3600

export async function generateStaticParams() {
  const slugs = getAllMemberSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const member = getMemberBySlug(slug)
  if (!member) return {}
  return {
    title: member.name,
    description: member.bio,
  }
}

export default async function MemberProfilePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const member = getMemberBySlug(slug)
  if (!member) notFound()

  const [stats, topRepos, allPosts] = await Promise.all([
    member.github ? fetchUserStats(member.github) : null,
    member.github ? fetchUserTopRepos(member.github) : [],
    Promise.resolve(getAllPosts()),
  ])

  const memberPosts = allPosts.filter((p) =>
    p.tags.some((t) => member.tags.includes(t))
  )

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link
        href="/members"
        className="mb-8 inline-block text-sm font-medium text-red-500 hover:text-red-400"
      >
        ← 所有成员
      </Link>

      {/* Profile header */}
      <div className="mb-10 flex flex-col items-center gap-6 sm:flex-row sm:items-start">
        <div className="h-28 w-28 shrink-0 overflow-hidden rounded-full bg-zinc-100">
          {member.avatar ? (
            <img
              src={member.avatar}
              alt={member.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-3xl text-zinc-400">
              {member.name[0]}
            </div>
          )}
        </div>
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-bold text-zinc-900">{member.name}</h1>
          <p className="mt-1 text-zinc-500">{member.role}</p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-500">
            {member.bio}
          </p>
          <div className="mt-3 flex flex-wrap justify-center gap-1.5 sm:justify-start">
            {member.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-red-50 px-2.5 py-1 text-xs text-red-600"
              >
                {tag}
              </span>
            ))}
          </div>
          {member.github && (
            <a
              href={`https://github.com/${member.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-1.5 text-sm text-white transition-colors hover:bg-zinc-700"
            >
              GitHub @{member.github}
            </a>
          )}
        </div>
      </div>

      {/* GitHub Stats */}
      {stats && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-zinc-900">GitHub 统计</h2>
          <div className="grid gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-zinc-100 p-4 text-center">
              <div className="text-2xl font-bold text-zinc-900">
                {stats.publicRepos}
              </div>
              <div className="text-sm text-zinc-500">仓库</div>
            </div>
            <div className="rounded-xl border border-zinc-100 p-4 text-center">
              <div className="text-2xl font-bold text-zinc-900">
                {stats.totalStars}
              </div>
              <div className="text-sm text-zinc-500">Star</div>
            </div>
            <div className="rounded-xl border border-zinc-100 p-4 text-center">
              <div className="text-2xl font-bold text-zinc-900">
                {stats.followers}
              </div>
              <div className="text-sm text-zinc-500">Followers</div>
            </div>
            <div className="rounded-xl border border-zinc-100 p-4 text-center">
              <div className="text-2xl font-bold text-zinc-900">
                {stats.following}
              </div>
              <div className="text-sm text-zinc-500">Following</div>
            </div>
          </div>
          {stats.topLanguages.length > 0 && (
            <div className="mt-4">
              <GitHubLanguageBar languages={stats.topLanguages} />
            </div>
          )}
        </section>
      )}

      {/* Top Repos */}
      {topRepos.length > 0 && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-zinc-900">
            热门仓库
          </h2>
          <div className="space-y-3">
            {topRepos.map((repo) => (
              <a
                key={repo.name}
                href={repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block rounded-xl border border-zinc-100 p-4 transition-all hover:border-red-100 hover:shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-zinc-900">{repo.name}</h3>
                  <span className="flex items-center gap-1 text-sm text-zinc-400">
                    ⭐ {repo.stars}
                  </span>
                </div>
                {repo.description && (
                  <p className="mt-1 text-sm text-zinc-500">{repo.description}</p>
                )}
                {repo.language && (
                  <span className="mt-2 inline-block text-xs text-zinc-400">
                    {repo.language}
                  </span>
                )}
              </a>
            ))}
          </div>
        </section>
      )}

      {/* Member bio */}
      {member.content && (
        <section className="mb-10">
          <h2 className="mb-4 text-xl font-semibold text-zinc-900">关于</h2>
          <div
            className="prose prose-zinc max-w-none prose-a:text-red-500"
            dangerouslySetInnerHTML={{ __html: member.content }}
          />
        </section>
      )}

      {/* Related posts */}
      {memberPosts.length > 0 && (
        <section>
          <h2 className="mb-4 text-xl font-semibold text-zinc-900">相关文章</h2>
          <ul className="space-y-2">
            {memberPosts.map((post) => (
              <li key={post.slug}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="text-sm text-zinc-600 transition-colors hover:text-red-500"
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
