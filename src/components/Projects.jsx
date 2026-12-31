import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Star, X } from 'lucide-react'
import { projects } from '../data/portfolio'
import ActionButton from './ui/ActionButton'

const CATEGORIES = ['All', 'AI / ML', 'Full-Stack', 'Data']

function ProjectDrawer({ project, liveMeta, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[200] flex justify-end"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)', backdropFilter: 'blur(4px)' }}
    >
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="w-full max-w-[640px] h-full overflow-y-auto px-3 sm:px-6 py-4 flex flex-col justify-between border-l border-line-strong"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
      >
        <div>
          {/* Top bar */}
          <div className="flex items-center justify-between rule-b pb-3 mb-4">
            <span className="text-[13px] uppercase tracking-[0.14em] text-muted">
              Case Study · {project.index}
            </span>
            <button
              onClick={onClose}
              aria-label="Close case study"
              className="w-[40px] h-[40px] rounded-full border border-line flex items-center justify-center text-ink hover:border-accent hover:text-accent active:scale-90 transition-all"
            >
              <X size={18} />
            </button>
          </div>

          <p className="text-[13px] uppercase tracking-[0.12em] text-accent font-semibold mb-1">
            {project.category} · {project.year}
          </p>
          <h3 id="drawer-title" className="font-serif text-[44px] sm:text-[56px] leading-[1] text-ink mb-2">
            {project.title}
          </h3>
          <p className="text-[18px] text-muted mb-4">{project.subtitle}</p>

          <p className="text-[17px] leading-[1.6] text-ink mb-6">{project.description}</p>

          {/* Facts grid */}
          <div className="grid grid-cols-2 gap-3 rule-t rule-b py-4 mb-6">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <p className="text-[12px] uppercase tracking-[0.12em] text-muted mb-1">
                  {fact.label}
                </p>
                <p className="text-[16px] font-semibold text-ink">{fact.value}</p>
              </div>
            ))}
          </div>

          {/* Highlights */}
          <div className="mb-6">
            <h4 className="text-[13px] uppercase tracking-[0.14em] text-muted mb-3">
              Key Technical Details
            </h4>
            <ul className="space-y-2">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[16px] leading-[1.5] text-ink">
                  <span className="mt-[10px] w-1 h-1 rounded-full bg-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack */}
          <div className="mb-6">
            <h4 className="text-[13px] uppercase tracking-[0.14em] text-muted mb-2">Stack</h4>
            <p className="text-[15px] text-muted leading-[1.7]">{project.tags.join('  ·  ')}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="rule-t pt-4 flex flex-wrap items-center gap-2">
          {project.demo && (
            <ActionButton
              as="a"
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              variant="cta"
              icon={ArrowUpRight}
            >
              Live Demo
            </ActionButton>
          )}
          <ActionButton
            as="a"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            variant={project.demo ? 'outline' : 'cta'}
            icon={ArrowUpRight}
          >
            Source Code
          </ActionButton>
          {liveMeta && liveMeta.stars > 0 && (
            <span className="ml-auto inline-flex items-center gap-1 text-[14px] text-muted tabular-nums">
              <Star size={14} className="text-accent" /> {liveMeta.stars}
            </span>
          )}
        </div>
      </motion.aside>
    </motion.div>
  )
}

export default function Projects({ repoMap }) {
  const [filter, setFilter] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  )

  return (
    <section id="work" className="py-12 md:py-16">
      <div className="container-editorial">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[13px] uppercase tracking-[0.14em] text-muted mb-2">
              01 / Selected Work
            </p>
            <h2 className="font-serif text-[52px] sm:text-[72px] lg:text-[88px] leading-[0.95] text-ink">
              Projects built <em className="italic">for real</em>
            </h2>
          </div>

          {/* Filter buttons */}
          <div className="flex flex-wrap gap-1" role="tablist" aria-label="Filter projects">
            {CATEGORIES.map((cat) => {
              const active = filter === cat
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className="px-2 py-1 rounded-full text-[14px] font-medium border transition-all active:scale-95"
                  style={{
                    backgroundColor: active ? 'var(--accent)' : 'transparent',
                    borderColor: active ? 'var(--accent)' : 'var(--line-strong)',
                    color: active ? '#f4f1ea' : 'var(--ink)',
                  }}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Full-width Swiss numbered rows */}
        <div className="rule-t">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => {
              const meta = repoMap[project.repoName]
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setSelected(project)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setSelected(project)
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="group rule-b py-4 md:py-6 px-0 md:px-3 grid lg:grid-cols-12 gap-2 lg:gap-4 items-baseline cursor-pointer transition-colors duration-200 hover:bg-surface"
                >
                  {/* Index */}
                  <div className="lg:col-span-1 flex items-center justify-between lg:block">
                    <span className="font-serif italic text-[28px] text-muted group-hover:text-accent transition-colors tabular-nums">
                      {project.index}
                    </span>
                    <ArrowUpRight
                      size={20}
                      className="lg:hidden text-muted group-hover:text-accent transition-transform group-hover:translate-x-[2px] group-hover:-translate-y-[2px]"
                    />
                  </div>

                  {/* Title & Subtitle */}
                  <div className="lg:col-span-4">
                    <h3 className="font-serif text-[32px] sm:text-[40px] leading-[1.05] text-ink group-hover:text-accent transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[13px] uppercase tracking-[0.1em] text-muted mt-1">
                      {project.category} · {project.year}
                      {meta?.stars > 0 && ` · ★ ${meta.stars}`}
                    </p>
                  </div>

                  {/* Summary + Stack */}
                  <div className="lg:col-span-5">
                    <p className="text-[16px] leading-[1.55] text-muted mb-2">{project.summary}</p>
                    <p className="text-[13px] text-ink opacity-75">{project.tags.slice(0, 5).join(' · ')}</p>
                  </div>

                  {/* Direct links */}
                  <div
                    className="lg:col-span-2 flex items-center lg:justify-end gap-3 pt-1 lg:pt-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-rule text-[14px] font-semibold text-accent"
                      >
                        Live <ArrowUpRight size={14} />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-rule text-[14px] font-medium text-ink"
                    >
                      Code <ArrowUpRight size={14} />
                    </a>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectDrawer
            project={selected}
            liveMeta={repoMap[selected.repoName]}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}
