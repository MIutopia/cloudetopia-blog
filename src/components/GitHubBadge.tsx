interface GitHubBadgeProps {
  type: 'stars' | 'forks' | 'issues'
  count: number
}

const icons = {
  stars: '⭐',
  forks: '⑂',
  issues: '!',
}

export default function GitHubBadge({ type, count }: GitHubBadgeProps) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-zinc-50 px-2 py-1 text-xs text-zinc-500">
      <span>{icons[type]}</span>
      <span className="tabular-nums">{count.toLocaleString()}</span>
    </span>
  )
}
