import type { GitHubUserStats, GitHubRepoStats } from '@/types'

const GITHUB_API = 'https://api.github.com'

export async function fetchUserStats(
  username: string
): Promise<GitHubUserStats | null> {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`${GITHUB_API}/users/${username}`, {
        next: { revalidate: 3600 },
      }),
      fetch(
        `${GITHUB_API}/users/${username}/repos?per_page=100&sort=pushed`,
        { next: { revalidate: 3600 } }
      ),
    ])

    if (!userRes.ok || !reposRes.ok) return null

    const user = await userRes.json()
    const repos = await reposRes.json()

    const totalStars = repos.reduce(
      (sum: number, r: any) => sum + (r.stargazers_count || 0),
      0
    )

    // Calculate language distribution
    const langBytes: Record<string, number> = {}
    repos.forEach((r: any) => {
      if (r.language) {
        langBytes[r.language] = (langBytes[r.language] || 0) + 1
      }
    })
    const totalLangs = Object.values(langBytes).reduce(
      (a, b) => a + b,
      0
    ) as number
    const topLanguages = Object.entries(langBytes)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5)
      .map(([language, count]) => ({
        language,
        percentage: Math.round((count / totalLangs) * 100),
      }))

    return {
      publicRepos: user.public_repos,
      followers: user.followers,
      following: user.following,
      totalStars,
      topLanguages,
    }
  } catch {
    return null
  }
}

export async function fetchRepoStats(
  repo: string
): Promise<GitHubRepoStats | null> {
  try {
    const res = await fetch(`${GITHUB_API}/repos/${repo}`, {
      next: { revalidate: 3600 },
    })
    if (!res.ok) return null

    const data = await res.json()
    return {
      stars: data.stargazers_count,
      forks: data.forks_count,
      openIssues: data.open_issues_count,
      language: data.language || '',
      topics: data.topics || [],
      pushedAt: data.pushed_at,
      license: data.license?.spdx_id,
    }
  } catch {
    return null
  }
}

export async function fetchUserTopRepos(
  username: string,
  count = 6
): Promise<
  { name: string; description: string; stars: number; language: string; url: string }[]
> {
  try {
    const res = await fetch(
      `${GITHUB_API}/users/${username}/repos?per_page=${count}&sort=stars&direction=desc`,
      { next: { revalidate: 3600 } }
    )
    if (!res.ok) return []

    const repos = await res.json()
    return repos.map((r: any) => ({
      name: r.name,
      description: r.description || '',
      stars: r.stargazers_count,
      language: r.language || '',
      url: r.html_url,
    }))
  } catch {
    return []
  }
}
