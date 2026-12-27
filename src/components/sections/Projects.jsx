import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, X, Car, MapPin, GraduationCap, Calendar, ArrowUpRight, CheckCircle2 } from 'lucide-react'
import toast from 'react-hot-toast'
import SectionHeader from '../ui/SectionHeader'
import { projects } from '../../data/portfolio'
import { staggerContainer, staggerItem, viewportOnce } from '../../utils/animations'

const PROJECT_META = {
  1: { Icon: Car, slug: 'car-manufacturing-system' },
  2: { Icon: MapPin, slug: 'mysore-bus-tracker' },
  3: { Icon: GraduationCap, slug: 'student-management' },
}

const BAR_HEIGHTS = [45, 70, 50, 85, 60, 95, 65, 80, 55]

function ProjectPreview({ project, large = false }) {
  const { Icon, slug } = PROJECT_META[project.id]

  return (
    <div
      className="relative overflow-hidden h-full"
      style={{ background: `linear-gradient(140deg, ${project.accentColor}1a, rgba(255,255,255,0.02) 60%)` }}
    >
      <div className="absolute inset-0 dot-pattern opacity-[0.15]" />

      {/* Browser chrome */}
      <div className="relative flex items-center gap-2 px-4 py-2.5 border-b border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
        <div className="flex gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/50" />
          <span className="w-2.5 h-2.5 rounded-full bg-green-500/50" />
        </div>
        <div className="flex-1 mx-2 h-5 rounded-md bg-white/5 flex items-center px-2.5 max-w-[200px]">
          <span className="text-[10px] font-mono text-slate-500 truncate">{slug}.app</span>
        </div>
      </div>

      {/* Dashboard mockup body */}
      <div className={`relative p-3 sm:p-4 flex gap-3 ${large ? 'h-[calc(100%-44px)]' : 'h-[calc(100%-40px)]'}`}>
        {/* Sidebar */}
        <div className="hidden sm:flex flex-col gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div
              key={i}
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ background: i === 0 ? `${project.accentColor}25` : 'rgba(255,255,255,0.04)' }}
            >
              {i === 0 && <span className="w-2 h-2 rounded-full" style={{ background: project.accentColor }} />}
            </div>
          ))}
        </div>

        {/* Main */}
        <div className="flex-1 flex flex-col gap-2.5 min-w-0">
          {/* Stat cards */}
          <div className="grid grid-cols-3 gap-2">
            {project.stats.slice(0, 3).map((s) => (
              <div key={s.label} className="rounded-lg p-2 glass min-w-0">
                <div className="text-[9px] text-slate-500 truncate">{s.label}</div>
                <div className="text-xs sm:text-sm font-bold truncate" style={{ color: project.accentColor }}>
                  {s.value}
                </div>
              </div>
            ))}
          </div>

          {/* Chart area */}
          <div className="flex-1 rounded-lg glass p-2.5 sm:p-3 flex items-end gap-1 sm:gap-1.5 min-h-[60px]">
            {BAR_HEIGHTS.map((h, i) => (
              <motion.div
                key={i}
                className="flex-1 rounded-t"
                style={{ background: project.accentColor, opacity: 0.35 + (i % 3) * 0.18 }}
                initial={{ height: 0 }}
                whileInView={{ height: `${h}%` }}
                viewport={viewportOnce}
                transition={{ duration: 0.8, delay: 0.05 * i, ease: [0.16, 1, 0.3, 1] }}
              />
            ))}
          </div>

          {/* Table rows */}
          {large && (
            <div className="rounded-lg glass p-2.5 flex flex-col gap-1.5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: project.accentColor, opacity: 0.6 }} />
                  <div className="h-1.5 rounded-full bg-white/5 flex-1" style={{ maxWidth: `${70 - i * 15}%` }} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Watermark icon */}
      <Icon
        className="absolute pointer-events-none"
        style={{ color: project.accentColor, opacity: 0.08, bottom: -20, right: -20 }}
        size={large ? 180 : 120}
      />

      {/* Status badge */}
      <div
        className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold backdrop-blur-md"
        style={{
          background:
            project.status === 'Completed' ? 'rgba(34,197,94,0.15)' : 'rgba(245,158,11,0.15)',
          color: project.status === 'Completed' ? '#86efac' : '#fcd34d',
          border: `1px solid ${project.status === 'Completed' ? 'rgba(34,197,94,0.3)' : 'rgba(245,158,11,0.3)'}`,
        }}
      >
        {project.status}
      </div>
    </div>
  )
}

