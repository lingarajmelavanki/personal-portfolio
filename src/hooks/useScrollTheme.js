import { useEffect, useState, useCallback, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const DARK_START = {
  '--bg': '#0d0d0c',
  '--surface': '#171614',
  '--ink': '#f2efe9',
  '--ink-muted': '#a8a296',
  '--line': 'rgba(242, 239, 233, 0.13)',
  '--line-strong': 'rgba(242, 239, 233, 0.30)',
  '--header-bg': 'rgba(13, 13, 12, 0.86)',
}

// Gentle, eye-comfortable warm dusk shift on scroll (never flashes bright!)
const DARK_DUSK = {
  '--bg': '#191715',
  '--surface': '#24211e',
  '--ink': '#f2efe9',
  '--ink-muted': '#b2aca0',
  '--line': 'rgba(242, 239, 233, 0.15)',
  '--line-strong': 'rgba(242, 239, 233, 0.34)',
  '--header-bg': 'rgba(25, 23, 21, 0.88)',
}

const LIGHT_VARS = {
  '--bg': '#f4f1ea',
  '--surface': '#e5e0d6',
  '--ink': '#141413',
  '--ink-muted': '#524e46',
  '--line': 'rgba(20, 20, 19, 0.14)',
  '--line-strong': 'rgba(20, 20, 19, 0.34)',
  '--header-bg': 'rgba(244, 241, 234, 0.9)',
}

/**
 * Calm, eye-friendly scroll atmosphere:
 * - Default (Dark): stays comfortably dark while gently warming from obsidian
 *   (#0d0d0c) to dusk charcoal (#191715) via GSAP ScrollTrigger (>12:1 contrast always).
 * - Light mode: only activated when the user explicitly clicks the theme toggle,
 *   so scrolling never flashes bright paper in the user's eyes.
 */
export function useScrollTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
    } catch {
      return 'dark'
    }
  })
  const [progress, setProgress] = useState(0)
  const tweenRef = useRef(null)

  const isDay = theme === 'light'

  // Track overall scroll progress hairline independently
  useEffect(() => {
    const trigger = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => setProgress(self.progress),
    })
    return () => trigger.kill()
  }, [])

  useEffect(() => {
    const root = document.documentElement
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    try {
      localStorage.setItem('portfolio-theme', theme)
    } catch {
      // Ignore storage errors
    }

    tweenRef.current?.kill()

    if (isDay) {
      if (prefersReduced) {
        gsap.set(root, LIGHT_VARS)
      } else {
        tweenRef.current = gsap.to(root, {
          ...LIGHT_VARS,
          duration: 0.45,
          ease: 'power2.out',
        })
      }
      return
    }

    // Dark mode: apply base palette immediately, then gently warm on scroll
    if (prefersReduced) {
      gsap.set(root, DARK_START)
      return
    }

    tweenRef.current = gsap.to(root, {
      ...DARK_START,
      duration: 0.4,
      ease: 'power2.out',
    })

    const ctx = gsap.context(() => {
      gsap.fromTo(
        root,
        {
          '--bg': DARK_START['--bg'],
          '--surface': DARK_START['--surface'],
          '--header-bg': DARK_START['--header-bg'],
        },
        {
          '--bg': DARK_DUSK['--bg'],
          '--surface': DARK_DUSK['--surface'],
          '--header-bg': DARK_DUSK['--header-bg'],
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            trigger: document.body,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.5,
          },
        }
      )
    })

    return () => {
      tweenRef.current?.kill()
      ctx.revert()
    }
  }, [theme, isDay])

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }, [])

  return { mode: theme, isDay, progress, toggleTheme, resetAuto: toggleTheme }
}
