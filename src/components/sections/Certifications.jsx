import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Award, ExternalLink, Calendar, Filter } from 'lucide-react'
import toast from 'react-hot-toast'
import SectionHeader from '../ui/SectionHeader'
import { certifications } from '../../data/portfolio'

const CATEGORY_LABELS = {
  all: 'All',
  programming: 'Programming',
  frontend: 'Frontend',
  backend: 'Backend',
  database: 'Database',
  tools: 'Tools',
}

function CertCard({ cert }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="group glass-card rounded-2xl overflow-hidden flex flex-col"
    >
      {/* Certificate preview */}
      <div
        className="relative h-32 flex items-center justify-center overflow-hidden"
        style={{ background: `linear-gradient(135deg, ${cert.color}25, transparent)` }}
      >
        <div className="absolute inset-0 dot-pattern opacity-20" />
        {/* Decorative border frame */}
        <div className="absolute inset-3 rounded-xl border border-dashed" style={{ borderColor: `${cert.color}40` }} />
        <span className="relative text-4xl">{cert.icon}</span>
        {/* Seal */}
        <div
          className="absolute -right-4 -top-4 w-16 h-16 rounded-full flex items-center justify-center rotate-12 transition-transform duration-300 group-hover:rotate-0 group-hover:scale-110"
          style={{ background: `${cert.color}20`, border: `1px solid ${cert.color}40` }}
        >
          <Award size={20} style={{ color: cert.color }} />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col p-5">
        <span
          className="text-[10px] font-mono font-semibold uppercase tracking-wider mb-2 self-start px-2 py-1 rounded-full"
          style={{ background: `${cert.color}15`, color: cert.color }}
        >
          {CATEGORY_LABELS[cert.category]}
        </span>
        <h3 className="text-sm sm:text-base font-bold text-slate-100 mb-1 leading-snug">{cert.title}</h3>
        <p className="text-xs text-slate-500 mb-3">{cert.issuer}</p>

        <div className="flex items-center justify-between mt-auto pt-3 border-t border-white/5">
          <span className="flex items-center gap-1.5 text-[11px] text-slate-500 font-mono">
            <Calendar size={12} /> {cert.date}
          </span>
          <a
            href={cert.link}
            target={cert.link !== '#' ? '_blank' : undefined}
            rel={cert.link !== '#' ? 'noopener noreferrer' : undefined}
            onClick={(e) => {
              if (cert.link === '#') {
                e.preventDefault()
                toast('Certificate verification link coming soon.', { icon: '📜' })
              }
            }}
            className="flex items-center gap-1 text-[11px] font-semibold transition-colors"
            style={{ color: cert.color }}
          >
            View <ExternalLink size={11} />
          </a>
        </div>
      </div>
    </motion.div>
  )
}

export default function Certifications() {
  const [filter, setFilter] = useState('all')

  const categories = useMemo(() => {
    const unique = [...new Set(certifications.map((c) => c.category))]
    return ['all', ...unique]
  }, [])

  const filtered = useMemo(
    () => (filter === 'all' ? certifications : certifications.filter((c) => c.category === filter)),
    [filter]
  )

  return (
    <section id="certifications" className="relative py-24 sm:py-32">
      <div className="section-container relative">
        <SectionHeader
          badge="Certifications"
          title="Continuous Learning"
          subtitle="Courses and certifications I've completed along the way — filter by category to explore."
        />

        {/* Filter pills */}
        <div className="flex items-center justify-center gap-2 mb-12 flex-wrap">
          <span className="flex items-center gap-1.5 text-xs text-slate-500 font-mono mr-1">
            <Filter size={12} /> Filter:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className="relative px-4 py-1.5 rounded-full text-xs font-medium font-mono transition-colors"
              style={{
                color: filter === cat ? '#fff' : '#94a3b8',
              }}
            >
              {filter === cat && (
                <motion.div
                  layoutId="cert-filter-pill"
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'linear-gradient(135deg, #7c3aed, #06b6d4)' }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                />
              )}
              <span className="relative">{CATEGORY_LABELS[cat]}</span>
            </button>
          ))}
        </div>

        {/* Cards grid */}
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((cert) => (
              <CertCard key={cert.id} cert={cert} />
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <p className="text-center text-slate-500 mt-10">No certifications in this category yet.</p>
        )}
      </div>
    </section>
  )
}
