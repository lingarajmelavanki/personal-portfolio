import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion'

/**
 * TiltCard — wraps children in a card that tilts in 3D space
 * following the cursor position, with a subtle glare highlight
 * that tracks the pointer. Resets smoothly on mouse leave.
 */
export default function TiltCard({ children, className = '', style = {}, glareColor = '124,58,237', maxTilt = 8 }) {
  const ref = useRef(null)
  const [hovering, setHovering] = useState(false)

  const x = useMotionValue(0.5)
  const y = useMotionValue(0.5)

  const springConfig = { damping: 22, stiffness: 220, mass: 0.6 }
  const sx = useSpring(x, springConfig)
  const sy = useSpring(y, springConfig)

  const rotateX = useTransform(sy, [0, 1], [maxTilt, -maxTilt])
  const rotateY = useTransform(sx, [0, 1], [-maxTilt, maxTilt])

  const glareXPct = useTransform(sx, [0, 1], ['0%', '100%'])
  const glareYPct = useTransform(sy, [0, 1], ['0%', '100%'])
  const glareBg = useMotionTemplate`radial-gradient(circle at ${glareXPct} ${glareYPct}, rgba(${glareColor},0.18), transparent 60%)`

  const handleMouseMove = (e) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    x.set((e.clientX - rect.left) / rect.width)
    y.set((e.clientY - rect.top) / rect.height)
  }

  const handleMouseEnter = () => setHovering(true)
  const handleMouseLeave = () => {
    setHovering(false)
    x.set(0.5)
    y.set(0.5)
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1200,
        transformStyle: 'preserve-3d',
        ...style,
      }}
      className={`relative ${className}`}
    >
      {/* Glare highlight */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none transition-opacity duration-300"
        style={{ background: glareBg, opacity: hovering ? 1 : 0, zIndex: 1 }}
      />
      <div style={{ transform: 'translateZ(24px)', transformStyle: 'preserve-3d', position: 'relative' }}>
        {children}
      </div>
    </motion.div>
  )
}
