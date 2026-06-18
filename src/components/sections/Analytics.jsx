import { motion } from 'framer-motion'
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  PieChart, Pie, Cell,
} from 'recharts'
import { GitCommit, GitFork, Star, Users, Flame, GitPullRequest } from 'lucide-react'
import SectionHeader from '../ui/SectionHeader'
import Counter from '../ui/Counter'
import { githubStats, languageData, activityData } from '../../data/portfolio'
import { staggerContainer, staggerItem, fadeInUp, viewportOnce } from '../../utils/animations'

const STAT_CARDS = [
  { key: 'totalRepos', label: 'Public Repos', icon: GitFork, color: '#7c3aed' },
  { key: 'totalCommits', label: 'Total Commits', icon: GitCommit, color: '#06b6d4' },
  { key: 'totalStars', label: 'Stars Earned', icon: Star, color: '#f59e0b' },
  { key: 'followers', label: 'Followers', icon: Users, color: '#22c55e' },
  { key: 'contributions', label: 'Contributions (yr)', icon: Flame, color: '#d946ef' },
]

// ─── Seeded contribution heatmap data ────────────────────────
function seededRandom(seed) {
  let s = seed
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function buildContributions() {
  const rand = seededRandom(42)
  const weeks = []
  for (let w = 0; w < 52; w++) {
    const days = []
    for (let d = 0; d < 7; d++) {
      const recentBoost = w > 40 ? 0.25 : 0
      const r = rand() + recentBoost
      let level = 0
      if (r > 0.85) level = 4
      else if (r > 0.7) level = 3
      else if (r > 0.5) level = 2
      else if (r > 0.3) level = 1
      days.push(level)
    }
    weeks.push(days)
  }
  return weeks
}

const CONTRIBUTIONS = buildContributions()
const LEVEL_COLORS = ['rgba(255,255,255,0.04)', '#3b1f6e', '#5b2fae', '#7c3aed', '#a78bfa']
const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return (
    <div className="glass-strong rounded-xl px-3.5 py-2.5 text-xs">
      <p className="text-slate-300 font-semibold mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.name}: <span className="font-bold">{p.value}</span>
        </p>
      ))}
    </div>
  )
}

function StatCard({ stat, value }) {
  return (
    <motion.div variants={staggerItem} className="glass-card rounded-2xl p-5 flex items-center gap-4">
      <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${stat.color}15`, border: `1px solid ${stat.color}30` }}>
        <stat.icon size={18} style={{ color: stat.color }} />
      </div>
      <div>
        <div className="text-xl sm:text-2xl font-bold text-slate-100" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          <Counter end={value} suffix="+" />
        </div>
        <p className="text-xs text-slate-500">{stat.label}</p>
      </div>
    </motion.div>
  )
}

export default function Analytics() {
  return (
    <section id="analytics" className="relative py-24 sm:py-32 section-bg-glow">
      <div className="section-container relative">
        <SectionHeader
          badge="GitHub Analytics"
          title="Code Activity Dashboard"
          subtitle={`A live-style overview of @${githubStats.username}'s open-source footprint and coding cadence.`}
        />

        {/* Stat cards */}
        <motion.div
          variants={staggerContainer(0.08)}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4 mb-8"
        >
          {STAT_CARDS.map((stat) => (
            <StatCard key={stat.key} stat={stat} value={githubStats[stat.key]} />
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 mb-6">
          {/* Contribution heatmap */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="lg:col-span-2 glass-card rounded-2xl p-5 sm:p-6"
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-sm font-semibold text-slate-300 font-mono">Contribution Activity</h3>
              <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
                <span>Less</span>
                {LEVEL_COLORS.map((c, i) => (
                  <span key={i} className="w-2.5 h-2.5 rounded-sm" style={{ background: c }} />
                ))}
                <span>More</span>
              </div>
            </div>

            <div className="overflow-x-auto no-scrollbar pb-1">
              <div className="flex gap-[3px] min-w-[620px]">
                {CONTRIBUTIONS.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {week.map((level, di) => (
                      <motion.div
                        key={di}
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={viewportOnce}
                        transition={{ duration: 0.3, delay: (wi * 7 + di) * 0.0015 }}
                        className="w-[10px] h-[10px] rounded-[2px]"
                        style={{ background: LEVEL_COLORS[level] }}
                        title={`Activity level ${level}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
              <div className="flex justify-between min-w-[620px] mt-2 px-0.5">
                {MONTH_LABELS.map((m) => (
                  <span key={m} className="text-[9px] text-slate-600 font-mono">{m}</span>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-500 mt-4">
              <Counter end={githubStats.contributions} /> contributions in the last year — steadily building.
            </p>
          </motion.div>

          {/* Language usage */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            className="glass-card rounded-2xl p-5 sm:p-6"
          >
            <h3 className="text-sm font-semibold text-slate-300 font-mono mb-4">Language Usage</h3>
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={languageData}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={48}
                    outerRadius={70}
                    paddingAngle={3}
                    strokeWidth={0}
                  >
                    {languageData.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    content={({ active, payload }) =>
                      active && payload?.length ? (
                        <div className="glass-strong rounded-lg px-3 py-2 text-xs">
                          <span style={{ color: payload[0].payload.color }} className="font-semibold">
                            {payload[0].name}
                          </span>
                          <span className="text-slate-400"> · {payload[0].value}%</span>
                        </div>
                      ) : null
                    }
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {languageData.map((lang) => (
                <div key={lang.name} className="flex items-center gap-2 text-xs">
                  <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: lang.color }} />
                  <span className="text-slate-400 truncate">{lang.name}</span>
                  <span className="text-slate-600 font-mono ml-auto">{lang.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Coding activity */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          className="glass-card rounded-2xl p-5 sm:p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-300 font-mono">Monthly Coding Activity</h3>
            <div className="flex items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5"><GitCommit size={12} className="text-violet-400" /> Commits</span>
              <span className="flex items-center gap-1.5"><GitPullRequest size={12} className="text-cyan-400" /> Pull Requests</span>
            </div>
          </div>
          <div className="h-64 sm:h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="commitsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="prsGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity={0.4} />
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="month" stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="commits" name="Commits" stroke="#a78bfa" fill="url(#commitsGradient)" strokeWidth={2} />
                <Area type="monotone" dataKey="prs" name="Pull Requests" stroke="#22d3ee" fill="url(#prsGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
