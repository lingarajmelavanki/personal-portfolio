import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { Github, Linkedin, Twitter, Mail, Download, ChevronDown, ArrowRight, MapPin, Briefcase } from 'lucide-react'
import toast from 'react-hot-toast'
import ParticleBackground from '../effects/ParticleBackground'
import CountUp from 'react-countup'
import { useInView } from 'react-intersection-observer'
import { personalInfo } from '../../data/portfolio'

const STATS = [
  { value: 8, suffix: '+', label: 'Projects' },
  { value: 12, suffix: '+', label: 'Technologies' },
  { value: 312, suffix: '+', label: 'Commits' },
  { value: 800, suffix: '+', label: 'Hours Coded' },
]

const SOCIAL_LINKS = [
  { icon: Github, href: personalInfo.github, label: 'GitHub', color: '#a78bfa' },
  { icon: Linkedin, href: personalInfo.linkedin, label: 'LinkedIn', color: '#22d3ee' },
  { icon: Twitter, href: personalInfo.twitter, label: 'Twitter', color: '#38bdf8' },
  { icon: Mail, href: `mailto:${personalInfo.email}`, label: 'Email', color: '#e879f9' },
]

function StatCard({ value, suffix, label, delay }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 })
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative p-4 rounded-2xl text-center group overflow-hidden"
      style={{
        background: 'rgba(255,255,255,0.03)',
        border: '1px solid rgba(255,255,255,0.07)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Hover gradient */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
        style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(6,182,212,0.04))' }}
      />
      <div className="relative">
        <div
          className="text-2xl sm:text-3xl font-bold"
          style={{
            background: 'linear-gradient(135deg, #a78bfa, #22d3ee)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          {inView ? (
            <CountUp end={value} duration={2} suffix={suffix} />
          ) : (
            `0${suffix}`
          )}
        </div>
        <div className="text-xs text-slate-500 mt-1 font-medium">{label}</div>
      </div>
    </motion.div>
  )
}

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: 'rgb(var(--canvas))' }}
    >
      {/* Particle canvas */}
      <ParticleBackground />

      {/* Gradient mesh background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full blur-[150px] opacity-20"
          style={{ background: 'radial-gradient(circle, #7c3aed, transparent 70%)' }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-15"
          style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-[400px] h-[400px] rounded-full blur-[130px] opacity-10"
          style={{ background: 'radial-gradient(circle, #d946ef, transparent 70%)' }}
        />
      </div>

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-pattern opacity-30 pointer-events-none" />

      {/* Main content */}
      <div className="relative z-10 section-container w-full">
        <div className="flex flex-col items-center text-center pt-24 pb-12">
          {/* Status badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex items-center gap-2 mb-8"
          >
            <div
              className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium"
              style={{
                background: 'rgba(34, 197, 94, 0.08)',
                border: '1px solid rgba(34, 197, 94, 0.2)',
                color: '#86efac',
              }}
            >
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Available for opportunities
            </div>
          </motion.div>

          {/* Profile avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-8"
          >
            {/* Rotating gradient ring */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[-3px] rounded-full"
              style={{
                background: 'conic-gradient(from 0deg, #7c3aed, #06b6d4, #d946ef, rgba(0,0,0,0), #7c3aed)',
                padding: '2px',
                borderRadius: '50%',
              }}
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-[-6px] rounded-full opacity-40"
              style={{
                background: 'conic-gradient(from 180deg, #7c3aed, transparent, #06b6d4, transparent)',
                padding: '1px',
              }}
            />
            <div
              className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full flex items-center justify-center overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(124,58,237,0.3), rgba(6,182,212,0.2), rgba(217,70,239,0.2))',
                border: '3px solid rgb(var(--canvas))',
                zIndex: 1,
              }}
            >
              {/* Initials placeholder */}
              <span
                className="text-4xl sm:text-5xl font-bold select-none"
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

          {/* Location + College */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="flex items-center gap-4 mb-4 text-sm text-slate-500"
          >
            <span className="flex items-center gap-1">
              <MapPin size={12} className="text-violet-400" />
              {personalInfo.locationShort}
            </span>
            <span className="w-px h-3 bg-slate-700" />
            <span className="flex items-center gap-1">
              <Briefcase size={12} className="text-cyan-400" />
              {personalInfo.collegeShort}
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-5xl lg:text-7xl xl:text-8xl font-bold text-slate-100 leading-none mb-4 tracking-tight"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            {personalInfo.name}
          </motion.h1>

          {/* Typewriter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="text-xl sm:text-2xl lg:text-3xl font-medium mb-6 h-10 flex items-center"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          >
            <span className="text-slate-400 mr-2">I&apos;m a</span>
            <TypeAnimation
              sequence={[
                'Full Stack Developer',
                2000,
                'Backend Engineer',
                2000,
                'API Builder',
                2000,
                'Problem Solver',
                2000,
                'Code Enthusiast',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              style={{
                background: 'linear-gradient(135deg, #a78bfa, #22d3ee)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                fontWeight: 700,
              }}
            />
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-slate-400 text-base sm:text-lg max-w-xl leading-relaxed mb-8"
          >
            {personalInfo.shortBio}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 mb-10"
          >
            <motion.button
              whileHover={{ scale: 1.04, boxShadow: '0 0 40px rgba(124,58,237,0.5)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold text-white transition-all"
              style={{
                background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                boxShadow: '0 0 24px rgba(124,58,237,0.35)',
              }}
            >
              Hire Me
              <ArrowRight size={16} />
            </motion.button>

            <motion.a
              href={personalInfo.resumeUrl || '#'}
              onClick={(e) => {
                if (!personalInfo.resumeUrl) {
                  e.preventDefault()
                  toast('Resume PDF coming soon — feel free to reach out via email!', { icon: '📄' })
                }
              }}
              download={Boolean(personalInfo.resumeUrl) || undefined}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold transition-all"
              style={{
                background: 'transparent',
                border: '1px solid rgba(124,58,237,0.4)',
                color: '#a78bfa',
              }}
            >
              <Download size={16} />
              Download CV
            </motion.a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
            className="flex items-center gap-3 mb-14"
          >
            {SOCIAL_LINKS.map(({ icon: Icon, href, label, color }, i) => {
              const isExternal = href.startsWith('http')
              return (
              <motion.a
                key={label}
                href={href}
                target={isExternal ? '_blank' : undefined}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                whileHover={{ scale: 1.15, y: -3 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9 + i * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300"
                style={{
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                aria-label={label}
                title={label}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = color + '40'
                  e.currentTarget.style.background = color + '15'
                  e.currentTarget.style.boxShadow = `0 0 16px ${color}30`
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <Icon size={17} style={{ color }} />
              </motion.a>
              )
            })}
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.0, duration: 0.7 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-xl"
          >
            {STATS.map((stat, i) => (
              <StatCard key={stat.label} {...stat} delay={1.0 + i * 0.08} />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToAbout}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-600 hover:text-slate-400 transition-colors"
      >
        <span className="text-xs font-mono tracking-widest">scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  )
}
