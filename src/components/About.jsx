import { motion } from 'framer-motion'
import { personalInfo, timeline } from '../data/portfolio'

const FACTS = [
  { label: 'Degree', value: personalInfo.degree },
  { label: 'College', value: personalInfo.college },
  { label: 'Batch', value: personalInfo.batch },
  { label: 'Semester', value: `${personalInfo.semester} Semester` },
  { label: 'Location', value: personalInfo.location },
  { label: 'Focus', value: 'Full-Stack, Backend & Applied AI' },
]

export default function About() {
  return (
    <section id="about" className="py-12 md:py-16 rule-t">
      <div className="container-editorial">
        <p className="text-[13px] uppercase tracking-[0.14em] text-muted mb-2">02 / About</p>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* Left column: honest narrative & facts */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h2 className="font-serif text-[48px] sm:text-[64px] leading-[0.98] text-ink mb-4">
              Learning by <em className="italic">shipping</em> real systems.
            </h2>

            <p className="text-body text-muted mb-6">
              I&apos;m Lingaraj — a {personalInfo.semester}-semester Computer Science student at{' '}
              <span className="text-ink">{personalInfo.college}</span>. I prefer writing real backend
              APIs, relational schemas, and useful interfaces over tutorial clones.
            </p>

            {/* Key facts table */}
            <dl className="rule-t">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="rule-b py-2 grid grid-cols-12 gap-2 items-baseline"
                >
                  <dt className="col-span-4 text-[13px] uppercase tracking-[0.1em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="col-span-8 text-[16px] font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          {/* Right column: chronological engineering log */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-[13px] uppercase tracking-[0.14em] text-muted mb-3">
              Timeline · {personalInfo.batch}
            </p>

            <div className="rule-t">
              {timeline.map((entry) => (
                <div
                  key={entry.year + entry.title}
                  className="rule-b py-3 grid grid-cols-12 gap-2 items-baseline"
                >
                  <span className="col-span-3 sm:col-span-2 font-serif italic text-[26px] leading-none text-accent tabular-nums">
                    {entry.year}
                  </span>
                  <div className="col-span-9 sm:col-span-10">
                    <h3 className="text-[19px] font-semibold text-ink mb-1">{entry.title}</h3>
                    <p className="text-[15px] leading-[1.55] text-muted">{entry.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
