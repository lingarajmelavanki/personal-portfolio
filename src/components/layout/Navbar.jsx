import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download, Command } from 'lucide-react'
import toast from 'react-hot-toast'
import { navLinks, personalInfo } from '../../data/portfolio'
import { useActiveSection, useScrollY } from '../../hooks/useActiveSection'
import ThemeToggle from '../ui/ThemeToggle'

export default function Navbar() {
  const { activeSection, scrollProgress } = useActiveSection()
  const scrollY = useScrollY()
  const [mobileOpen, setMobileOpen] = useState(false)
  const isScrolled = scrollY > 50

  const scrollTo = (href) => {
    const id = href.replace('#', '')
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setMobileOpen(false)
  }

  const handleResumeClick = (e) => {
    if (!personalInfo.resumeUrl) {
      e.preventDefault()
      toast('Resume PDF coming soon — feel free to reach out via email!', { icon: '📄' })
    }
  }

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

  return (
    <>
      {/* Scroll progress bar */}
      <div
        className="fixed top-0 left-0 z-[100] h-[2px]"
        style={{
          width: `${scrollProgress}%`,
          background: 'linear-gradient(90deg, #7c3aed, #06b6d4, #d946ef)',
          boxShadow: '0 0 8px rgba(124,58,237,0.6)',
          transition: 'width 0.1s linear',
        }}
      />

      <motion.header
        initial={{ y: -80 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
        style={{
          background: isScrolled
            ? 'rgb(var(--canvas) / 0.85)'
            : 'transparent',
          backdropFilter: isScrolled ? 'blur(24px) saturate(160%)' : 'none',
          borderBottom: isScrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
        }}
      >
        <div className="section-container">
          <nav className="flex items-center justify-between h-16 lg:h-[4.5rem]">
            {/* Logo */}
            <motion.a
              href="#hero"
              onClick={(e) => { e.preventDefault(); scrollTo('#hero') }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2.5 group"
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                style={{
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.4), rgba(6,182,212,0.2))',
                  border: '1px solid rgba(124,58,237,0.4)',
                  boxShadow: '0 0 16px rgba(124,58,237,0.25)',
                }}
              >
                <span
                  className="text-sm font-bold"
                  style={{
                    background: 'linear-gradient(135deg, #a78bfa, #22d3ee)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  LM
                </span>
              </div>
              <div className="hidden sm:block">
                <span
                  className="text-sm font-semibold text-slate-200"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                >
                  Lingaraj
                </span>
                <span className="ml-1 text-xs text-slate-500 font-mono">/ dev</span>
              </div>
            </motion.a>

            {/* Desktop nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.replace('#', '')
                return (
                  <button
                    key={link.href}
                    onClick={() => scrollTo(link.href)}
                    className="relative px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                    style={{
                      color: isActive ? '#a78bfa' : '#94a3b8',
                    }}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-active"
                        className="absolute inset-0 rounded-lg"
                        style={{ background: 'rgba(124,58,237,0.12)' }}
                        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      />
                    )}
                    <span className="relative">{link.label}</span>
                  </button>
                )
              })}
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <ThemeToggle />

              {/* Command palette trigger */}
              <button
                onClick={() => window.dispatchEvent(new Event('toggle-command-palette'))}
                className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs text-slate-500 transition-all hover:text-slate-300 hover:bg-slate-800/60 border border-slate-800 hover:border-slate-700"
              >
                <Command size={12} />
                <span>⌘K</span>
              </button>

              {/* Resume button */}
              <motion.a
                href={personalInfo.resumeUrl || '#'}
                onClick={handleResumeClick}
                download={Boolean(personalInfo.resumeUrl) || undefined}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                style={{
                  background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                  boxShadow: '0 0 16px rgba(124,58,237,0.3)',
                  color: 'white',
                }}
              >
                <Download size={13} />
                Resume
              </motion.a>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileOpen}
                className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 transition-colors"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-y-0 right-0 z-40 w-72 flex flex-col"
            style={{
              background: 'rgb(var(--panel) / 0.97)',
              backdropFilter: 'blur(40px)',
              borderLeft: '1px solid rgba(255,255,255,0.06)',
            }}
          >
            <div className="flex-1 pt-20 px-6">
              <p className="text-xs text-slate-600 font-mono uppercase tracking-widest mb-4">Navigation</p>
              <nav className="flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    onClick={() => scrollTo(link.href)}
                    className="flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all"
                    style={{
                      color: activeSection === link.href.replace('#', '') ? '#a78bfa' : '#94a3b8',
                      background: activeSection === link.href.replace('#', '') ? 'rgba(124,58,237,0.12)' : 'transparent',
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{
                        background: activeSection === link.href.replace('#', '') ? '#7c3aed' : 'rgba(148,163,184,0.3)',
                      }}
                    />
                    <span className="font-medium">{link.label}</span>
                  </motion.button>
                ))}
              </nav>

              <div className="mt-8 pt-6 border-t border-slate-800">
                <a
                  href={personalInfo.resumeUrl || '#'}
                  onClick={handleResumeClick}
                  download={Boolean(personalInfo.resumeUrl) || undefined}
                  className="flex items-center justify-center gap-2 w-full py-3 rounded-xl font-medium text-white text-sm"
                  style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
                >
                  <Download size={14} />
                  Download Resume
                </a>
              </div>
            </div>

            <div className="px-6 py-6 border-t border-slate-800">
              <p className="text-xs text-slate-600 font-mono truncate">{personalInfo.email}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-30 bg-black/60 lg:hidden"
            onClick={() => setMobileOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
