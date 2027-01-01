import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, Terminal, X, Command } from 'lucide-react'
import { navLinks, personalInfo } from '../data/portfolio'

export default function Navbar({ isDay, scrollProgress, onToggleTheme, onOpenTerminal }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [mobileOpen])

  const jumpTo = (href) => {
    setMobileOpen(false)
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300"
        style={{
          backgroundColor: scrolled ? 'var(--header-bg)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid var(--line)' : '1px solid transparent',
        }}
      >
        <div className="container-editorial flex items-center justify-between h-[72px]">
          {/* Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              window.scrollTo({ top: 0, behavior: 'smooth' })
            }}
            className="inline-flex items-baseline gap-1 font-serif italic text-[26px] leading-none text-ink hover:opacity-80 transition-opacity"
          >
            {personalInfo.firstName}
            <span className="inline-block w-1 h-1 rounded-full bg-accent ml-[2px]" aria-hidden="true" />
          </a>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-3" aria-label="Primary">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => jumpTo(link.href)}
                className="link-rule text-[14px] font-medium text-muted hover:text-ink"
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-1 sm:gap-2">
            {/* Terminal button */}
            <button
              type="button"
              onClick={onOpenTerminal}
              title="Open interactive terminal"
              aria-label="Open interactive terminal"
              className="w-[40px] h-[40px] rounded-full border border-line flex items-center justify-center text-ink hover:border-accent hover:text-accent active:scale-90 transition-all"
            >
              <Terminal size={15} />
            </button>

            {/* Command palette button */}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event('toggle-command-palette'))}
              className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded-full border border-line text-[13px] font-medium text-muted hover:text-ink hover:border-line-strong active:scale-95 transition-all"
              aria-label="Open command palette"
            >
              <Command size={14} />
              <span>K</span>
            </button>

            {/* Dark / Light toggle */}
            <button
              onClick={onToggleTheme}
              title={isDay ? 'Switch to dark mode' : 'Switch to light mode'}
              aria-label={isDay ? 'Switch to dark mode' : 'Switch to light mode'}
              className="w-[40px] h-[40px] rounded-full border border-line flex items-center justify-center text-ink hover:border-accent hover:text-accent active:scale-90 transition-all"
            >
              {isDay ? <Moon size={16} /> : <Sun size={16} />}
            </button>

            {/* Mobile drawer trigger */}
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden w-[40px] h-[40px] rounded-full border border-line flex items-center justify-center text-ink active:scale-90 transition-transform"
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Hairline scroll progression bar (Night → Day progress) */}
        <div className="h-[2px] w-full bg-transparent">
          <div
            className="h-full bg-accent origin-left"
            style={{ transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})` }}
          />
        </div>
      </header>

      {/* Mobile navigation overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden flex flex-col justify-between px-3 py-12"
            style={{ backgroundColor: 'var(--bg)' }}
          >
            <nav className="flex flex-col gap-2 mt-4" aria-label="Mobile">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => jumpTo(link.href)}
                  className="text-left font-serif italic text-[38px] sm:text-[48px] leading-tight text-ink hover:text-accent transition-colors rule-b pb-1"
                >
                  {link.label}
                </motion.button>
              ))}
            </nav>

            <div className="flex items-center justify-between text-ui text-muted">
              <a href={`mailto:${personalInfo.email}`} className="link-rule">
                {personalInfo.email}
              </a>
              <span className="text-[13px]">{personalInfo.batch}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
