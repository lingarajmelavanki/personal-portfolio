import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

const LOAD_STEPS = [
  'Initializing system...',
  'Loading components...',
  'Compiling portfolio...',
  'Rendering experience...',
  'Almost there...',
]

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [step, setStep] = useState(0)
  const doneRef = useRef(false)
  const finishTimerRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const next = Math.min(100, prev + Math.random() * 18 + 4)
        if (next >= 100) clearInterval(interval)
        return next
      })
    }, 180)

    const stepInterval = setInterval(() => {
      setStep((s) => Math.min(s + 1, LOAD_STEPS.length - 1))
    }, 600)

    return () => {
      clearInterval(interval)
      clearInterval(stepInterval)
      if (finishTimerRef.current) clearTimeout(finishTimerRef.current)
    }
  }, [])

  useEffect(() => {
    if (progress >= 100 && !doneRef.current) {
      doneRef.current = true
      finishTimerRef.current = setTimeout(() => {
        onComplete()
      }, 450)
    }
  }, [progress, onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-space-950"
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
          {/* Grid background */}
          <div className="absolute inset-0 grid-pattern opacity-40" />

          {/* Glowing orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-violet-700/10 blur-[120px] animate-breathe" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-cyan-700/10 blur-[100px] animate-breathe" style={{ animationDelay: '1.5s' }} />

          {/* Content */}
          <div className="relative flex flex-col items-center gap-8 z-10">
            {/* Monogram */}
            <motion.div
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              {/* Rotating ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-[-12px] rounded-full"
                style={{
                  background: 'conic-gradient(from 0deg, #7c3aed, #06b6d4, #d946ef, transparent, #7c3aed)',
                  mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))',
                  WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), black calc(100% - 2px))',
                }}
              />
              <div
                className="w-20 h-20 rounded-2xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2))',
                  border: '1px solid rgba(124,58,237,0.4)',
                  boxShadow: '0 0 40px rgba(124,58,237,0.3)',
                }}
              >
                <span
                  className="text-2xl font-bold"
                  style={{
                    background: 'linear-gradient(135deg, #a78bfa, #22d3ee)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  LM
                </span>
              </div>
            </motion.div>

            {/* Name */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <p className="text-2xl font-bold text-slate-100" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Lingaraj Melavanki
              </p>
              <p className="text-sm text-slate-500 mt-1 font-mono tracking-widest uppercase">
                Full Stack Developer
              </p>
            </motion.div>

            {/* Progress */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="w-64 flex flex-col gap-2"
            >
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500 font-mono">{LOAD_STEPS[step]}</span>
                <span className="text-xs text-violet-400 font-mono">{Math.round(progress)}%</span>
              </div>
              <div className="h-[2px] bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    background: 'linear-gradient(90deg, #7c3aed, #06b6d4)',
                    boxShadow: '0 0 8px rgba(124,58,237,0.6)',
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
            </motion.div>
          </div>

          {/* Corner decoration */}
          <div className="absolute bottom-8 left-8 text-xs text-slate-700 font-mono">
            v1.0.0 • portfolio
          </div>
          <div className="absolute bottom-8 right-8 text-xs text-slate-700 font-mono">
            Dr. AIT • Karnataka
          </div>
    </motion.div>
  )
}
