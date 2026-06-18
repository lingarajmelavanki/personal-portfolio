import { motion } from 'framer-motion'
import { CheckCircle2, GraduationCap, MapPin, Briefcase, Sparkles, Code2 } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import Counter from '../ui/Counter'
import { personalInfo } from '../../data/portfolio'
import { staggerContainer, staggerItem, fadeInLeft, fadeInRight, viewportOnce } from '../../utils/animations'

const GOALS = [
  'Become a confident, production-grade Full Stack Developer',
  'Master the Node.js, Express & REST API ecosystem',
  'Build and ship real products — not just academic exercises',
  'Contribute meaningfully to open-source projects',
]

const ABOUT_STATS = [
  { end: 4, suffix: 'th', label: 'Current Semester' },
  { end: 3, suffix: '+', label: 'Years Coding' },
  { end: 8, suffix: '+', label: 'Projects Built' },
  { end: 12, suffix: '+', label: 'Technologies' },
]

const EDU_TIMELINE = [
  {
    year: '2022',
    title: 'Joined Dr. Ambedkar Institute of Technology',
    desc: 'Began B.E. in Computer Science. First contact with C programming and the logic that underpins everything else.',
    icon: GraduationCap,
    color: '#7c3aed',
  },
  {
    year: '2024',
    title: '4th Semester — DBMS & Web Foundations',
    desc: 'Deep dive into MySQL, database design, and building my first full-stack projects with Node.js & Express.',
    icon: Code2,
    color: '#06b6d4',
  },
  {
    year: '2026',
    title: 'B.E. Graduation (Expected)',
    desc: 'Targeting a backend-focused full stack developer role, with a portfolio of shipped, working products.',
    icon: Sparkles,
    color: '#d946ef',
  },
]

// Syntax-highlighted "developer object" — the signature element for this section
const CODE_LINES = [
  { indent: 0, content: [{ t: 'const ', c: 'kw' }, { t: 'developer', c: 'var' }, { t: ' = {', c: 'punc' }] },
  { indent: 1, content: [{ t: 'name', c: 'key' }, { t: ': ', c: 'punc' }, { t: "'Lingaraj Melavanki'", c: 'str' }, { t: ',', c: 'punc' }] },
  { indent: 1, content: [{ t: 'role', c: 'key' }, { t: ': ', c: 'punc' }, { t: "'Full Stack Developer'", c: 'str' }, { t: ',', c: 'punc' }] },
  { indent: 1, content: [{ t: 'status', c: 'key' }, { t: ': ', c: 'punc' }, { t: "'Available for opportunities'", c: 'str' }, { t: ',', c: 'punc' }] },
  { indent: 1, content: [{ t: '', c: 'punc' }] },
  { indent: 1, content: [{ t: 'education', c: 'key' }, { t: ': {', c: 'punc' }] },
  { indent: 2, content: [{ t: 'degree', c: 'key' }, { t: ': ', c: 'punc' }, { t: "'B.E. Computer Science'", c: 'str' }, { t: ',', c: 'punc' }] },
  { indent: 2, content: [{ t: 'college', c: 'key' }, { t: ': ', c: 'punc' }, { t: "'Dr. Ambedkar Institute of Tech'", c: 'str' }, { t: ',', c: 'punc' }] },
  { indent: 2, content: [{ t: 'semester', c: 'key' }, { t: ': ', c: 'punc' }, { t: '4', c: 'num' }, { t: ',', c: 'punc' }] },
  { indent: 2, content: [{ t: 'location', c: 'key' }, { t: ': ', c: 'punc' }, { t: "'Karnataka, India'", c: 'str' }] },
  { indent: 1, content: [{ t: '},', c: 'punc' }] },
  { indent: 1, content: [{ t: '', c: 'punc' }] },
  { indent: 1, content: [{ t: 'skills', c: 'key' }, { t: ': [', c: 'punc' }, { t: "'C'", c: 'str' }, { t: ', ', c: 'punc' }, { t: "'Python'", c: 'str' }, { t: ', ', c: 'punc' }, { t: "'JavaScript'", c: 'str' }, { t: ', ', c: 'punc' }, { t: "'MySQL'", c: 'str' }, { t: '],', c: 'punc' }] },
  { indent: 1, content: [{ t: '', c: 'punc' }] },
  { indent: 1, content: [{ t: 'currentlyLearning', c: 'key' }, { t: ': [', c: 'punc' }] },
  { indent: 2, content: [{ t: "'Node.js'", c: 'str' }, { t: ', ', c: 'punc' }, { t: "'Express.js'", c: 'str' }, { t: ', ', c: 'punc' }, { t: "'REST APIs'", c: 'str' }] },
  { indent: 1, content: [{ t: '],', c: 'punc' }] },
  { indent: 1, content: [{ t: '', c: 'punc' }] },
  { indent: 1, content: [{ t: 'hireable', c: 'key' }, { t: ': ', c: 'punc' }, { t: 'true', c: 'bool' }] },
  { indent: 0, content: [{ t: '};', c: 'punc' }] },
]

