import { useEffect, useState } from 'react'
import { personalInfo, githubFallback } from '../data/portfolio'

const CACHE_KEY = 'gh-live-data-v1'
const CACHE_TTL_MS = 10 * 60 * 1000 // 10 minutes

/**
 * Fetches live public profile & repo metadata from the GitHub REST API.
 * Caches results in sessionStorage and falls back gracefully if rate-limited.
 */
export function useGitHubData() {
  const [state, setState] = useState({
    loading: true,
    isLive: false,
    profile: {
      publicRepos: githubFallback.publicRepos,
      followers: githubFallback.followers,
    },
    repos: [],
    repoMap: {},
    totalStars: githubFallback.totalStars,
    languageBreakdown: [],
    lastPush: null,
  })

  useEffect(() => {
    let cancelled = false

    const applyPayload = (profile, repos, isLive) => {
      const ownRepos = repos.filter((r) => !r.fork)
      const repoMap = {}
      const langCounts = {}
      let totalStars = 0
      let lastPush = null

      ownRepos.forEach((r) => {
        repoMap[r.name] = {
          stars: r.stargazers_count || 0,
          language: r.language,
          description: r.description,
          pushedAt: r.pushed_at,
          url: r.html_url,
          homepage: r.homepage,
        }
        totalStars += r.stargazers_count || 0
        if (r.language) {
          langCounts[r.language] = (langCounts[r.language] || 0) + 1
        }
        if (r.pushed_at && (!lastPush || new Date(r.pushed_at) > new Date(lastPush))) {
          lastPush = r.pushed_at
        }
      })

      const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0)
      const languageBreakdown = Object.entries(langCounts)
        .sort((a, b) => b[1] - a[1])
        .map(([name, count]) => ({
          name,
          count,
          pct: totalLangRepos ? Math.round((count / totalLangRepos) * 100) : 0,
        }))

      if (!cancelled) {
        setState({
          loading: false,
          isLive,
          profile: {
            publicRepos: ownRepos.length || profile.public_repos || githubFallback.publicRepos,
            followers: typeof profile.followers === 'number' ? profile.followers : githubFallback.followers,
          },
          repos: ownRepos.slice(0, 6),
          repoMap,
          totalStars,
          languageBreakdown,
          lastPush,
        })
      }
    }

    try {
      const raw = sessionStorage.getItem(CACHE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Date.now() - parsed.ts < CACHE_TTL_MS) {
          applyPayload(parsed.profile, parsed.repos, true)
          return () => { cancelled = true }
        }
      }
    } catch {
      // Ignore storage errors
    }

    const controller = new AbortController()
    const user = personalInfo.githubUsername

    Promise.all([
      fetch(`https://api.github.com/users/${user}`, { signal: controller.signal }),
      fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed`, {
        signal: controller.signal,
      }),
    ])
      .then(async ([pRes, rRes]) => {
        if (!pRes.ok || !rRes.ok) throw new Error('GitHub API unavailable')
        const [profile, repos] = await Promise.all([pRes.json(), rRes.json()])
        if (!Array.isArray(repos)) throw new Error('Unexpected GitHub response')
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), profile, repos }))
        } catch {
          // Ignore quota errors
        }
        applyPayload(profile, repos, true)
      })
      .catch(() => {
        if (!cancelled) {
          setState((prev) => ({ ...prev, loading: false, isLive: false }))
        }
      })

    return () => {
      cancelled = true
      controller.abort()
    }
  }, [])

  return state
}
