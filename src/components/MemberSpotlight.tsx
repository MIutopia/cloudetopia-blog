import Link from 'next/link'
import type { Member } from '@/types'

export default function MemberSpotlight({ member }: { member: Member }) {
  return (
    <Link
      href={`/members/${member.slug}`}
      className="group flex items-center gap-6 rounded-xl border border-zinc-100 bg-white p-6 transition-all hover:border-red-100 hover:shadow-md"
    >
      <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full bg-zinc-100">
        {member.avatar ? (
          <img
            src={member.avatar}
            alt={member.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-2xl text-zinc-400">
            {member.name[0]}
          </div>
        )}
      </div>
      <div className="min-w-0">
        <h3 className="text-xl font-semibold text-zinc-900 group-hover:text-red-600">
          {member.name}
        </h3>
        <p className="text-sm text-zinc-500">{member.role}</p>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-500">
          {member.bio}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {member.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-red-50 px-2.5 py-1 text-xs text-red-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  )
}
