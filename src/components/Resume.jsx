import { ArrowUpRight, Download, FileText, Mail } from 'lucide-react'
import { personalInfo } from '../data/portfolio'
import ActionButton from './ui/ActionButton'

export default function Resume() {
  const hasResume = Boolean(personalInfo.resumeUrl)

  return (
    <section id="resume" className="py-12 md:py-16 rule-t">
      <div className="container-editorial">
        <p className="text-[13px] uppercase tracking-[0.14em] text-muted mb-2">
          05 / Resume
        </p>

        <div className="grid lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6">
            <h2 className="font-serif text-[48px] sm:text-[64px] leading-[0.98] text-ink mb-3">
              Ready for <em className="italic">placement</em> reviews.
            </h2>
            <p className="text-[17px] leading-[1.6] text-muted mb-4 max-w-[560px]">
              Concise overview of my Computer Science coursework at {personalInfo.college},
              current CGPA ({personalInfo.cgpa}), core languages, and shipped full-stack / AI
              projects.
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {hasResume ? (
                <ActionButton
                  as="a"
                  href={personalInfo.resumeUrl}
                  download
                  variant="cta"
                  icon={Download}
                >
                  Download Resume (PDF)
                </ActionButton>
              ) : (
                <ActionButton
                  as="a"
                  href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                    'Resume Request — Lingaraj Melavanki'
                  )}`}
                  variant="cta"
                  icon={Mail}
                >
                  Request Resume via Email
                </ActionButton>
              )}

              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-editorial"
              >
                <span>LinkedIn</span>
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 border border-line bg-surface p-4 sm:p-6">
            <div className="flex items-start gap-2 rule-b pb-3 mb-3">
              <FileText size={20} className="text-accent shrink-0 mt-[2px]" aria-hidden="true" />
              <div>
                <h3 className="text-[18px] font-semibold text-ink">
                  {personalInfo.name} — Resume Snapshot
                </h3>
                <p className="text-[13px] text-muted">
                  {personalInfo.degree} · {personalInfo.batch} · CGPA {personalInfo.cgpa}
                </p>
              </div>
            </div>

            <dl className="space-y-2 text-[14px]">
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-4 uppercase tracking-[0.1em] text-[12px] text-muted">
                  Institution
                </dt>
                <dd className="col-span-8 text-ink">{personalInfo.college}</dd>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-4 uppercase tracking-[0.1em] text-[12px] text-muted">
                  Core Languages
                </dt>
                <dd className="col-span-8 text-ink">Java, JavaScript, Python, C, SQL</dd>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-4 uppercase tracking-[0.1em] text-[12px] text-muted">
                  Web & Data
                </dt>
                <dd className="col-span-8 text-ink">React, Node.js, Express, FastAPI, MySQL</dd>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <dt className="col-span-4 uppercase tracking-[0.1em] text-[12px] text-muted">
                  PDF Status
                </dt>
                <dd className="col-span-8 text-muted">
                  {hasResume ? (
                    <span className="text-ink font-medium">Available for download</span>
                  ) : (
                    <>
                      Pending upload — place file at{' '}
                      <span className="text-ink font-medium">frontend/public/resume.pdf</span> and
                      set <span className="text-ink font-medium">resumeUrl: &apos;/resume.pdf&apos;</span>.
                    </>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
