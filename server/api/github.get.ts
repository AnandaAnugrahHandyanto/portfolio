export default defineCachedEventHandler(
  async () => {
    const username = 'AnandaAnugrahHandyanto'
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'ananda-portfolio-nuxt',
    }

    const [userRes, reposRes] = await Promise.all([
      $fetch<{
        login: string
        public_repos: number
        followers: number
        following: number
        html_url: string
        bio: string | null
        updated_at: string
      }>(`https://api.github.com/users/${username}`, { headers }),
      $fetch<
        Array<{
          id: number
          name: string
          description: string | null
          html_url: string
          language: string | null
          stargazers_count: number
          forks_count: number
          updated_at: string
          fork: boolean
        }>
      >(`https://api.github.com/users/${username}/repos?sort=updated&per_page=12`, { headers }),
    ])

    const ownRepos = reposRes.filter((r) => !r.fork).slice(0, 6)

    const langCounts: Record<string, number> = {}
    for (const r of reposRes) {
      if (r.language) {
        langCounts[r.language] = (langCounts[r.language] || 0) + 1
      }
    }
    const topLanguages = Object.entries(langCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count]) => ({ name, count }))

    return {
      profile: {
        login: userRes.login,
        publicRepos: userRes.public_repos,
        followers: userRes.followers,
        htmlUrl: userRes.html_url,
      },
      topLanguages,
      repos: ownRepos.map((r) => ({
        id: r.id,
        name: r.name,
        description: r.description,
        url: r.html_url,
        language: r.language,
        stars: r.stargazers_count,
        forks: r.forks_count,
        updatedAt: r.updated_at,
      })),
      fetchedAt: new Date().toISOString(),
    }
  },
  {
    maxAge: 60 * 60, // 1 hour server-side cache
    name: 'github-activity',
    getKey: () => 'ananda-github-v1',
  },
)
