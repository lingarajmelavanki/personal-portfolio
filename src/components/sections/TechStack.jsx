import { lazy, Suspense } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import TiltCard from '../ui/TiltCard'
import { techStack } from '../../data/portfolio'
import { staggerContainer, staggerItem, viewportOnce } from '../../utils/animations'

const Scene3D = lazy(() => import('../effects/Scene3D'))

const ICON_MAP = {
  JavaScript: '🟨',
  Python: '🐍',
  C: '🔷',
  HTML5: '🌐',
  CSS3: '🎨',
  Bootstrap: '🅱️',
  'Node.js': '💚',
  Express: '🚂',
  MySQL: '🗄️',
  Git: '🐙',
  'VS Code': '💻',
  Linux: '🐧',
}

function TechCard({ tech, index }) {
  const floatDelay = (index % 4) * 0.6
  const floatAmplitude = 6 + (index % 3) * 2

  return (
    <motion.div variants={staggerItem}>
      <motion.div
        animate={{ y: [0, -floatAmplitude, 0] }}
        transition={{
          duration: 4 + floatDelay,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: floatDelay,
        }}
      >
        <TiltCard glareColor="255,255,255" maxTilt={10}>
          <div
            className="group relative rounded-2xl p-5 glass-card overflow-hidden transition-shadow duration-300"
            style={{ '--tech-color': tech.color }}
          >
            {/* Hover glow */}
            <div
              className="absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
              style={{ boxShadow: `0 0 0 1px ${tech.color}40, 0 8px 40px ${tech.color}25` }}
            />

            <div className="relative flex flex-col items-center text-center gap-3">
              {/* Icon badge */}
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                style={{ background: tech.bg, border: `1px solid ${tech.color}30` }}
              >
                {ICON_MAP[tech.name] ?? tech.name.slice(0, 2)}
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-200">{tech.name}</p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 mt-0.5">{tech.category}</p>
              </div>

              {/* Proficiency bar */}
              <div className="w-full">
                <div className="flex justify-between items-center mb-1.5">
                  <span className="text-[10px] text-slate-500 font-mono">proficiency</span>
                  <span className="text-[10px] font-mono font-bold" style={{ color: tech.color }}>{tech.level}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <motion.div
                    className="h-full rounded-full"
                    style={{ background: tech.color, boxShadow: `0 0 8px ${tech.color}80` }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${tech.level}%` }}
                    viewport={viewportOnce}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.15 + index * 0.04 }}
                  />
                </div>
              </div>
            </div>
          </div>
        </TiltCard>
      </motion.div>
    </motion.div>
  )
}

export default function TechStack() {
  return (
    <section id="techstack" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Decorative 3D scene */}
      <div className="absolute top-10 right-0 lg:right-10 w-64 h-64 opacity-60 pointer-events-none hidden lg:block">
        <Suspense fallback={null}>
          <Scene3D className="w-full h-full" />
        </Suspense>
      </div>

      <div className="section-container relative">
        <SectionHeader
          badge="Tech Stack"
          title="Tools of the Trade"
          subtitle="Hover to tilt, glance to gauge proficiency — the technologies I reach for when building something real."
        />

        <motion.div
          variants={staggerContainer(0.05)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
        >
          {techStack.map((tech, i) => (
            <TechCard key={tech.name} tech={tech} index={i} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