function ProjectCard({ project, onExpand }) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="group glass-card rounded-2xl overflow-hidden flex flex-col h-full"
    >
      {/* Preview */}
      <button
        onClick={() => onExpand(project)}
        className="relative h-48 sm:h-52 w-full text-left overflow-hidden"
        aria-label={`View details for ${project.title}`}
      >
        <ProjectPreview project={project} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4">
          <span className="flex items-center gap-1.5 text-xs font-semibold text-white px-4 py-2 rounded-full glass-strong">
            View Details <ArrowUpRight size={13} />
          </span>
        </div>
      </button>

      {/* Content */}
      <div className="flex-1 flex flex-col p-5 sm:p-6">
        <div className="flex items-center gap-2 text-xs text-slate-500 mb-2 font-mono">
          <Calendar size={12} />
          {project.year}
        </div>
        <h3 className="text-lg sm:text-xl font-bold text-slate-100 mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          {project.title}
        </h3>
        <p className="text-xs font-medium mb-3" style={{ color: project.accentColor }}>{project.subtitle}</p>
        <p className="text-sm text-slate-400 leading-relaxed mb-4 line-clamp-3">{project.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tags.slice(0, 4).map((tag) => (
            <span key={tag} className="tech-tag">{tag}</span>
          ))}
          {project.tags.length > 4 && (
            <span className="tech-tag opacity-60">+{project.tags.length - 4}</span>
          )}
        </div>

        {/* Mini stats */}
        <div className="grid grid-cols-4 gap-2 mb-5 mt-auto">
          {project.stats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="text-sm font-bold text-slate-200">{s.value}</div>
              <div className="text-[9px] text-slate-500 truncate">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold transition-colors"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#cbd5e1' }}
          >
            <Github size={14} /> Code
          </a>
          <a
            href={project.demo}
            target={project.demo !== '#' ? '_blank' : undefined}
            rel={project.demo !== '#' ? 'noopener noreferrer' : undefined}
            onClick={(e) => {
              e.stopPropagation()
              if (project.demo === '#') {
                e.preventDefault()
                toast('Live demo coming soon — check out the source code on GitHub!', { icon: '🚧' })
              }
            }}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-xs font-semibold text-white transition-all"
            style={{ background: `linear-gradient(135deg, ${project.accentColor}, ${project.accentColor}99)` }}
          >
            <ExternalLink size={14} /> Live Demo
          </a>
        </div>
      </div>
    </motion.div>
  )
}

function ProjectModal({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!project) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
      style={{ background: 'rgba(2,2,9,0.75)', backdropFilter: 'blur(8px)' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl glass-strong cmd-scrollbar"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close project details"
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center glass-strong"
        >
          <X size={16} className="text-slate-300" />
        </button>

        {/* Preview */}
        <div className="h-56 sm:h-64">
          <ProjectPreview project={project} large />
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-2 text-xs text-slate-500 mb-2 font-mono">
            <Calendar size={12} /> {project.year} · {project.status}
          </div>
          <h3 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-1" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {project.title}
          </h3>
          <p className="text-sm font-medium mb-4" style={{ color: project.accentColor }}>{project.subtitle}</p>

          <p className="text-sm sm:text-base text-slate-400 leading-relaxed mb-6">{project.longDescription}</p>

          {/* Features */}
          <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3 font-mono">Key Features</h4>
          <div className="grid sm:grid-cols-2 gap-2.5 mb-6">
            {project.features.map((feature) => (
              <div key={feature} className="flex items-start gap-2.5 text-sm text-slate-400">
                <CheckCircle2 size={15} className="shrink-0 mt-0.5" style={{ color: project.accentColor }} />
                {feature}
              </div>
            ))}
          </div>

          {/* Full stats */}
          <div className="grid grid-cols-4 gap-3 mb-6">
            {project.stats.map((s) => (
              <div key={s.label} className="text-center p-3 rounded-xl glass">
                <div className="text-lg sm:text-xl font-bold" style={{ color: project.accentColor }}>{s.value}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.tags.map((tag) => (
              <span key={tag} className="tech-tag">{tag}</span>
            ))}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-colors"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#cbd5e1' }}
            >
              <Github size={16} /> View Source
            </a>
            <a
              href={project.demo}
              target={project.demo !== '#' ? '_blank' : undefined}
              rel={project.demo !== '#' ? 'noopener noreferrer' : undefined}
              onClick={(e) => {
                if (project.demo === '#') {
                  e.preventDefault()
                  toast('Live demo coming soon — check out the source code on GitHub!', { icon: '🚧' })
                }
              }}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white transition-all"
              style={{ background: `linear-gradient(135deg, ${project.accentColor}, ${project.accentColor}99)`, boxShadow: `0 0 24px ${project.accentColor}40` }}
            >
              <ExternalLink size={16} /> Live Demo
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)

  return (
    <section id="projects" className="relative py-24 sm:py-32 section-bg-glow">
      <div className="section-container relative">
        <SectionHeader
          badge="Featured Work"
          title="Projects I've Shipped"
          subtitle="From database design to deployed full-stack systems — a closer look at what I've built."
        />

        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onExpand={setSelected} />
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}
