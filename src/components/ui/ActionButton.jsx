import { AnimatePresence, motion } from 'framer-motion'
import { Check, Loader2 } from 'lucide-react'

/**
 * Editorial button with crisp hover, tactile press, loading, and success states.
 */
export default function ActionButton({
  variant = 'cta', // 'cta' | 'outline'
  state = 'idle', // 'idle' | 'loading' | 'success'
  icon: Icon,
  successLabel = 'Done',
  loadingLabel = 'Working…',
  children,
  className = '',
  as = 'button',
  ...props
}) {
  const baseClass = variant === 'cta' ? 'btn-cta' : 'btn-outline-editorial'
  const Component = as === 'a' ? 'a' : 'button'

  return (
    <Component
      className={`${baseClass} ${className}`}
      data-state={state}
      disabled={as === 'button' ? state === 'loading' || props.disabled : undefined}
      {...props}
    >
      <AnimatePresence mode="wait" initial={false}>
        {state === 'loading' ? (
          <motion.span
            key="loading"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="inline-flex items-center gap-1"
          >
            <Loader2 size={16} className="animate-spin" />
            <span>{loadingLabel}</span>
          </motion.span>
        ) : state === 'success' ? (
          <motion.span
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.18 }}
            className="inline-flex items-center gap-1"
          >
            <Check size={16} />
            <span>{successLabel}</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="inline-flex items-center gap-1"
          >
            {children}
            {Icon && <Icon size={16} />}
          </motion.span>
        )}
      </AnimatePresence>
    </Component>
  )
}
