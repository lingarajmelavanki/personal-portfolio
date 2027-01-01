import { motion } from 'framer-motion'
import { personalInfo, timeline } from '../data/portfolio'

const FACTS = [
  { label: 'Degree', value: personalInfo.degree },
  { label: 'College', value: personalInfo.college },
  { label: 'Batch', value: personalInfo.batch },
  { label: 'Semester', value: `${personalInfo.semester} Semester` },
  { label: 'CGPA', value: personalInfo.cgpa },
  { label: 'Location', value: personalInfo.location },
  { label: 'Objective', value: personalInfo.objective },
]

export default function About() {
  return (
    <section id="about" className="py-12 md:py-16 rule-t">
      <div className="container-editorial">
        <p className="text-[13px] uppercase tracking-[0.14em] text-muted mb-2">
          03 / Developer Journey
        </p>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* Left column: verified academic profile */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <h2 className="font-serif text-[48px] sm:text-[64px] leading-[0.98] text-ink mb-4">
              Building strong <em className="italic">foundations</em>.
            </h2>

            <p className="text-[17px] leading-[1.6] text-muted mb-4">
              I&apos;m a {personalInfo.semester}-semester CS student at{' '}
              <span className="text-ink">{personalInfo.college}</span> focused on learning deeply
              through hands-on software builds rather than skipping fundamentals.
            </p>

            {/* Key facts table */}
            <dl className="rule-t mb-4">
              {FACTS.map((fact) => (
                <div
                  key={fact.label}
                  className="rule-b py-2 grid grid-cols-12 gap-2 items-baseline"
                >
                  <dt className="col-span-4 text-[12px] uppercase tracking-[0.1em] text-muted">
                    {fact.label}
                  </dt>
                  <dd className="col-span-8 text-[15px] font-medium text-ink">{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div>
              <p className="text-[12px] uppercase tracking-[0.14em] text-muted mb-2">
                Current Focus
              </p>
              <ul className="space-y-1">
                {personalInfo.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2 text-[15px] text-ink">
                    <span className="mt-[9px] w-1 h-1 rounded-full bg-accent shrink-0" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Right column: verified chronological timeline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="text-[13px] uppercase tracking-[0.14em] text-muted mb-3">
              Timeline · {personalInfo.batch} (No fabricated history)
            </p>

            <div className="rule-t">
              {timeline.map((entry) => (
                <div
                  key={entry.year + entry.title}
                  className="rule-b py-3 grid grid-cols-12 gap-2 items-baseline"
                >
                  <div className="col-span-3 sm:col-span-2">
                    <span className="font-serif italic text-[24px] leading-none text-accent tabular-nums block">
                      {entry.year}
                    </span>
                    <span className="text-[11px] uppercase tracking-[0.1em] text-muted">
                      {entry.kind}
                    </span>
                  </div>
                  <div className="col-span-9 sm:col-span-10">
                    <h3 className="text-[18px] font-semibold text-ink mb-1">{entry.title}</h3>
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
