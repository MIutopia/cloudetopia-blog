import ProjectCard from './ProjectCard'
import { getFeaturedProjects } from '@/lib/projects'

export default function FeaturedProjects() {
  const projects = getFeaturedProjects()
  if (!projects.length) return null

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </div>
  )
}
