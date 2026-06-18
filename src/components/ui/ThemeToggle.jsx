import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sparkles } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.92 }}
      className="relative w-9 h-9 rounded-lg flex items-center justify-center overflow-hidden transition-colors"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
      aria-label={`Switch to ${theme === 'nebula' ? 'Aurora' : 'Nebula'} theme`}
      title={`Switch to ${theme === 'nebula' ? 'Aurora' : 'Nebula'} theme`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {theme === 'nebula' ? (
          <motion.span
            key="moon"
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Moon size={15} className="text-violet-400" />
          </motion.span>
        ) : (
          <motion.span
            key="aurora"
            initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <Sparkles size={15} className="text-cyan-400" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}
