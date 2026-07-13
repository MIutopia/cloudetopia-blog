import { getAllProjects } from '@/lib/projects'
import ProjectCard from '@/components/ProjectCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '项目',
  description: 'CloudEtopya 的项目展示',
}

export default function ProjectsPage() {
  const projects = getAllProjects()

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-zinc-900">项目</h1>
      <p className="mb-8 text-zinc-500">共 {projects.length} 个项目</p>
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
        {projects.length === 0 && (
          <p className="col-span-full py-12 text-center text-zinc-400">
            暂无项目
          </p>
        )}
      </div>
    </div>
  )
}
