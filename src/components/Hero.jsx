import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import ActionButton from './ui/ActionButton'
import { personalInfo } from '../data/portfolio'

const HeroGlassCard = lazy(() => import('./HeroGlassCard'))

function formatShortDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })
}

export default function Hero({ github }) {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-16 pb-6 md:pb-8"
    >
      <div className="container-editorial flex-1 flex flex-col justify-center">
        {/* Eyebrow metadata */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center gap-2 mb-4"
        >
          <span className="inline-block w-1 h-1 rounded-full bg-accent" aria-hidden="true" />
          <p className="text-[13px] sm:text-[15px] uppercase tracking-[0.14em] text-muted font-medium">
            {personalInfo.degree} · {personalInfo.collegeShort}, Bengaluru · {personalInfo.batch}
          </p>
        </motion.div>

        {/* Main Swiss 12-col split: Headline + 3D Glass Card */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-4 items-center">
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="text-display font-serif font-normal text-ink"
            >
              Building software that{' '}
              <em className="italic text-accent">works cleanly</em> end to end.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 max-w-[680px] text-body text-muted"
            >
              {personalInfo.summary}
            </motion.p>

            {/* Primary CTA row */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-wrap items-center gap-2"
            >
              <ActionButton
                variant="cta"
                icon={ArrowDownRight}
                onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Selected Work
              </ActionButton>

              <ActionButton
                variant="outline"
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              >
                Get in Touch
              </ActionButton>

              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-rule text-ui font-medium text-muted ml-1 sm:ml-2"
              >
                GitHub <ArrowUpRight size={15} />
              </a>
            </motion.div>
          </div>

          {/* Interactive 3D Glass Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <Suspense
              fallback={
                <div className="w-full h-[420px] sm:h-[480px] flex items-center justify-center text-muted text-[14px]">
                  Loading 3D card…
                </div>
              }
            >
              <HeroGlassCard />
            </Suspense>
          </motion.div>
        </div>
      </div>

      {/* Bottom hairline live GitHub metadata strip */}
      <div className="container-editorial mt-8">
        <div className="rule-t pt-3 grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-muted mb-1">Public Repos</p>
            <p className="text-label font-semibold text-ink">{github.profile.publicRepos}</p>
          </div>
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-muted mb-1">Stars</p>
            <p className="text-label font-semibold text-ink">{github.totalStars}</p>
          </div>
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-muted mb-1">Latest Push</p>
            <p className="text-label font-semibold text-ink">{formatShortDate(github.lastPush)}</p>
          </div>
          <div>
            <p className="text-[12px] uppercase tracking-[0.12em] text-muted mb-1">Data Source</p>
            <p className="text-label font-semibold text-ink">
              {github.isLive ? 'GitHub Live' : 'Verified Snapshot'}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
