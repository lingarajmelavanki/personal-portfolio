import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { engineeringTopics } from '../data/portfolio'

export default function Engineering() {
  return (
    <section id="engineering" className="py-12 md:py-16 rule-t">
      <div className="container-editorial">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[13px] uppercase tracking-[0.14em] text-muted mb-2">
              02 / Engineering & Problem Solving
            </p>
            <h2 className="font-serif text-[48px] sm:text-[64px] leading-[0.98] text-ink">
              How I think about <em className="italic">systems</em>.
            </h2>
          </div>

          <p className="max-w-[400px] text-[15px] leading-[1.55] text-muted">
            Concise architecture patterns practiced in my shipped projects and active Java / DSA
            preparation — grounded in real code, not buzzwords.
          </p>
        </div>

        {/* Clean 2-column Swiss architectural grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {engineeringTopics.map((topic, idx) => (
            <motion.article
              key={topic.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.04 }}
              className="rule-t pt-3 pb-2 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-serif italic text-[24px] text-accent tabular-nums">
                    {topic.number}
                  </span>
                  <h3 className="text-[20px] font-semibold text-ink">{topic.title}</h3>
                </div>
                <p className="text-[15px] leading-[1.55] text-muted mb-3">{topic.summary}</p>
              </div>

              {/* Compact minimalist flow diagram */}
              <div className="flex flex-wrap items-center gap-1" aria-label={`${topic.title} workflow`}>
                {topic.flow.map((step, sIdx) => (
                  <div key={step} className="inline-flex items-center gap-1">
                    <span className="border border-line-strong bg-surface px-2 py-[4px] text-[12px] font-medium text-ink">
                      {step}
                    </span>
                    {sIdx < topic.flow.length - 1 && (
                      <ArrowRight size={12} className="text-accent shrink-0" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>

              <p className="text-[12px] text-muted">{topic.evidence}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
