import { motion } from 'framer-motion'
import { Target, Braces, Server, Route, Share2, Atom, Box, Cloud, Sparkles } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import CircularProgress from '../ui/CircularProgress'
import { timeline, roadmap } from '../../data/portfolio'
import { fadeInLeft, fadeInRight, fadeInUp, staggerContainer, staggerItem, viewportOnce } from '../../utils/animations'

const ROADMAP_ICONS = {
  'JavaScript (ES6+)': Braces,
  'Node.js': Server,
  'Express.js': Route,
  'REST API Design': Share2,
  'React.js': Atom,
  'Docker': Box,
  'Cloud (AWS/GCP)': Cloud,
  'TypeScript': Braces,
}

const STATUS_STYLES = {
  ongoing: { label: 'In Progress', color: '#06b6d4', bg: 'rgba(6,182,212,0.1)', border: 'rgba(6,182,212,0.25)' },
  upcoming: { label: 'Up Next', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.25)' },
  future: { label: 'Planned', color: '#94a3b8', bg: 'rgba(148,163,184,0.08)', border: 'rgba(148,163,184,0.2)' },
}

const FUTURE_GOALS = [
  'Ship a complete REST API with authentication, validation & docs',
  'Deploy a full-stack app to a real cloud host with a custom domain',
  'Learn Docker fundamentals to containerize backend services',
  'Start contributing to beginner-friendly open-source repos',
]

function TimelineItem({ item, index }) {
  const isEven = index % 2 === 0

  return (
    <motion.div
      variants={isEven ? fadeInRight : fadeInLeft}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className={`relative flex w-full ${isEven ? 'sm:justify-start' : 'sm:justify-end'}`}
    >
      {/* Connector dot */}
      <div
        className="absolute left-5 sm:left-1/2 top-1 -translate-x-1/2 z-10 w-4 h-4 rounded-full border-2"
        style={{ background: item.color, borderColor: 'rgb(var(--canvas))', boxShadow: `0 0 12px ${item.color}` }}
      />

      <div className={`w-full sm:w-[calc(50%-2.5rem)] pl-12 sm:pl-0 ${isEven ? '' : ''}`}>
        <div className="glass-card rounded-2xl p-5 sm:p-6 hover:border-white/10 transition-colors">
          <div className="flex items-center gap-3 mb-2">
            <span
              className="text-xs font-mono font-bold px-2.5 py-1 rounded-full"
              style={{ background: `${item.color}18`, color: item.color }}
            >
              {item.year}
            </span>
            <span className="text-xl leading-none">{item.icon}</span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-100 mb-1">{item.title}</h3>
          <p className="text-xs font-medium mb-2.5" style={{ color: item.color }}>{item.subtitle}</p>
          <p className="text-sm text-slate-400 leading-relaxed mb-3">{item.description}</p>
          <div className="flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span key={tag} className="tech-tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const ongoingItems = roadmap.filter((r) => r.status === 'ongoing')
  const horizonItems = roadmap.filter((r) => r.status !== 'ongoing')

  return (
    <section id="experience" className="relative py-24 sm:py-32 section-bg-glow">
      <div className="section-container relative">
        <SectionHeader
          badge="Experience & Growth"
          title="My Learning Journey"
          subtitle="A timeline of how I got here — and a live look at where I'm headed next."
        />

        {/* Vertical timeline */}
        <div className="relative mb-24">
          {/* Center line */}
          <div className="absolute left-5 sm:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-violet-600/50 via-cyan-500/40 to-fuchsia-500/40 -translate-x-1/2 sm:-translate-x-1/2" />

          <div className="flex flex-col gap-8 sm:gap-10">
            {timeline.map((item, i) => (
              <TimelineItem key={item.title} item={item} index={i} />
            ))}
          </div>
        </div>

        {/* Backend learning progress */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-100 mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Backend Development Progress
            </h3>
            <p className="text-slate-400 max-w-xl mx-auto">
              The core stack I&apos;m actively training on, right now — updated as I build.
            </p>
          </div>

          <motion.div
            variants={staggerContainer(0.1)}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-wrap justify-center gap-8 sm:gap-12"
          >
            {ongoingItems.map((item) => (
              <motion.div key={item.label} variants={staggerItem}>
                <CircularProgress
                  value={item.progress}
                  size={104}
                  strokeWidth={6}
                  color="#06b6d4"
                  label={item.label}
                  sublabel={STATUS_STYLES[item.status].label}
                />
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* On the horizon */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="mb-16"
        >
          <h4 className="text-sm font-mono uppercase tracking-widest text-slate-500 text-center mb-6">
            // On the Horizon
          </h4>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
            {horizonItems.map((item) => {
              const Icon = ROADMAP_ICONS[item.label] ?? Sparkles
              const style = STATUS_STYLES[item.status]
              return (
                <motion.div key={item.label} variants={staggerItem} className="glass rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: style.bg }}>
                        <Icon size={15} style={{ color: style.color }} />
                      </div>
                      <span className="text-sm font-semibold text-slate-200">{item.label}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span
                      className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full"
                      style={{ background: style.bg, color: style.color, border: `1px solid ${style.border}` }}
                    >
                      {style.label}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">{item.progress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: style.color }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${Math.max(item.progress, 3)}%` }}
                      viewport={viewportOnce}
                      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    />
                  </div>
                </motion.div>
              )
            })}
          </div>
        </motion.div>

        {/* Future goals */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="glass-card rounded-2xl p-6 sm:p-8 max-w-3xl mx-auto"
        >
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'rgba(124,58,237,0.12)' }}>
              <Target size={18} className="text-violet-400" />
            </div>
            <h4 className="text-lg font-bold text-slate-100">Future Goals</h4>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {FUTURE_GOALS.map((goal, i) => (
              <motion.div
                key={goal}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportOnce}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex items-start gap-2.5 text-sm text-slate-400"
              >
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0 bg-gradient-to-r from-violet-500 to-cyan-500" />
                {goal}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
