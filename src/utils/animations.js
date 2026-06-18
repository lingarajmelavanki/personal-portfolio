// ============================================================
// Animation Variants — Framer Motion presets
// ============================================================

// Easing curves
export const easing = {
  smooth: [0.16, 1, 0.3, 1],
  snappy: [0.4, 0, 0.2, 1],
  spring: { type: 'spring', stiffness: 300, damping: 30 },
  springBouncy: { type: 'spring', stiffness: 400, damping: 20 },
}

// ─── Fade variants ───────────────────────────────────────────
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.6, ease: easing.smooth },
  },
}

export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easing.smooth },
  },
}

export const fadeInDown = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easing.smooth },
  },
}

export const fadeInLeft = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easing.smooth },
  },
}

export const fadeInRight = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.7, ease: easing.smooth },
  },
}

// ─── Scale variants ──────────────────────────────────────────
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: easing.smooth },
  },
}

export const scaleInBouncy = {
  hidden: { opacity: 0, scale: 0.6 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: easing.springBouncy,
  },
}

// ─── Container (stagger) variants ───────────────────────────
export const staggerContainer = (stagger = 0.1, delay = 0) => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
})

export const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easing.smooth },
  },
}

// ─── Section header ─────────────────────────────────────────
export const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

export const headerBadge = {
  hidden: { opacity: 0, scale: 0.8, y: -10 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, ease: easing.smooth },
  },
}

export const headerTitle = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: easing.smooth },
  },
}

export const headerSubtitle = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easing.smooth, delay: 0.1 },
  },
}

// ─── Card hover animations ───────────────────────────────────
export const cardHover = {
  rest: { scale: 1, y: 0 },
  hover: {
    scale: 1.02,
    y: -6,
    transition: { duration: 0.3, ease: easing.smooth },
  },
}

export const cardHoverGlow = {
  rest: { boxShadow: '0 4px 40px rgba(0,0,0,0.4)' },
  hover: {
    boxShadow: '0 12px 60px rgba(124, 58, 237, 0.25), 0 4px 40px rgba(0,0,0,0.6)',
    transition: { duration: 0.3 },
  },
}

// ─── Progress bar ────────────────────────────────────────────
export const progressBar = (width) => ({
  hidden: { width: 0, opacity: 0 },
  visible: {
    width: `${width}%`,
    opacity: 1,
    transition: { duration: 1.2, ease: easing.smooth, delay: 0.2 },
  },
})

// ─── Loading screen ──────────────────────────────────────────
export const loadingContainer = {
  visible: {
    opacity: 1,
    transition: { duration: 0.3, ease: 'easeInOut' },
  },
  exit: {
    opacity: 0,
    y: -30,
    transition: { duration: 0.8, ease: easing.smooth, delay: 0.3 },
  },
}

// ─── Floating animation ──────────────────────────────────────
export const floatAnimation = (delay = 0, amplitude = 15) => ({
  y: [0, -amplitude, 0],
  transition: {
    duration: 4 + delay,
    repeat: Infinity,
    ease: 'easeInOut',
    delay,
  },
})

// ─── Page transition ─────────────────────────────────────────
export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: easing.smooth },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.4, ease: 'easeIn' },
  },
}

// ─── Viewport settings ───────────────────────────────────────
export const viewportOnce = { once: true, margin: '-80px' }
export const viewportRepeat = { once: false, margin: '-100px' }
