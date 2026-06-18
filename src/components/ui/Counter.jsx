import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'

export default function Counter({ end, suffix = '', prefix = '', duration = 2, decimals = 0, className = '' }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 })

  return (
    <span ref={ref} className={className}>
      {inView ? (
        <CountUp end={end} duration={duration} suffix={suffix} prefix={prefix} decimals={decimals} />
      ) : (
        `${prefix}0${suffix}`
      )}
    </span>
  )
}
