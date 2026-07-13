import Link from 'next/link'
import GitHubStats from './GitHubStats'
import type { Project } from '@/types'
import type { GitHubRepoStats } from '@/types'

interface ProjectCardProps {
  project: Project
  stats?: GitHubRepoStats | null
}

export default function ProjectCard({ project, stats }: ProjectCardProps) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group block rounded-xl border border-zinc-100 bg-white p-6 transition-all hover:border-red-100 hover:shadow-md"
    >
      <div className="mb-3 flex items-center gap-2">
        <span className="rounded bg-red-50 px-2 py-0.5 text-xs font-medium text-red-500">
          {project.category}
        </span>
      </div>
      <h3 className="text-lg font-semibold text-zinc-900 transition-colors group-hover:text-red-600">
        {project.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">
        {project.description}
      </p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-zinc-50 px-2 py-0.5 text-xs text-zinc-500"
          >
            {tag}
          </span>
        ))}
      </div>
      {stats && (
        <div className="mt-4 border-t border-zinc-50 pt-3">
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
