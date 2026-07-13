import { getAllMembers } from '@/lib/members'
import MemberCard from '@/components/MemberCard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: '成员',
  description: 'CloudEtopya 社区成员',
}

export default function MembersPage() {
  const members = getAllMembers()

  return (
    <div className="mx-auto max-w-5xl px-4 py-12">
      <h1 className="mb-2 text-3xl font-bold text-zinc-900">成员</h1>
      <p className="mb-8 text-zinc-500">共 {members.length} 位成员</p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((member) => (
          <MemberCard key={member.slug} member={member} />
        ))}
        {members.length === 0 && (
          <p className="col-span-full py-12 text-center text-zinc-400">
            暂无成员
          </p>
        )}
      </div>
    </div>
  )
}
