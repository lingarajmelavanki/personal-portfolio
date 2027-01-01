import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Copy, CornerDownLeft, Search, SunMoon } from 'lucide-react'
import { navLinks, personalInfo, projects } from '../data/portfolio'

export default function CommandPalette({ onToggleTheme, onOpenTerminal }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)

  const close = useCallback(() => {
    setOpen(false)
    setQuery('')
    setActive(0)
  }, [])

  const scrollTo = useCallback(
    (id) => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      close()
    },
    [close]
  )

  const commands = useMemo(
    () => [
      ...navLinks.map((l) => ({
        group: 'Navigate',
        label: l.label,
        action: () => scrollTo(l.href.replace('#', '')),
      })),
      ...projects.map((p) => ({
        group: 'Projects',
        label: p.title,
        external: true,
        action: () => {
          window.open(p.github, '_blank', 'noopener,noreferrer')
          close()
        },
      })),
      {
        group: 'Actions',
        label: 'Open Interactive Terminal',
        action: () => {
          close()
          onOpenTerminal?.()
        },
      },
      {
        group: 'Actions',
        label: 'Toggle Night / Day Mode',
        icon: SunMoon,
        action: () => {
          onToggleTheme()
          close()
        },
      },
      {
        group: 'Actions',
        label: copied ? 'Email Copied' : `Copy ${personalInfo.email}`,
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(personalInfo.email)
          setCopied(true)
          setTimeout(() => setCopied(false), 1800)
          close()
        },
      },
    ],
    [scrollTo, onToggleTheme, onOpenTerminal, close, copied]
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.group.toLowerCase().includes(q)
    )
  }, [commands, query])

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setOpen((v) => !v)
      } else if (e.key === 'Escape' && open) {
        e.preventDefault()
        close()
      }
    }
    const onCustom = () => setOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('toggle-command-palette', onCustom)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('toggle-command-palette', onCustom)
    }
  }, [open, close])

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden'
      setTimeout(() => inputRef.current?.focus(), 40)
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  useEffect(() => setActive(0), [query])

  const onInputKey = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActive((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActive((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      filtered[active]?.action()
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
          className="fixed inset-0 z-[300] flex items-start justify-center pt-[14vh] px-3"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[560px] border border-line-strong overflow-hidden"
            style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
          >
            <div className="flex items-center gap-2 px-3 py-2 rule-b">
              <Search size={16} className="text-muted shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKey}
                placeholder="Jump to section, project, or action…"
                className="flex-1 bg-transparent outline-none text-[16px] text-ink placeholder:text-muted"
                aria-label="Command palette search"
              />
              <kbd className="text-[11px] uppercase tracking-[0.1em] text-muted border border-line px-1 py-[2px]">
                ESC
              </kbd>
            </div>

            <div className="max-h-[50vh] overflow-y-auto py-1">
              {filtered.length === 0 ? (
                <p className="px-3 py-6 text-center text-[14px] text-muted">No matches.</p>
              ) : (
                filtered.map((cmd, idx) => {
                  const isCurrent = idx === active
                  return (
                    <button
                      key={`${cmd.group}-${cmd.label}`}
                      onMouseEnter={() => setActive(idx)}
                      onClick={cmd.action}
                      className="w-full flex items-center justify-between px-3 py-2 text-left transition-colors"
                      style={{
                        backgroundColor: isCurrent ? 'var(--surface)' : 'transparent',
                        color: isCurrent ? 'var(--accent)' : 'var(--ink)',
                      }}
                    >
                      <span className="text-[15px] font-medium truncate">
                        <span className="text-[11px] uppercase tracking-[0.1em] text-muted mr-2">
                          {cmd.group}
                        </span>
                        {cmd.label}
                      </span>
                      {cmd.external ? (
                        <ArrowUpRight size={14} className="shrink-0" />
                      ) : isCurrent ? (
                        <CornerDownLeft size={14} className="shrink-0" />
                      ) : null}
                    </button>
                  )
                })
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
