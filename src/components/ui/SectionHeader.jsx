import { motion } from 'framer-motion'
import { sectionVariants, headerBadge, headerTitle, headerSubtitle } from '../../utils/animations'

export default function SectionHeader({ badge, title, subtitle, center = true, className = '' }) {
  return (
    <motion.div
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-80px' }}
      className={`mb-16 ${center ? 'text-center' : ''} ${className}`}
    >
      {badge && (
        <motion.div variants={headerBadge} className={`inline-flex items-center gap-2 mb-4 ${center ? 'mx-auto' : ''}`}>
          <div
            className="px-4 py-1.5 rounded-full text-xs font-mono font-medium tracking-wider uppercase"
            style={{
              background: 'rgba(124,58,237,0.12)',
              border: '1px solid rgba(124,58,237,0.25)',
              color: '#a78bfa',
            }}
          >
            {badge}
          </div>
        </motion.div>
      )}

      <motion.h2
        variants={headerTitle}
        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 leading-tight"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
      >
        {typeof title === 'string' ? title : title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={headerSubtitle}
          className={`mt-4 text-base sm:text-lg text-slate-400 leading-relaxed ${center ? 'max-w-2xl mx-auto' : 'max-w-xl'}`}
        >
          {subtitle}
        </motion.p>
      )}

      {/* Decorative line */}
      <motion.div
        variants={headerBadge}
        className={`mt-6 h-px w-24 ${center ? 'mx-auto' : ''}`}
        style={{ background: 'linear-gradient(90deg, #7c3aed, #06b6d4)' }}
      />
    </motion.div>
  )
}
