interface GitHubStatsProps {
  stars: number
  forks: number
  language: string
  lastUpdated?: string
}

function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime()
  const days = Math.floor(diff / 86400000)
  if (days < 1) return '今天'
  if (days < 7) return `${days} 天前`
  if (days < 30) return `${Math.floor(days / 7)} 周前`
  if (days < 365) return `${Math.floor(days / 30)} 个月前`
  return `${Math.floor(days / 365)} 年前`
}

export default function GitHubStats({
  stars,
  forks,
  language,
  lastUpdated,
}: GitHubStatsProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 text-sm text-zinc-500">
      <span className="flex items-center gap-1">
        <span>⭐</span>
        <span className="tabular-nums">{stars.toLocaleString()}</span>
        <span className="hidden sm:inline">stars</span>
      </span>
      <span className="flex items-center gap-1">
        <span>⑂</span>
        <span className="tabular-nums">{forks.toLocaleString()}</span>
        <span className="hidden sm:inline">forks</span>
      </span>
      {language && (
        <span className="flex items-center gap-1">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-zinc-400" />
          {language}
        </span>
      )}
      {lastUpdated && (
        <span className="text-xs text-zinc-400">
          更新于 {timeAgo(lastUpdated)}
        </span>
      )}
    </div>
  )
}
