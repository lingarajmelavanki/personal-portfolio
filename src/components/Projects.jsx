import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ImageIcon, Star, X } from 'lucide-react'
import { projects } from '../data/portfolio'
import ActionButton from './ui/ActionButton'

const CATEGORIES = ['All', 'Image / AI', 'AI / Full-Stack', 'Full-Stack', 'Data']
const TECH_FILTERS = ['All', 'Python', 'TypeScript', 'Node.js', 'MySQL', 'FastAPI', 'React']

function ArchitectureFlow({ architecture }) {
  if (!architecture?.nodes?.length) return null
  return (
    <div className="my-4 p-3 border border-line bg-surface">
      <p className="text-[12px] uppercase tracking-[0.12em] text-muted mb-3">
        Architecture & Workflow — {architecture.caption}
      </p>
      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-1">
        {architecture.nodes.map((node, i) => (
          <div key={node.title} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-1">
            <div className="border border-line-strong px-2 py-1" style={{ backgroundColor: 'var(--bg)' }}>
              <p className="text-[13px] font-semibold text-ink leading-[1.3]">{node.title}</p>
              <p className="text-[11px] text-muted leading-[1.35]">{node.detail}</p>
            </div>
            {i < architecture.nodes.length - 1 && (
              <ArrowRight
                size={14}
                className="text-accent shrink-0 self-center rotate-90 sm:rotate-0"
                aria-hidden="true"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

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
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)', backdropFilter: 'blur(4px)' }}
    >
      <motion.aside
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="w-full max-w-[700px] h-full overflow-y-auto px-3 sm:px-6 py-4 flex flex-col justify-between border-l border-line-strong"
        style={{ backgroundColor: 'var(--bg)', color: 'var(--ink)' }}
      >
        <div>
          {/* Top chrome */}
          <div className="flex items-center justify-between rule-b pb-3 mb-4">
            <span className="text-[12px] uppercase tracking-[0.14em] text-muted">
              Case Study · {project.index}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="w-[40px] h-[40px] rounded-full border border-line flex items-center justify-center text-ink hover:border-accent hover:text-accent active:scale-90 transition-all"
            >
              <X size={18} />
            </button>
          </div>

          <p className="text-[12px] uppercase tracking-[0.12em] text-accent font-semibold mb-1">
            {project.category} · {project.year}
            {liveMeta?.stars > 0 && ` · ★ ${liveMeta.stars}`}
          </p>
          <h3 id="drawer-title" className="font-serif text-[38px] sm:text-[52px] leading-[1.02] text-ink mb-2">
            {project.title}
          </h3>
          <p className="text-[17px] text-muted mb-4">{project.subtitle}</p>

          {/* Overview */}
          <div className="mb-4">
            <h4 className="text-[12px] uppercase tracking-[0.14em] text-muted mb-1">Overview</h4>
            <p className="text-[16px] leading-[1.6] text-ink">{project.description}</p>
          </div>

          {/* Problem & Solution */}
          <div className="grid sm:grid-cols-2 gap-3 rule-t rule-b py-4 mb-4">
            <div>
              <h4 className="text-[12px] uppercase tracking-[0.14em] text-accent font-semibold mb-1">
                Problem Statement
              </h4>
              <p className="text-[15px] leading-[1.55] text-muted">{project.problem}</p>
            </div>
            <div>
              <h4 className="text-[12px] uppercase tracking-[0.14em] text-ink font-semibold mb-1">
                Solution
              </h4>
              <p className="text-[15px] leading-[1.55] text-muted">{project.solution}</p>
            </div>
          </div>

          {/* Key facts */}
          <div className="grid grid-cols-2 gap-3 rule-b pb-4 mb-4">
            {project.facts.map((fact) => (
              <div key={fact.label}>
                <p className="text-[11px] uppercase tracking-[0.12em] text-muted mb-1">
                  {fact.label}
                </p>
                <p className="text-[15px] font-semibold text-ink">{fact.value}</p>
              </div>
            ))}
          </div>

          {/* Architecture diagram */}
          <ArchitectureFlow architecture={project.architecture} />

          {/* Implementation Decisions */}
          <div className="mb-4">
            <h4 className="text-[12px] uppercase tracking-[0.14em] text-muted mb-2">
              Important Implementation Decisions
            </h4>
            <ul className="space-y-1">
              {project.decisions.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[15px] leading-[1.55] text-ink">
                  <span className="mt-[9px] w-1 h-1 rounded-full bg-accent shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Technical Challenges */}
          <div className="mb-4">
            <h4 className="text-[12px] uppercase tracking-[0.14em] text-muted mb-2">
              Technical Challenges
            </h4>
            <ul className="space-y-1">
              {project.challenges.map((item) => (
                <li key={item} className="flex items-start gap-2 text-[15px] leading-[1.55] text-muted">
                  <span className="mt-[9px] w-1 h-1 rounded-full border border-line-strong shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Screenshots slot (honest placeholder until real PNGs are added) */}
          <div className="mb-4">
            <h4 className="text-[12px] uppercase tracking-[0.14em] text-muted mb-2">
              Screenshots
            </h4>
            {project.screenshots?.length > 0 ? (
              <div className="grid gap-2">
                {project.screenshots.map((shot) => (
                  <figure key={shot.src} className="border border-line overflow-hidden bg-surface">
                    <img
                      src={shot.src}
                      alt={shot.alt}
                      loading="lazy"
                      className="w-full h-auto object-cover"
                    />
                    {shot.caption && (
                      <figcaption className="px-2 py-1 text-[12px] text-muted">
                        {shot.caption}
                      </figcaption>
                    )}
                  </figure>
                ))}
              </div>
            ) : (
              <div className="border border-dashed border-line-strong p-3 bg-surface flex items-start gap-2">
                <ImageIcon size={18} className="text-muted shrink-0 mt-[2px]" />
                <p className="text-[13px] leading-[1.5] text-muted">
                  Screenshots not yet uploaded. Add real captures to{' '}
                  <span className="text-ink font-medium">frontend/public/projects/{project.id}.png</span>{' '}
                  and link them in <span className="text-ink font-medium">src/data/portfolio.js</span>.
                </p>
              </div>
            )}
          </div>

          {/* Technologies actually used */}
          <div className="mb-6">
            <h4 className="text-[12px] uppercase tracking-[0.14em] text-muted mb-1">
              Technologies Used
            </h4>
            <p className="text-[14px] text-ink opacity-80 leading-[1.7]">
              {project.tags.join('  ·  ')}
            </p>
          </div>
        </div>

        {/* Footer links */}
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
            GitHub Repo
          </ActionButton>
          {liveMeta?.stars > 0 && (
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
  const [category, setCategory] = useState('All')
  const [tech, setTech] = useState('All')
  const [selected, setSelected] = useState(null)

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      const catMatch = category === 'All' || p.category === category
      const techMatch = tech === 'All' || p.tags.includes(tech)
      return catMatch && techMatch
    })
  }, [category, tech])

  return (
    <section id="work" className="py-12 md:py-16 rule-t">
      <div className="container-editorial">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-4">
          <div>
            <p className="text-[13px] uppercase tracking-[0.14em] text-muted mb-2">
              01 / Selected Work & Case Studies
            </p>
            <h2 className="font-serif text-[48px] sm:text-[68px] lg:text-[84px] leading-[0.95] text-ink">
              Projects built <em className="italic">for real</em>
            </h2>
          </div>

          <p className="max-w-[380px] text-[15px] leading-[1.55] text-muted">
            Click any project to open its full case study — problem, solution, architecture diagram,
            engineering decisions, and source link.
          </p>
        </div>

        {/* Category + Technology filters */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div className="flex flex-wrap gap-1" role="tablist" aria-label="Filter projects by category">
            {CATEGORIES.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className="px-2 py-1 rounded-full text-[13px] font-medium border transition-all active:scale-95"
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

          <div className="flex items-center gap-1 flex-wrap">
            <label htmlFor="tech-filter" className="text-[12px] uppercase tracking-[0.12em] text-muted">
              Tech:
            </label>
            <select
              id="tech-filter"
              value={tech}
              onChange={(e) => setTech(e.target.value)}
              className="border border-line-strong px-2 py-1 text-[13px] text-ink outline-none focus:border-accent"
              style={{ backgroundColor: 'var(--bg)' }}
            >
              {TECH_FILTERS.map((t) => (
                <option key={t} value={t}>
                  {t === 'All' ? 'All technologies' : t}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Numbered editorial case-study index */}
        <div className="rule-t">
          {filtered.length === 0 ? (
            <div className="rule-b py-6 flex flex-wrap items-center justify-between gap-2">
              <p className="text-[15px] text-muted">
                No projects match <span className="text-ink">{category}</span> +{' '}
                <span className="text-ink">{tech}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All')
                  setTech('All')
                }}
                className="btn-outline-editorial"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => {
                const meta = repoMap[project.repoName]
                return (
                  <motion.article
                    key={project.id}
                    layout
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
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
                      <span className="lg:hidden text-[12px] uppercase tracking-[0.1em] text-accent">
                        Case Study ↗
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div className="lg:col-span-4">
                      <h3 className="font-serif text-[30px] sm:text-[38px] leading-[1.06] text-ink group-hover:text-accent transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-[12px] uppercase tracking-[0.1em] text-muted mt-1">
                        {project.category} · {project.year}
                        {meta?.stars > 0 && ` · ★ ${meta.stars}`}
                      </p>
                    </div>

                    {/* Summary + concise stack line */}
                    <div className="lg:col-span-5">
                      <p className="text-[16px] leading-[1.55] text-muted mb-1">{project.summary}</p>
                      <p className="text-[13px] text-ink opacity-75">
                        {project.tags.slice(0, 5).join(' · ')}
                      </p>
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
          )}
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
