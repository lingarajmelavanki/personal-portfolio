import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail, Heart, ArrowUp } from 'lucide-react'
import { personalInfo, navLinks } from '../../data/portfolio'

const SOCIAL_LINKS = [
  { icon: Github, href: personalInfo.github, label: 'GitHub' },
  { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: Twitter, href: personalInfo.twitter, label: 'Twitter' },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  const scrollTo = (href) => {
    document.getElementById(href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="relative border-t border-white/5 pt-16 pb-8 overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-px bg-gradient-to-r from-transparent via-violet-500/40 to-transparent" />
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-96 h-64 rounded-full bg-violet-700/5 blur-[100px] pointer-events-none" />

      <div className="section-container relative">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.4), rgba(6,182,212,0.2))',
                  border: '1px solid rgba(124,58,237,0.4)',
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
              <span className="text-lg font-bold text-slate-100" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Lingaraj Melavanki
              </span>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed max-w-sm">
              Aspiring Full Stack Developer from {personalInfo.collegeShort}, Karnataka — building full-stack
              web applications and learning the Node.js ecosystem one project at a time.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-4">Navigation</h4>
            <ul className="flex flex-col gap-2.5">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-sm text-slate-400 hover:text-violet-300 transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-xs font-mono uppercase tracking-widest text-slate-500 mb-4">Connect</h4>
            <div className="flex gap-2 mb-4">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => {
                const isExternal = href.startsWith('http')
                return (
                  <a
                    key={label}
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={label}
                    title={label}
                    className="w-9 h-9 rounded-lg flex items-center justify-center glass hover:border-violet-500/30 transition-colors"
                  >
                    <Icon size={15} className="text-slate-400" />
                  </a>
                )
              })}
            </div>
            <a href={`mailto:${personalInfo.email}`} className="text-sm text-slate-500 hover:text-violet-300 transition-colors break-all">
              {personalInfo.email}
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-600 flex items-center gap-1.5 text-center sm:text-left">
            © {year} Lingaraj Melavanki. Built with
            <Heart size={12} className="text-fuchsia-500 fill-fuchsia-500" />
            using React, Tailwind &amp; Framer Motion.
          </p>

          <motion.button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            whileHover={{ y: -2 }}
            className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-violet-300 transition-colors font-mono"
          >
            Back to top <ArrowUp size={12} />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}
