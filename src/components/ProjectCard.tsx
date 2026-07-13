import Link from 'next/link'
import GitHubStats from './GitHubStats'
import type { Project } from '@/types'
import type { GitHubRepoStats } from '@/types'

interface ProjectCardProps {
  project: Project
  stats?: GitHubRepoStats | null
}

const CATEGORY_COLORS: Record<string, string> = {
  Web: 'bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400',
  CLI: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
  DevOps: 'bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400',
  AI: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-900/30 dark:text-cyan-400',
  工具: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
  文档: 'bg-sky-50 text-sky-600 dark:bg-sky-900/30 dark:text-sky-400',
}

function getCategoryColor(category: string): string {
  return CATEGORY_COLORS[category] || 'bg-red-50 text-red-500 dark:bg-red-900/30 dark:text-red-400'
}

export default function ProjectCard({ project, stats }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="card-accent group block rounded-xl border border-zinc-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-100 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-red-900"
    >
      <div className="mb-3 flex items-center gap-2">
        <span className={`rounded px-2 py-0.5 text-xs font-medium ${getCategoryColor(project.category)}`}>
          {project.category}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-zinc-900 transition-colors group-hover:text-red-600 dark:text-zinc-100 dark:group-hover:text-red-400">
        {project.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-zinc-50 px-2 py-0.5 text-xs text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400"
          >
            {tag}
          </span>
        ))}
      </div>
      {stats && (
        <div className="mt-4 border-t border-zinc-50 pt-3 dark:border-zinc-800">
          <GitHubStats
            stars={stats.stars}
            forks={stats.forks}
            language={stats.language}
            lastUpdated={stats.pushedAt}
          />
        </div>
      )}
    </Link>
  )
}
