import { useState } from 'react'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import {
  Mail, MapPin, Send, Loader2, User, Tag, MessageSquare,
  Github, Linkedin, Twitter, CheckCircle2, AlertCircle,
} from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import { personalInfo } from '../../data/portfolio'
import { sendContactMessage } from '../../utils/api'
import { fadeInLeft, fadeInRight, viewportOnce } from '../../utils/animations'

const SOCIAL_LINKS = [
  { icon: Github, href: personalInfo.github, label: 'GitHub', color: '#a78bfa' },
  { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn', color: '#22d3ee' },
  { icon: Twitter, href: personalInfo.twitter, label: 'Twitter', color: '#38bdf8' },
]

const INITIAL_FORM = { name: '', email: '', subject: '', message: '' }

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(form) {
  const errors = {}
  if (!form.name.trim()) errors.name = 'Please enter your name'
  else if (form.name.trim().length < 2) errors.name = 'Name is too short'
  else if (form.name.trim().length > 80) errors.name = 'Name must be 80 characters or fewer'

  if (!form.email.trim()) errors.email = 'Please enter your email'
  else if (!EMAIL_REGEX.test(form.email.trim())) errors.email = 'Enter a valid email address'

  if (!form.subject.trim()) errors.subject = 'Please add a subject'
  else if (form.subject.trim().length < 3) errors.subject = 'Subject is too short'
  else if (form.subject.trim().length > 120) errors.subject = 'Subject must be 120 characters or fewer'

  if (!form.message.trim()) errors.message = 'Please write a message'
  else if (form.message.trim().length < 10) errors.message = 'Message should be at least 10 characters'
  else if (form.message.trim().length > 2000) errors.message = 'Message must be 2000 characters or fewer'

  return errors
}

function FormField({ icon: Icon, label, error, children }) {
  return (
    <div>
      <label className="flex items-center gap-2 text-xs font-mono font-medium text-slate-400 mb-2 uppercase tracking-wider">
        <Icon size={13} /> {label}
      </label>
      {children}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-1.5 text-xs text-red-400 mt-1.5"
        >
          <AlertCircle size={12} /> {error}
        </motion.p>
      )}
    </div>
  )
}

const inputClass = (hasError) =>
  `w-full px-4 py-3 rounded-xl text-sm text-slate-200 placeholder-slate-500 outline-none transition-all duration-200 bg-white/[0.03] border ${
    hasError
      ? 'border-red-500/40 focus:border-red-500/60 focus:ring-1 focus:ring-red-500/30'
      : 'border-white/[0.08] focus:border-violet-500/50 focus:ring-1 focus:ring-violet-500/30'
  }`

export default function Contact() {
  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | submitting | success | error

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate(form)
    setErrors(validationErrors)
    if (Object.keys(validationErrors).length > 0) {
      toast.error('Please fix the highlighted fields')
      return
    }

    setStatus('submitting')
    try {
      await sendContactMessage(form)
      setStatus('success')
      toast.success("Message sent! I'll get back to you soon.")
      setForm(INITIAL_FORM)
      setTimeout(() => setStatus('idle'), 3000)
    } catch (err) {
      setStatus('error')
      toast.error(err.message || 'Failed to send message. Please try again.')
      setTimeout(() => setStatus('idle'), 3000)
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 section-bg-glow">
      <div className="section-container relative">
        <SectionHeader
          badge="Get In Touch"
          title="Let's Build Something"
          subtitle="Have a project, an internship opportunity, or just want to talk tech? My inbox is open."
        />

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Left: info */}
          <motion.div
            variants={fadeInLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-100 mb-3" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Open to internships, freelance work & collaborations
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                I&apos;m actively looking for opportunities to apply what I&apos;m learning to real-world problems —
                whether that&apos;s an internship, a freelance gig, or an open-source collaboration. Reach out and
                let&apos;s talk.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-3 p-4 rounded-xl glass hover:border-white/10 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(124,58,237,0.12)' }}>
                  <Mail size={16} className="text-violet-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-slate-500 uppercase tracking-wide font-mono">Email</p>
                  <p className="text-sm text-slate-200 font-medium truncate group-hover:text-violet-300 transition-colors">
                    {personalInfo.email}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-3 p-4 rounded-xl glass">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(6,182,212,0.12)' }}>
                  <MapPin size={16} className="text-cyan-400" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-slate-500 uppercase tracking-wide font-mono">Location</p>
                  <p className="text-sm text-slate-200 font-medium truncate">{personalInfo.location}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-4 rounded-xl glass">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'rgba(34,197,94,0.12)' }}>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-400 animate-pulse" />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-slate-500 uppercase tracking-wide font-mono">Availability</p>
                  <p className="text-sm text-slate-200 font-medium">Open to opportunities</p>
                </div>
              </div>
            </div>

            {/* Social links */}
            <div>
              <p className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-3">Find me online</p>
              <div className="flex gap-3">
                {SOCIAL_LINKS.map(({ icon: Icon, href, label, color }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    title={label}
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 glass hover:scale-110"
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = color + '40'
                      e.currentTarget.style.boxShadow = `0 0 16px ${color}30`
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = ''
                      e.currentTarget.style.boxShadow = 'none'
                    }}
                  >
                    <Icon size={18} style={{ color }} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-3"
          >
            <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 sm:p-8 flex flex-col gap-5" noValidate>
              <div className="grid sm:grid-cols-2 gap-5">
                <FormField icon={User} label="Name" error={errors.name}>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className={inputClass(!!errors.name)}
                    aria-invalid={!!errors.name}
                  />
                </FormField>

                <FormField icon={Mail} label="Email" error={errors.email}>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass(!!errors.email)}
                    aria-invalid={!!errors.email}
                  />
                </FormField>
              </div>

              <FormField icon={Tag} label="Subject" error={errors.subject}>
                <input
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What's this about?"
                  className={inputClass(!!errors.subject)}
                  aria-invalid={!!errors.subject}
                />
              </FormField>

              <FormField icon={MessageSquare} label="Message" error={errors.message}>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project, opportunity, or just say hi..."
                  rows={5}
                  className={`${inputClass(!!errors.message)} resize-none`}
                  aria-invalid={!!errors.message}
                />
              </FormField>

              <motion.button
                type="submit"
                disabled={status === 'submitting'}
                whileHover={{ scale: status === 'submitting' ? 1 : 1.02 }}
                whileTap={{ scale: status === 'submitting' ? 1 : 0.98 }}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-white transition-all disabled:opacity-70"
                style={{
                  background:
                    status === 'success'
                      ? 'linear-gradient(135deg, #22c55e, #16a34a)'
                      : status === 'error'
                      ? 'linear-gradient(135deg, #ef4444, #dc2626)'
                      : 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                  boxShadow: '0 0 24px rgba(124,58,237,0.3)',
                }}
              >
                {status === 'submitting' && <Loader2 size={16} className="animate-spin" />}
                {status === 'success' && <CheckCircle2 size={16} />}
                {status === 'error' && <AlertCircle size={16} />}
                {status === 'idle' && <Send size={16} />}
                {status === 'submitting' ? 'Sending...' : status === 'success' ? 'Message Sent!' : status === 'error' ? 'Try Again' : 'Send Message'}
              </motion.button>

              <p className="text-xs text-slate-600 text-center font-mono">
                Your message goes straight to my inbox — no spam, ever.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
