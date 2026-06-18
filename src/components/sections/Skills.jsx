import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SectionHeader from '../ui/SectionHeader'
import CircularProgress from '../ui/CircularProgress'
import { skillCategories } from '../../data/portfolio'
import { staggerContainer, staggerItem, viewportOnce } from '../../utils/animations'

function categoryAverage(skills) {
  return Math.round(skills.reduce((sum, s) => sum + s.level, 0) / skills.length)
}

function SkillRow({ skill, color, index }) {
  return (
    <motion.div
      variants={staggerItem}
      className="group relative p-4 rounded-xl glass transition-all duration-300 hover:border-white/10"
      style={{ borderColor: 'rgba(255,255,255,0.06)' }}
    >
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-3">
          <span className="text-lg leading-none">{skill.icon}</span>
          <span className="text-sm font-semibold text-slate-200">{skill.name}</span>
        </div>
        <span className="text-sm font-mono font-bold" style={{ color }}>
          {skill.level}%
        </span>
      </div>

      {/* Progress track */}
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full relative"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}aa)`, boxShadow: `0 0 10px ${color}50` }}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={viewportOnce}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: 0.1 + index * 0.06 }}
        >
          <motion.div
            className="absolute inset-0 opacity-40"
            style={{
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
              width: '40%',
            }}
            animate={{ x: ['-100%', '250%'] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1.5, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>

      {/* Hover description */}
      <div className="overflow-hidden transition-all duration-300 max-h-0 group-hover:max-h-10 group-hover:mt-2.5">
        <p className="text-xs text-slate-500 leading-relaxed">{skill.description}</p>
      </div>
    </motion.div>
  )
}

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id)
  const current = skillCategories.find((c) => c.id === activeCategory)

  return (
    <section id="skills" className="relative py-24 sm:py-32 section-bg-glow">
      <div className="section-container relative">
        <SectionHeader
          badge="Skills Dashboard"
          title="What I Work With"
          subtitle="A live snapshot of my technical proficiency — organized by category, ranked by hands-on experience."
        />

        {/* Category selector — circular indicators */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="flex flex-wrap justify-center gap-6 sm:gap-10 mb-16"
        >
          {skillCategories.map((cat) => (
            <motion.div key={cat.id} variants={staggerItem}>
              <CircularProgress
                value={categoryAverage(cat.skills)}
                size={84}
                strokeWidth={5}
                color={cat.color}
                active={activeCategory === cat.id}
                onClick={() => setActiveCategory(cat.id)}
                label={cat.label}
                centerContent={<span className="text-2xl">{cat.icon}</span>}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Skill bars for active category */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            variants={staggerContainer(0.07)}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
            className="grid sm:grid-cols-2 gap-4 max-w-4xl mx-auto"
          >
            {current.skills.map((skill, i) => (
              <SkillRow key={skill.name} skill={skill} color={current.color} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footnote */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={viewportOnce}
          transition={{ delay: 0.3 }}
          className="text-center text-xs text-slate-600 font-mono mt-10"
        >
          Hover any skill for context · Click a ring to switch category
        </motion.p>
      </div>
    </section>
  )
}
