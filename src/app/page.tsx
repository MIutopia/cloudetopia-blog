import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import SectionHeading from '@/components/SectionHeading'
import PostCard from '@/components/PostCard'
import { getPostListItems } from '@/lib/posts'
import { getFeaturedProjects } from '@/lib/projects'
import { getAllMembers } from '@/lib/members'
import type { Project, Member } from '@/types'

function ProjectCardHome({ project }: { project: Project }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group rounded-xl border border-zinc-100 bg-white p-6 transition-all hover:border-red-100 hover:shadow-md"
    >
      <div className="mb-3 flex items-center gap-2">
        <span className="rounded bg-red-50 px-2 py-0.5 text-xs font-medium text-red-500">
          {project.category}
        </span>
        {project.featured && (
          <span className="rounded bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-600">
            精选
          </span>
        )}
      </div>
      <h3 className="text-lg font-semibold text-zinc-900 transition-colors group-hover:text-red-600">
        {project.title}
      </h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">
        {project.description}
      </p>
      <div className="mt-4 flex items-center gap-3 text-xs text-zinc-400">
        <span className="flex items-center gap-1">
          ⭐ {project.github}
        </span>
      </div>
    </Link>
  )
}

function MemberSpotlightHome({ member }: { member: Member }) {
  return (
    <Link
      href={`/members/${member.slug}`}
      className="group flex items-center gap-6 rounded-xl border border-zinc-100 bg-white p-6 transition-all hover:border-red-100 hover:shadow-md"
    >
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full bg-zinc-100">
        {member.avatar ? (
          <img
            src={member.avatar}
            alt={member.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xl text-zinc-400">
            {member.name[0]}
          </div>
        )}
      </div>
      <div className="min-w-0">
        <h3 className="text-lg font-semibold text-zinc-900 group-hover:text-red-600">
          {member.name}
        </h3>
        <p className="text-sm text-zinc-500">{member.role}</p>
        <p className="mt-1 line-clamp-1 text-sm text-zinc-400">{member.bio}</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {member.tags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-red-50 px-2 py-0.5 text-xs text-red-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}

export default function Home() {
  const latestPosts = getPostListItems().slice(0, 4)
  const featuredProjects = getFeaturedProjects().slice(0, 3)
  const members = getAllMembers()

  return (
    <div>
      <HeroSection />

      {/* Featured Projects */}
      <section className="mx-auto max-w-5xl px-4 py-16">
        <SectionHeading title="精选项目" linkHref="/projects" linkText="查看全部" />
        <div className="grid gap-5 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCardHome key={project.slug} project={project} />
          ))}
          {featuredProjects.length === 0 && (
            <p className="col-span-3 py-8 text-center text-zinc-400">暂无项目</p>
          )}
        </div>
      </section>

      {/* Latest Posts */}
      <section className="bg-[var(--asuka-bg-warm)] py-16">
        <div className="mx-auto max-w-5xl px-4">
          <SectionHeading title="最新文章" linkHref="/blog" linkText="查看全部" />
          <div className="grid gap-4 sm:grid-cols-2">
            {latestPosts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* Member Spotlight */}
      {members.length > 0 && (
        <section className="mx-auto max-w-5xl px-4 py-16">
          <SectionHeading title="成员风采" linkHref="/members" linkText="查看全部" />
          <div className="grid gap-4 sm:grid-cols-2">
            {members.map((member) => (
              <MemberSpotlightHome key={member.slug} member={member} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
