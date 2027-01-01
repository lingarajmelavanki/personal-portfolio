import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, Download, Terminal } from 'lucide-react'
import ActionButton from './ui/ActionButton'
import { personalInfo } from '../data/portfolio'

const HeroGlassCard = lazy(() => import('./HeroGlassCard'))

function formatShortDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
}

export default function Hero({ github, onOpenTerminal }) {
  const hasResume = Boolean(personalInfo.resumeUrl)

  const handleResumeAction = () => {
    if (hasResume) {
      window.open(personalInfo.resumeUrl, '_blank', 'noopener,noreferrer')
    } else {
      document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-16 pb-6 md:pb-8"
    >
      <div className="container-editorial flex-1 flex flex-col justify-center">
        {/* Eyebrow identity */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center gap-2 mb-3"
        >
          <span className="inline-block w-1 h-1 rounded-full bg-accent shrink-0" aria-hidden="true" />
          <p className="text-[12px] sm:text-[14px] uppercase tracking-[0.14em] text-muted font-medium">
            {personalInfo.role} · {personalInfo.collegeShort}, Bengaluru · {personalInfo.batch}
          </p>
        </motion.div>

        {/* Swiss 12-col split: Editorial headline + Interactive 3D Glass Card */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-4 items-center">
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="text-display font-serif font-normal text-ink"
            >
              Understanding systems{' '}
              <em className="italic text-accent">under the hood</em>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-[680px] text-[17px] sm:text-[20px] leading-[1.6] text-muted"
            >
              {personalInfo.summary}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center gap-2"
            >
              <ActionButton
                variant="cta"
                icon={ArrowDownRight}
                onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Explore Projects
              </ActionButton>

              <ActionButton
                variant="outline"
                icon={hasResume ? Download : ArrowDownRight}
                onClick={handleResumeAction}
              >
                {hasResume ? 'Download Resume' : 'Resume'}
              </ActionButton>

              <button
                type="button"
                onClick={onOpenTerminal}
                className="btn-outline-editorial"
                aria-label="Open interactive developer terminal"
              >
                <Terminal size={15} />
                <span>Terminal</span>
              </button>
            </motion.div>

            {/* Quiet profile links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.28 }}
              className="mt-4 flex flex-wrap items-center gap-3 text-[14px] font-medium text-muted"
            >
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-rule text-ink"
              >
                GitHub <ArrowUpRight size={14} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-rule text-ink"
              >
                LinkedIn <ArrowUpRight size={14} />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="link-rule"
              >
                {personalInfo.email}
              </a>
            </motion.div>
          </div>

          {/* Interactive 3D Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <Suspense
              fallback={
                <div className="w-full h-[380px] sm:h-[440px] lg:h-[500px] flex items-center justify-center text-muted text-[14px]">
                  Loading 3D card…
                </div>
              }
            >
              <HeroGlassCard />
            </Suspense>
          </motion.div>
        </div>
      </div>

      {/* Bottom hairline live metadata strip (strictly real data) */}
      <div className="container-editorial mt-8">
        <div className="rule-t pt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-muted mb-1">CGPA</p>
            <p className="text-label font-semibold text-ink">{personalInfo.cgpa}</p>
          </div>
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-muted mb-1">Public Repos</p>
            <p className="text-label font-semibold text-ink">
              {github.loading ? '…' : github.profile.publicRepos}
            </p>
          </div>
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-muted mb-1">Latest Push</p>
            <p className="text-label font-semibold text-ink">
              {github.loading ? '…' : formatShortDate(github.lastPush)}
            </p>
          </div>
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-muted mb-1">GitHub Feed</p>
            <p className="text-label font-semibold text-ink">
              {github.loading ? 'Loading' : github.isLive ? 'Live' : 'Fallback'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
