import Link from 'next/link'
import type { Member } from '@/types'
import type { GitHubUserStats } from '@/types'

interface MemberCardProps {
  member: Member
  stats?: GitHubUserStats | null
}

export default function MemberCard({ member, stats }: MemberCardProps) {
  return (
    <Link
      href={`/members/${member.slug}`}
      className="card-accent group block rounded-xl border border-zinc-100 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-100 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-red-900"
    >
      <div className="flex items-center gap-4">
        {/* Avatar with red ring glow */}
        <div className="avatar-ring h-14 w-14 shrink-0 overflow-hidden rounded-full bg-zinc-100 dark:bg-zinc-800">
          {member.avatar ? (
            <img
              src={member.avatar}
              alt={member.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-lg text-zinc-400">
              {member.name[0]}
            </div>
          )}
        </div>
        <div className="min-w-0">
          <h3 className="text-base font-semibold text-zinc-900 transition-colors group-hover:text-red-600 dark:text-zinc-100 dark:group-hover:text-red-400">
            {member.name}
          </h3>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">{member.role}</p>
        </div>
      </div>

      <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400">
        {member.bio}
      </p>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {member.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full bg-red-50 px-2 py-0.5 text-xs text-red-600 dark:bg-red-900/30 dark:text-red-400"
          >
            {tag}
          </span>
        ))}
      </div>

      {stats && (
        <div className="mt-3 flex items-center gap-3 border-t border-zinc-50 pt-3 text-xs text-zinc-400 dark:border-zinc-800 dark:text-zinc-500">
          <span>⭐ {stats.totalStars} stars</span>
          <span>● {stats.publicRepos} repos</span>
          <span>● {stats.followers} followers</span>
        </div>
      )}
    </Link>
  )
}
