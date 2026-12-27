import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, textarea, select, label, [tabindex]'

export default function CustomCursor() {
  const [hovered, setHovered] = useState(false)
  const [clicked, setClicked] = useState(false)
  const [hidden, setHidden] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const springConfig = { damping: 26, stiffness: 300, mass: 0.5 }
  const dotX = useSpring(mouseX, { damping: 40, stiffness: 600, mass: 0.3 })
  const dotY = useSpring(mouseY, { damping: 40, stiffness: 600, mass: 0.3 })
  const ringX = useSpring(mouseX, springConfig)
  const ringY = useSpring(mouseY, springConfig)

  useEffect(() => {
    const move = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    const handleMouseOver = (e) => {
      if (e.target.closest?.(INTERACTIVE_SELECTOR)) setHovered(true)
    }
    const handleMouseOut = (e) => {
      const fromInteractive = e.target.closest?.(INTERACTIVE_SELECTOR)
      const toInteractive = e.relatedTarget?.closest?.(INTERACTIVE_SELECTOR)
      if (fromInteractive && !toInteractive) setHovered(false)
    }
    const handleMouseDown = () => setClicked(true)
    const handleMouseUp = () => setClicked(false)
    const handleMouseLeave = () => setHidden(true)
    const handleMouseEnter = () => setHidden(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    document.documentElement.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [mouseX, mouseY])

  return (
    <>
      {/* Dot cursor */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            scale: clicked ? 0.5 : hovered ? 1.5 : 1,
            opacity: hidden ? 0 : 1,
            backgroundColor: hovered ? '#7c3aed' : '#ffffff',
          }}
          transition={{ duration: 0.15 }}
          className="w-2.5 h-2.5 rounded-full"
          style={{ boxShadow: hovered ? '0 0 12px rgba(124,58,237,0.8)' : 'none' }}
        />
      </motion.div>

      {/* Ring cursor */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
      >
        <motion.div
          animate={{
            scale: clicked ? 0.7 : hovered ? 1.8 : 1,
            opacity: hidden ? 0 : hovered ? 0.6 : 0.3,
            borderColor: hovered ? '#7c3aed' : 'rgba(255,255,255,0.5)',
          }}
          transition={{ duration: 0.2 }}
          className="w-8 h-8 rounded-full border"
        />
      </motion.div>
    </>
  )
}
