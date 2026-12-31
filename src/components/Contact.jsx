import { useState } from 'react'
import { ArrowUpRight, Copy, Send } from 'lucide-react'
import { personalInfo } from '../data/portfolio'
import { sendContactMessage } from '../utils/api'
import ActionButton from './ui/ActionButton'

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }

function validate(form) {
  const err = {}
  if (!form.name.trim() || form.name.trim().length < 2) err.name = 'Enter your name (min 2 chars).'
  else if (form.name.trim().length > 80) err.name = 'Name must be 80 characters or fewer.'

  if (!EMAIL_REGEX.test(form.email.trim())) err.email = 'Enter a valid email address.'

  if (!form.subject.trim() || form.subject.trim().length < 3) err.subject = 'Add a short subject.'
  else if (form.subject.trim().length > 120) err.subject = 'Subject must be 120 characters or fewer.'

  if (!form.message.trim() || form.message.trim().length < 10) err.message = 'Write at least 10 characters.'
  else if (form.message.trim().length > 2000) err.message = 'Message must be 2000 characters or fewer.'

  return err
}

const fieldClass =
  'w-full bg-transparent border-b border-line-strong py-2 text-[17px] text-ink placeholder:text-muted placeholder:opacity-60 outline-none focus:border-accent transition-colors rounded-none'

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitState, setSubmitState] = useState('idle') // idle | loading | success
  const [apiError, setApiError] = useState('')
  const [copyState, setCopyState] = useState('idle') // idle | success

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
    if (apiError) setApiError('')
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email)
      setCopyState('success')
      setTimeout(() => setCopyState('idle'), 2200)
    } catch {
      window.location.href = `mailto:${personalInfo.email}`
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitState('loading')
    setApiError('')
    try {
      await sendContactMessage(form)
      setSubmitState('success')
      setForm(INITIAL_FORM)
      setTimeout(() => setSubmitState('idle'), 3500)
    } catch (err) {
      setSubmitState('idle')
      setApiError(err.message || 'Could not send message. Please email me directly.')
    }
  }

  return (
    <section id="contact" className="py-12 md:py-16 rule-t">
      <div className="container-editorial">
        <p className="text-[13px] uppercase tracking-[0.14em] text-muted mb-2">04 / Contact</p>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-6 items-start">
          {/* Left column */}
          <div className="lg:col-span-5">
            <h2 className="font-serif italic text-[64px] sm:text-[96px] leading-[0.94] text-ink mb-4">
              Let&apos;s talk.
            </h2>

            <p className="text-body text-muted mb-6">
              Open to software engineering internships, collaborations, and interesting technical conversations.
            </p>

            <div className="mb-6">
              <ActionButton
                variant="outline"
                state={copyState}
                icon={Copy}
                successLabel="Email Copied"
                onClick={handleCopyEmail}
              >
                {personalInfo.email}
              </ActionButton>
            </div>

            <div className="flex flex-wrap gap-4 text-[15px] font-medium text-ink">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-rule"
              >
                GitHub <ArrowUpRight size={14} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="link-rule"
              >
                LinkedIn <ArrowUpRight size={14} />
              </a>
              <a
                href={personalInfo.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="link-rule"
              >
                X / Twitter <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right column: minimalist hairline form */}
          <form onSubmit={handleSubmit} noValidate className="lg:col-span-7 space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="c-name" className="block text-[12px] uppercase tracking-[0.14em] text-muted mb-1">
                  Name
                </label>
                <input
                  id="c-name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  className={fieldClass}
                  aria-invalid={Boolean(errors.name)}
                />
                {errors.name && <p className="mt-1 text-[13px] text-accent">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="c-email" className="block text-[12px] uppercase tracking-[0.14em] text-muted mb-1">
                  Email
                </label>
                <input
                  id="c-email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={fieldClass}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email && <p className="mt-1 text-[13px] text-accent">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="c-subject" className="block text-[12px] uppercase tracking-[0.14em] text-muted mb-1">
                Subject
              </label>
              <input
                id="c-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Internship, project idea, or hello"
                className={fieldClass}
                aria-invalid={Boolean(errors.subject)}
              />
              {errors.subject && <p className="mt-1 text-[13px] text-accent">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="c-message" className="block text-[12px] uppercase tracking-[0.14em] text-muted mb-1">
                Message
              </label>
              <textarea
                id="c-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                placeholder="Tell me a bit about what you're building…"
                className={`${fieldClass} resize-none`}
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <p className="mt-1 text-[13px] text-accent">{errors.message}</p>}
            </div>

            {apiError && (
              <p className="text-[14px] text-accent">
                {apiError}{' '}
                <a
                  href={`mailto:${personalInfo.email}?subject=${encodeURIComponent(
                    form.subject || 'Hello from your portfolio'
                  )}&body=${encodeURIComponent(
                    form.message ? `${form.message}\n\n— ${form.name || ''}` : ''
                  )}`}
                  className="underline text-ink hover:text-accent transition-colors"
                >
                  Open in email app
                </a>
              </p>
            )}

            <div className="pt-2">
              <ActionButton
                type="submit"
                variant="cta"
                state={submitState}
                icon={Send}
                loadingLabel="Sending…"
                successLabel="Message Sent"
              >
                Send Message
              </ActionButton>
            </div>
          </form>
        </div>
      </div>
    </section>
  )
}
