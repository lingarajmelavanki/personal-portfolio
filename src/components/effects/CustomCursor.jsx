import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const ringRef = useRef(null)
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

    const handleHoverEnter = () => setHovered(true)
    const handleHoverLeave = () => setHovered(false)
    const handleMouseDown = () => setClicked(true)
    const handleMouseUp = () => setClicked(false)
    const handleMouseLeave = () => setHidden(true)
    const handleMouseEnter = () => setHidden(false)

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    document.documentElement.addEventListener('mouseleave', handleMouseLeave)
    document.documentElement.addEventListener('mouseenter', handleMouseEnter)

    const interactives = document.querySelectorAll(
      'a, button, [role="button"], input, textarea, select, label, [tabindex]'
    )
    interactives.forEach((el) => {
      el.addEventListener('mouseenter', handleHoverEnter)
      el.addEventListener('mouseleave', handleHoverLeave)
    })

    // MutationObserver to handle dynamic elements
    const observer = new MutationObserver(() => {
      const freshInteractives = document.querySelectorAll(
        'a, button, [role="button"], input, textarea, select, label, [tabindex]'
      )
      freshInteractives.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverEnter)
        el.removeEventListener('mouseleave', handleHoverLeave)
        el.addEventListener('mouseenter', handleHoverEnter)
        el.addEventListener('mouseleave', handleHoverLeave)
      })
    })
    observer.observe(document.body, { childList: true, subtree: true })

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave)
      document.documentElement.removeEventListener('mouseenter', handleMouseEnter)
      interactives.forEach((el) => {
        el.removeEventListener('mouseenter', handleHoverEnter)
        el.removeEventListener('mouseleave', handleHoverLeave)
      })
      observer.disconnect()
    }
  }, [mouseX, mouseY])

  return (
    <>
      {/* Dot cursor */}
      <motion.div
        ref={cursorRef}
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
        ref={ringRef}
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
