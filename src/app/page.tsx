import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import SectionHeading from '@/components/SectionHeading'
import PostCard from '@/components/PostCard'
import FadeInView from '@/components/FadeInView'
import { getPostListItems } from '@/lib/posts'
import { getFeaturedProjects } from '@/lib/projects'
import { getAllMembers } from '@/lib/members'
import type { Project, Member } from '@/types'

/* ── CSS 变量工具类：精选热点区块适配亮/暗色 ── */
const sectionBg = 'bg-[var(--eva-bg-alt)]'
const cardBase =
  'card-accent group flex h-full flex-col rounded-2xl border border-[var(--eva-border)] bg-[var(--eva-surface)] p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[var(--eva-crimson)]/30 hover:shadow-lg hover:shadow-[var(--eva-crimson)]/5'
const cardTitle =
  'text-lg font-bold text-[var(--eva-text)] transition-colors group-hover:text-[var(--eva-crimson)]'
const cardDesc =
  'mt-2 line-clamp-2 text-sm leading-relaxed text-[var(--eva-text-secondary)]'

/* ── 精选项目卡片 ── */
function ProjectCardHome({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className={cardBase}>
      <div className="mb-3 flex items-center gap-2">
        <span className="rounded-lg bg-[var(--eva-crimson)]/10 px-3 py-1 text-xs font-semibold text-[var(--eva-crimson)]">
          {project.category}
        </span>
        {project.featured && (
          <span className="rounded-lg bg-[var(--eva-gold)]/10 px-3 py-1 text-xs font-semibold text-[var(--eva-gold)]">
            精选
          </span>
        )}
      </div>
      <h3 className={cardTitle}>{project.title}</h3>
      <p className={cardDesc}>{project.description}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {project.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[var(--eva-border)] px-2.5 py-0.5 text-xs text-[var(--eva-text-muted)]"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  )
}

/* ── 精选文章卡片（内联） ── */
function PostCardHome({ post }: { post: any }) {
  return (
    <Link href={`/blog/${post.slug}`} className={cardBase}>
      <time className="flex items-center gap-1.5 text-xs text-[var(--eva-text-muted)]">
        <span className="inline-block h-1.5 w-1.5 rounded-full bg-[var(--eva-crimson)]" />
        {post.date}
      </time>
      <h3 className={`${cardTitle} mt-3`}>{post.title}</h3>
      <p className={cardDesc}>{post.description || post.excerpt}</p>
    </Link>
  )
}

/* ── 精选成员卡片 ── */
function MemberCardHome({ member }: { member: Member }) {
  return (
    <Link href={`/members/${member.slug}`} className={cardBase}>
      <div className="flex items-center gap-4">
        <div className="avatar-ring h-14 w-14 shrink-0 overflow-hidden rounded-full bg-[var(--eva-border)]">
          {member.avatar ? (
            <img src={member.avatar} alt={member.name} className="h-full w-full object-cover" />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-lg text-[var(--eva-text-muted)]">
              {member.name[0]}
            </div>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-bold text-[var(--eva-text)] transition-colors group-hover:text-[var(--eva-crimson)]">
            {member.name}
          </h3>
          <p className="text-sm text-[var(--eva-text-secondary)]">{member.role}</p>
        </div>
      </div>
      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[var(--eva-text-secondary)]">
        {member.bio}
      </p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
        {member.tags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-[var(--eva-crimson)]/10 px-2.5 py-0.5 text-xs text-[var(--eva-crimson)]"
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  )
}

/* ── 首页 ── */
export default function Home() {
  const latestPosts = getPostListItems().slice(0, 2)
  const featuredProjects = getFeaturedProjects().slice(0, 2)
  const members = getAllMembers().slice(0, 2)

  const showcaseItems = [
    ...(featuredProjects.length ? [{ type: 'project' as const, data: featuredProjects[0] }] : []),
    ...(latestPosts.length ? [{ type: 'post' as const, data: latestPosts[0] }] : []),
    ...(members.length ? [{ type: 'member' as const, data: members[0] }] : []),
  ]

  return (
    <div>
      <HeroSection />

      {/* ── 精选·热点 ── */}
      <section className={`${sectionBg} py-20 transition-colors`}>
        <div className="mx-auto max-w-6xl px-4">
          <FadeInView>
            <div className="mb-12 text-center">
              <span className="inline-block rounded-full border border-[var(--eva-crimson)]/20 bg-[var(--eva-crimson)]/5 px-4 py-1 text-xs font-semibold tracking-widest text-[var(--eva-crimson)] uppercase">
                Featured
              </span>
              <h2 className="heading-line mt-4 text-3xl font-black text-[var(--eva-text)]">
                精选·热点
              </h2>
              <p className="mt-3 text-sm text-[var(--eva-text-muted)]">
                汇聚近期最值得关注的项目、文章与成员
              </p>
            </div>
          </FadeInView>

          {showcaseItems.length > 0 && (
            <div className="grid gap-6 md:grid-cols-3">
              {showcaseItems.map((item, i) => (
                <FadeInView key={`${item.type}-${i}`} delay={i * 0.15} intensity={3}>
                  {item.type === 'project' && <ProjectCardHome project={item.data as Project} />}
                  {item.type === 'post' && <PostCardHome post={item.data} />}
                  {item.type === 'member' && <MemberCardHome member={item.data as Member} />}
                </FadeInView>
              ))}
            </div>
          )}

          {showcaseItems.length === 0 && (
            <p className="py-12 text-center text-sm text-[var(--eva-text-muted)]">暂无精选内容</p>
          )}
        </div>
      </section>

      {/* ── 更多文章 ── */}
      <section className="mx-auto max-w-6xl px-4 py-20">
        <FadeInView>
          <SectionHeading title="最新文章" linkHref="/blog" linkText="查看全部文章 →" />
        </FadeInView>
        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {latestPosts.map((post, i) => (
            <FadeInView key={post.slug} delay={i * 0.1} intensity={2}>
              <PostCard post={post} />
            </FadeInView>
          ))}
        </div>
      </section>

      {/* ── 成员 ── */}
      {members.length > 0 && (
        <section className={`${sectionBg} py-20 transition-colors`}>
          <div className="mx-auto max-w-6xl px-4">
            <FadeInView>
              <SectionHeading title="成员风采" linkHref="/members" linkText="查看全部成员 →" />
            </FadeInView>
            <div className="mt-10 grid gap-6 sm:grid-cols-2">
              {members.map((member, i) => (
                <FadeInView key={member.slug} delay={i * 0.1} intensity={2}>
                  <MemberCardHome member={member} />
                </FadeInView>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}
