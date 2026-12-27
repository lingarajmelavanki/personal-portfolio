import { useState, useEffect, useMemo, useCallback, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, Home, User, BarChart3, FolderGit2, GitBranch, Award, Trophy, Mail,
  Github, Linkedin, Twitter, Sparkles, Copy, Download, Cpu, Code2,
  CornerDownLeft, ArrowUp, ArrowDown, Command,
} from 'lucide-react'
import toast from 'react-hot-toast'
import { personalInfo } from '../../data/portfolio'
import { useTheme } from '../../hooks/useTheme'

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const { toggleTheme } = useTheme()

  const close = useCallback(() => {
    setIsOpen(false)
    setQuery('')
    setActiveIndex(0)
  }, [])

  const scrollTo = useCallback((id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    close()
  }, [close])

  const commands = useMemo(() => [
    { group: 'Navigate', label: 'Home', icon: Home, keywords: 'hero top start', action: () => scrollTo('hero') },
    { group: 'Navigate', label: 'About Me', icon: User, keywords: 'bio intro education goals', action: () => scrollTo('about') },
    { group: 'Navigate', label: 'Skills Dashboard', icon: Code2, keywords: 'languages frontend backend database tools', action: () => scrollTo('skills') },
    { group: 'Navigate', label: 'Tech Stack', icon: Cpu, keywords: 'technologies tools 3d', action: () => scrollTo('techstack') },
    { group: 'Navigate', label: 'Projects', icon: FolderGit2, keywords: 'car bus student management work portfolio', action: () => scrollTo('projects') },
    { group: 'Navigate', label: 'Experience & Journey', icon: GitBranch, keywords: 'timeline roadmap learning backend', action: () => scrollTo('experience') },
    { group: 'Navigate', label: 'GitHub Analytics', icon: BarChart3, keywords: 'github stats charts commits activity', action: () => scrollTo('analytics') },
    { group: 'Navigate', label: 'Certifications', icon: Award, keywords: 'courses certificates filter', action: () => scrollTo('certifications') },
    { group: 'Navigate', label: 'Achievements', icon: Trophy, keywords: 'milestones counters academic', action: () => scrollTo('achievements') },
    { group: 'Navigate', label: 'Contact', icon: Mail, keywords: 'email form message hire reach', action: () => scrollTo('contact') },

    { group: 'Projects', label: 'Car Manufacturing Management System', icon: FolderGit2, keywords: 'car manufacturing nodejs express mysql jwt', action: () => scrollTo('projects') },
    { group: 'Projects', label: 'Mysore Bus Tracking Application', icon: FolderGit2, keywords: 'bus tracking mysore transit routes', action: () => scrollTo('projects') },
    { group: 'Projects', label: 'Student Management System', icon: FolderGit2, keywords: 'student crud management database', action: () => scrollTo('projects') },

    { group: 'Social', label: 'Open GitHub Profile', icon: Github, keywords: 'github code repos source', action: () => { window.open(personalInfo.github, '_blank', 'noopener,noreferrer'); close() } },
    { group: 'Social', label: 'Open LinkedIn Profile', icon: Linkedin, keywords: 'linkedin connect network', action: () => { window.open(personalInfo.linkedin, '_blank', 'noopener,noreferrer'); close() } },
    { group: 'Social', label: 'Open Twitter / X Profile', icon: Twitter, keywords: 'twitter x', action: () => { window.open(personalInfo.twitter, '_blank', 'noopener,noreferrer'); close() } },

    {
      group: 'Actions', label: 'Toggle Theme (Nebula / Aurora)', icon: Sparkles, keywords: 'dark light mode theme aurora nebula',
      action: () => { toggleTheme(); close() },
    },
    {
      group: 'Actions', label: 'Copy Email Address', icon: Copy, keywords: 'email contact copy clipboard',
      action: () => {
        navigator.clipboard?.writeText(personalInfo.email)
        toast.success('Email copied to clipboard')
        close()
      },
    },
    {
      group: 'Actions', label: 'Download Resume', icon: Download, keywords: 'cv resume pdf download',
      action: () => {
        if (personalInfo.resumeUrl) {
          window.open(personalInfo.resumeUrl, '_blank', 'noopener,noreferrer')
        } else {
          toast('Resume PDF coming soon — feel free to reach out via email!', { icon: '📄' })
        }
        close()
      },
    },
  ], [scrollTo, toggleTheme, close])

  const filtered = useMemo(() => {
    if (!query.trim()) return commands
    const q = query.toLowerCase()
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.keywords?.includes(q) || c.group.toLowerCase().includes(q)
    )
  }, [query, commands])

  const grouped = useMemo(() => {
    const map = {}
    filtered.forEach((c, i) => {
      if (!map[c.group]) map[c.group] = []
      map[c.group].push({ ...c, _index: i })
    })
    return map
  }, [filtered])

  // Global open shortcuts
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setIsOpen((v) => !v)
      } else if (e.key === 'Escape' && isOpen) {
        e.preventDefault()
        close()
      }
    }
    const onCustomOpen = () => setIsOpen(true)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('toggle-command-palette', onCustomOpen)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('toggle-command-palette', onCustomOpen)
    }
  }, [isOpen, close])

  // Lock scroll + focus input when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setTimeout(() => inputRef.current?.focus(), 50)
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => setActiveIndex(0), [query])

  useEffect(() => {
    const el = listRef.current?.querySelector(`[data-cmd-index="${activeIndex}"]`)
    el?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex])

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      close()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, Math.max(filtered.length - 1, 0)))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      filtered[activeIndex]?.action()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
          className="fixed inset-0 z-[300] flex items-start justify-center pt-[12vh] sm:pt-[16vh] px-4"
          style={{ background: 'rgba(2,2,9,0.7)', backdropFilter: 'blur(6px)' }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-2xl glass-strong overflow-hidden shadow-card-hover"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 sm:px-5 py-4 border-b border-white/10">
              <Search size={18} className="text-slate-500 shrink-0" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search sections, projects, actions..."
                className="flex-1 bg-transparent outline-none text-sm text-slate-200 placeholder-slate-500"
                aria-label="Command palette search"
              />
              <kbd className="hidden sm:flex items-center gap-1 text-[10px] font-mono text-slate-500 px-1.5 py-0.5 rounded border border-white/10">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div ref={listRef} className="max-h-[50vh] overflow-y-auto cmd-scrollbar py-2">
              {filtered.length === 0 && (
                <p className="px-5 py-8 text-center text-sm text-slate-500">No results for &ldquo;{query}&rdquo;</p>
              )}

              {Object.entries(grouped).map(([group, items]) => (
                <div key={group} className="mb-1">
                  <p className="px-5 py-1.5 text-[10px] font-mono uppercase tracking-widest text-slate-600">{group}</p>
                  {items.map((cmd) => {
                    const isActive = cmd._index === activeIndex
                    return (
                      <button
                        key={cmd.label}
                        data-cmd-index={cmd._index}
                        onClick={cmd.action}
                        onMouseEnter={() => setActiveIndex(cmd._index)}
                        className="w-full flex items-center gap-3 px-5 py-2.5 text-left transition-colors"
                        style={{ background: isActive ? 'rgba(124,58,237,0.12)' : 'transparent' }}
                      >
                        <div
                          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: isActive ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.04)' }}
                        >
                          <cmd.icon size={14} className={isActive ? 'text-violet-300' : 'text-slate-400'} />
                        </div>
                        <span className={`text-sm flex-1 truncate ${isActive ? 'text-slate-100 font-medium' : 'text-slate-400'}`}>
                          {cmd.label}
                        </span>
                        {isActive && <CornerDownLeft size={14} className="text-slate-500 shrink-0" />}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>

            {/* Footer hints */}
            <div className="hidden sm:flex items-center gap-4 px-5 py-3 border-t border-white/10 text-[10px] text-slate-500 font-mono">
              <span className="flex items-center gap-1"><ArrowUp size={11} /><ArrowDown size={11} /> Navigate</span>
              <span className="flex items-center gap-1"><CornerDownLeft size={11} /> Select</span>
              <span className="flex items-center gap-1 ml-auto"><Command size={11} />K to toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
