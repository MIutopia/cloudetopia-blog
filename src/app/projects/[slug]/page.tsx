import { notFound } from 'next/navigation'
import Link from 'next/link'
import GitHubStats from '@/components/GitHubStats'
import { getProjectBySlug, getAllProjectSlugs } from '@/lib/projects'
import { fetchRepoStats } from '@/lib/github'
import type { Metadata } from 'next'

export const revalidate = 3600

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const stats = project.github ? await fetchRepoStats(project.github) : null

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link
        href="/projects"
        className="mb-8 inline-block text-sm font-medium text-red-500 hover:text-red-400"
      >
        ← 所有项目
      </Link>

      <article>
        <header className="mb-8">
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded bg-red-50 px-2 py-0.5 text-xs font-medium text-red-500">
              {project.category}
            </span>
          </div>
          <h1 className="mb-3 text-3xl font-bold text-zinc-900">{project.title}</h1>
          <p className="mb-4 text-lg text-zinc-500">{project.description}</p>

          {/* GitHub + Demo links */}
          <div className="mb-4 flex flex-wrap gap-3">
            {project.github && (
              <a
                href={`https://github.com/${project.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-zinc-900 px-4 py-1.5 text-sm text-white transition-colors hover:bg-zinc-700"
              >
                <span>GitHub</span>
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 px-4 py-1.5 text-sm text-zinc-600 transition-colors hover:border-red-200 hover:text-red-500"
              >
                <span>🔗 在线演示</span>
              </a>
            )}
          </div>

          {/* GitHub stats */}
          {stats && (
            <GitHubStats
              stars={stats.stars}
              forks={stats.forks}
              language={stats.language}
              lastUpdated={stats.pushedAt}
            />
          )}

          {/* Tags */}
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-zinc-50 px-3 py-1 text-xs text-zinc-500"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Content */}
        {project.content && (
          <div
            className="prose prose-zinc mx-auto max-w-none prose-headings:font-semibold prose-a:text-red-500 prose-img:rounded-xl prose-code:rounded prose-code:bg-zinc-100 prose-code:px-1.5 prose-code:py-0.5"
            dangerouslySetInnerHTML={{ __html: project.content }}
          />
        )}
      </article>
    </div>
  )
}