const TOKEN_COLORS = {
  kw: '#d946ef',
  var: '#22d3ee',
  key: '#a78bfa',
  str: '#86efac',
  punc: '#64748b',
  num: '#fb923c',
  bool: '#fb923c',
}

function CodeCard() {
  return (
    <motion.div
      variants={fadeInLeft}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
      className="relative"
    >
      {/* Glow behind card */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-violet-600/10 via-transparent to-cyan-500/10 blur-2xl" />

      <div className="relative glass-card rounded-2xl overflow-hidden noise">
        {/* Window chrome */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-white/5" style={{ background: 'rgba(255,255,255,0.02)' }}>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/70" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/70" />
            <span className="w-3 h-3 rounded-full bg-green-500/70" />
          </div>
          <span className="text-xs font-mono text-slate-500">about.js</span>
          <span className="text-xs font-mono text-slate-600">JS</span>
        </div>

        {/* Code body */}
        <motion.div
          variants={staggerContainer(0.045)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="p-5 sm:p-6 font-mono text-[11px] sm:text-[13px] leading-relaxed overflow-x-auto"
        >
          {CODE_LINES.map((line, i) => (
            <motion.div key={i} variants={staggerItem} className="whitespace-pre flex">
              <span className="text-slate-700 select-none mr-4 inline-block w-4 text-right">{i + 1}</span>
              <span style={{ paddingLeft: `${line.indent * 1.25}rem` }}>
                {line.content.map((tok, j) => (
                  <span key={j} style={{ color: TOKEN_COLORS[tok.c] }}>
                    {tok.t}
                  </span>
                ))}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Floating badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.6, rotate: -8 }}
        whileInView={{ opacity: 1, scale: 1, rotate: -6 }}
        viewport={viewportOnce}
        transition={{ delay: 0.8, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="absolute -bottom-5 -right-3 sm:-right-6 glass-strong rounded-xl px-4 py-2.5 flex items-center gap-2 shadow-card"
      >
        <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
        <span className="text-xs font-mono text-slate-300">console.log('Hello!')</span>
      </motion.div>
    </motion.div>
  )
}

function InfoChip({ icon: Icon, label, value, color }) {
  return (
    <div className="flex items-start gap-3 p-3.5 rounded-xl glass">
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
        style={{ background: `${color}15`, border: `1px solid ${color}30` }}
      >
        <Icon size={16} style={{ color }} />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] text-slate-500 uppercase tracking-wide font-mono">{label}</p>
        <p className="text-sm text-slate-200 font-medium truncate">{value}</p>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32 section-bg-glow">
      <div className="section-container relative">
        <SectionHeader
          badge="Get to know me"
          title="About Me"
          subtitle="The story so far — where I'm from, what I'm building, and where I'm headed."
        />

        {/* Main grid */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          <CodeCard />

          <motion.div
            variants={fadeInRight}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="flex flex-col gap-8"
          >
            <div>
              <h3 className="text-xl sm:text-2xl font-bold text-slate-100 mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                Hi, I&apos;m Lingaraj 👋
              </h3>
              <p className="text-slate-400 leading-relaxed mb-4">
                I&apos;m a B.E. Computer Science student at{' '}
                <span className="text-slate-200 font-medium">Dr. Ambedkar Institute of Technology</span>, Karnataka —
                currently in my 4th semester. I spend most of my time building full-stack web applications,
                breaking them, and figuring out why.
              </p>
              <p className="text-slate-400 leading-relaxed">
                My foundation is in <span className="text-violet-300 font-medium">C, Python, and core web technologies</span>,
                and I&apos;m now deep in the process of becoming a backend-capable full stack developer —
                actively learning <span className="text-cyan-300 font-medium">Node.js, Express.js, and REST API design</span>{' '}
                through real, shipped projects rather than tutorials alone.
              </p>
            </div>

            {/* Info chips */}
            <div className="grid grid-cols-2 gap-3">
              <InfoChip icon={GraduationCap} label="Degree" value={personalInfo.degree} color="#7c3aed" />
              <InfoChip icon={Briefcase} label="College" value={personalInfo.collegeShort} color="#06b6d4" />
              <InfoChip icon={MapPin} label="Location" value={personalInfo.location} color="#d946ef" />
              <InfoChip icon={Sparkles} label="Status" value="Open to opportunities" color="#22c55e" />
            </div>

            {/* Career goals */}
            <div>
              <h4 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-3 font-mono">Career Goals</h4>
              <ul className="space-y-2.5">
                {GOALS.map((goal, i) => (
                  <motion.li
                    key={goal}
                    initial={{ opacity: 0, x: -15 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={viewportOnce}
                    transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-start gap-2.5 text-sm text-slate-400"
                  >
                    <CheckCircle2 size={16} className="text-violet-400 shrink-0 mt-0.5" />
                    {goal}
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Animated counters strip */}
        <motion.div
          variants={staggerContainer(0.1)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-20"
        >
          {ABOUT_STATS.map((stat) => (
            <motion.div
              key={stat.label}
              variants={staggerItem}
              className="glass-card rounded-2xl p-6 text-center"
            >
              <div
                className="text-3xl sm:text-4xl font-bold mb-1"
                style={{
                  background: 'linear-gradient(135deg, #a78bfa, #22d3ee)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  fontFamily: "'Space Grotesk', sans-serif",
                }}
              >
                <Counter end={stat.end} suffix={stat.suffix} />
              </div>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Education timeline */}
        <div>
          <h3 className="text-center text-sm font-mono uppercase tracking-widest text-slate-500 mb-10">
            // Academic Journey
          </h3>
          <div className="grid sm:grid-cols-3 gap-6 relative">
            {/* Connector line (desktop) */}
            <div className="hidden sm:block absolute top-7 left-[16.6%] right-[16.6%] h-px bg-gradient-to-r from-violet-600/40 via-cyan-500/40 to-fuchsia-500/40" />

            {EDU_TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={viewportOnce}
                transition={{ delay: i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-center text-center"
              >
                <div
                  className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                  style={{
                    background: `${item.color}15`,
                    border: `1px solid ${item.color}40`,
                    boxShadow: `0 0 24px ${item.color}25`,
                  }}
                >
                  <item.icon size={22} style={{ color: item.color }} />
                </div>
                <span
                  className="text-xs font-mono font-bold mb-2 px-2.5 py-1 rounded-full"
                  style={{ background: `${item.color}15`, color: item.color }}
                >
                  {item.year}
                </span>
                <h4 className="text-sm font-semibold text-slate-200 mb-2">{item.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed max-w-xs">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
