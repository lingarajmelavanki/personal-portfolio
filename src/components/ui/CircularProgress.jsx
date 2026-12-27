import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

/**
 * CircularProgress — animated ring that fills to `value`% on scroll-into-view.
 */
export default function CircularProgress({ value = 0, size = 88, strokeWidth = 6, color = '#7c3aed', label, sublabel, centerContent, onClick, active }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 })

  const clamped = Math.max(0, Math.min(100, value))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (clamped / 100) * circumference

  const handleKeyDown = (e) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault()
      onClick(e)
    }
  }

  return (
    <div
      ref={ref}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-pressed={onClick ? Boolean(active) : undefined}
      className={`flex flex-col items-center gap-2 ${onClick ? 'cursor-pointer select-none rounded-xl focus-visible:outline-2 focus-visible:outline-violet-500' : ''}`}
    >
      <div className="relative transition-transform duration-300" style={{ width: size, height: size, transform: active ? 'scale(1.06)' : 'scale(1)' }}>
        {active && (
          <div
            className="absolute -inset-1.5 rounded-full opacity-60 blur-md"
            style={{ background: `radial-gradient(circle, ${color}40, transparent 70%)` }}
          />
        )}
        <svg width={size} height={size} className="-rotate-90 relative">
          {/* Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth={strokeWidth}
          />
          {/* Progress */}
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: inView ? offset : circumference }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
            style={{ filter: `drop-shadow(0 0 6px ${color}80)` }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          {centerContent ?? (
            <span className="text-base font-bold text-slate-100" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              {inView ? `${value}%` : '0%'}
            </span>
          )}
        </div>
      </div>
      {label && <span className={`text-xs font-semibold text-center transition-colors ${active ? 'text-slate-100' : 'text-slate-400'}`}>{label}</span>}
      {sublabel && <span className="text-[10px] text-slate-500 text-center">{sublabel}</span>}
    </div>
  )
}
