import { motion } from 'framer-motion'
import { Flag } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import Counter from '../ui/Counter'
import { achievements, milestones } from '../../data/portfolio'
import { staggerContainer, staggerItem, viewportOnce } from '../../utils/animations'

function AchievementCard({ item }) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
      className="relative glass-card rounded-2xl p-5 sm:p-6 text-center overflow-hidden group"
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at 50% 0%, ${item.color}1a, transparent 70%)` }}
      />
      <div className="relative">
        <div
          className="w-12 h-12 mx-auto rounded-2xl flex items-center justify-center text-2xl mb-3"
          style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}
        >
          {item.icon}
        </div>
        <div
          className="text-2xl sm:text-3xl font-bold mb-1"
          style={{
            background: `linear-gradient(135deg, ${item.color}, #fff)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          <Counter end={item.value} suffix={item.suffix} />
        </div>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">{item.label}</p>
      </div>
    </motion.div>
  )
}

export default function Achievements() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32 section-bg-glow">
      <div className="section-container relative">
        <SectionHeader
          badge="Achievements"
          title="Milestones & Numbers"
          subtitle="A few numbers that tell part of the story — and the moments that mattered most."
        />

        {/* Animated counters */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-24"
        >
          {achievements.map((item) => (
            <AchievementCard key={item.label} item={item} />
          ))}
        </motion.div>

        {/* Milestones path */}
        <div>
          <h3 className="text-center text-sm font-mono uppercase tracking-widest text-slate-500 mb-12">
            // Academic & Project Milestones
          </h3>

          <div className="relative">
            {/* Connector line (lg) */}
            <div className="hidden lg:block absolute top-6 left-[8%] right-[8%] h-px bg-gradient-to-r from-violet-600/50 via-cyan-500/40 to-fuchsia-500/40" />

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={viewportOnce}
                  transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex flex-col items-center text-center"
                >
                  <div
                    className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center mb-4 font-mono font-bold text-sm"
                    style={{
                      background: 'rgb(var(--canvas))',
                      border: '2px solid rgba(124,58,237,0.4)',
                      color: '#a78bfa',
                      boxShadow: '0 0 20px rgba(124,58,237,0.25)',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <span className="text-xs font-mono font-bold text-cyan-400 mb-1.5">{m.year}</span>
                  <h4 className="text-sm font-semibold text-slate-200 mb-1.5 flex items-center gap-1.5">
                    {i === milestones.length - 1 && <Flag size={12} className="text-fuchsia-400" />}
                    {m.title}
                  </h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{m.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
