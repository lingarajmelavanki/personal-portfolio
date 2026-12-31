import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Code2, Network, Webhook } from 'lucide-react'
import { personalInfo, stackGroups } from '../data/portfolio'

const DEVICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons'

const TOOL_ICONS = {
  TypeScript: { src: `${DEVICON}/typescript/typescript-original.svg` },
  'JavaScript (ES6+)': { src: `${DEVICON}/javascript/javascript-original.svg` },
  Python: { src: `${DEVICON}/python/python-original.svg` },
  SQL: { src: `${DEVICON}/azuresqldatabase/azuresqldatabase-original.svg` },
  C: { src: `${DEVICON}/c/c-original.svg` },

  React: { src: `${DEVICON}/react/react-original.svg` },
  'Next.js': { src: `${DEVICON}/nextjs/nextjs-original.svg`, invertOnDark: true },
  'Node.js': { src: `${DEVICON}/nodejs/nodejs-original.svg` },
  'Express.js': { src: `${DEVICON}/express/express-original.svg`, invertOnDark: true },
  FastAPI: { src: `${DEVICON}/fastapi/fastapi-original.svg` },
  'REST APIs': { Icon: Webhook },
  'Tailwind CSS': { src: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
  'Bootstrap 5': { src: `${DEVICON}/bootstrap/bootstrap-original.svg` },

  'Google Gemini API': { src: 'https://cdn.simpleicons.org/googlegemini' },
  'Anthropic Claude API': { src: 'https://cdn.simpleicons.org/anthropic', invertOnDark: true },
  'RAG Pipelines': { Icon: Network },
  OpenCV: { src: `${DEVICON}/opencv/opencv-original.svg` },
  Streamlit: { src: `${DEVICON}/streamlit/streamlit-original.svg` },
  Pandas: { src: `${DEVICON}/pandas/pandas-original.svg`, invertOnDark: true },
  NumPy: { src: `${DEVICON}/numpy/numpy-original.svg` },
  'Power BI': { src: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg' },

  MySQL: { src: `${DEVICON}/mysql/mysql-original.svg` },
  SQLite: { src: `${DEVICON}/sqlite/sqlite-original.svg` },
  PostgreSQL: { src: `${DEVICON}/postgresql/postgresql-original.svg` },
  Docker: { src: `${DEVICON}/docker/docker-original.svg` },
  'Git & GitHub': { src: `${DEVICON}/git/git-original.svg` },
  Postman: { src: `${DEVICON}/postman/postman-original.svg` },
  Linux: { src: `${DEVICON}/linux/linux-original.svg` },
  'VS Code': { src: `${DEVICON}/vscode/vscode-original.svg` },
}

function ToolBadge({ name, isDay }) {
  const [broken, setBroken] = useState(false)
  const meta = TOOL_ICONS[name]
  const FallbackIcon = meta?.Icon || Code2

  return (
    <li className="group flex items-center gap-2 py-1 transition-colors">
      <span
        className="w-[32px] h-[32px] shrink-0 flex items-center justify-center border border-line bg-surface transition-all duration-200 group-hover:border-accent"
        style={{ borderRadius: '8px' }}
      >
        {meta?.src && !broken ? (
          <img
            src={meta.src}
            alt=""
            width={18}
            height={18}
            loading="lazy"
            onError={() => setBroken(true)}
            className="w-[18px] h-[18px] object-contain transition-transform duration-200 group-hover:scale-110"
            style={{
              filter: !isDay && meta.invertOnDark ? 'invert(0.92)' : 'none',
            }}
          />
        ) : (
          <FallbackIcon size={16} className="text-muted group-hover:text-accent transition-colors" />
        )}
      </span>
      <span className="text-[16px] text-ink leading-[1.4] group-hover:text-accent transition-colors">
        {name}
      </span>
    </li>
  )
}

function formatDate(iso) {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default function Stack({ github, isDay = false }) {
  return (
    <section id="stack" className="py-12 md:py-16 rule-t">
      <div className="container-editorial">
        <div className="mb-6">
          <p className="text-[13px] uppercase tracking-[0.14em] text-muted mb-2">
            03 / Stack & Open Source
          </p>
          <h2 className="font-serif text-[48px] sm:text-[64px] leading-[0.98] text-ink">
            Tools used in <em className="italic">shipped work</em>.
          </h2>
        </div>

        {/* Clean 4-column tool matrix with real brand icons */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stackGroups.map((col, idx) => (
            <motion.div
              key={col.group}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="rule-t pt-3"
            >
              <h3 className="text-[13px] uppercase tracking-[0.14em] text-accent font-semibold mb-3">
                {col.group}
              </h3>
              <ul className="space-y-1">
                {col.items.map((item) => (
                  <ToolBadge key={item} name={item} isDay={isDay} />
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Live GitHub Snapshot */}
        <div className="rule-t pt-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="font-serif text-[32px] sm:text-[40px] leading-none text-ink">
              GitHub Activity
            </h3>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="link-rule text-[14px] font-medium text-muted"
            >
              @{personalInfo.githubUsername} <ArrowUpRight size={14} />
            </a>
          </div>

          {github.isLive && github.languageBreakdown.length > 0 && (
            <div className="mb-6">
              <div className="flex w-full h-[8px] overflow-hidden mb-2 bg-surface">
                {github.languageBreakdown.map((lang, i) => (
                  <div
                    key={lang.name}
                    title={`${lang.name}: ${lang.pct}%`}
                    style={{
                      width: `${lang.pct}%`,
                      backgroundColor:
                        i === 0
                          ? 'var(--accent)'
                          : i === 1
                          ? 'var(--ink)'
                          : 'var(--ink-muted)',
                      opacity: i <= 1 ? 1 : Math.max(0.28, 0.78 - i * 0.16),
                    }}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-3 text-[13px] text-muted tabular-nums">
                {github.languageBreakdown.map((lang) => (
                  <span key={lang.name}>
                    <span className="text-ink font-medium">{lang.name}</span> {lang.pct}%
                  </span>
                ))}
              </div>
            </div>
          )}

          {github.repos.length > 0 ? (
            <div className="rule-t">
              {github.repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rule-b py-2 flex flex-wrap items-center justify-between gap-2 transition-colors hover:bg-surface px-1"
                >
                  <span className="text-[16px] font-medium text-ink group-hover:text-accent transition-colors">
                    {repo.name}
                  </span>
                  <div className="flex items-center gap-3 text-[13px] text-muted tabular-nums">
                    {repo.language && <span>{repo.language}</span>}
                    <span>Updated {formatDate(repo.pushed_at)}</span>
                    <ArrowUpRight size={14} className="group-hover:text-accent transition-colors" />
                  </div>
                </a>
              ))}
            </div>
          ) : (
            <p className="text-[15px] text-muted">
              Live repository feed is temporarily rate-limited. Visit{' '}
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="link-rule text-ink font-medium"
              >
                github.com/{personalInfo.githubUsername}
              </a>{' '}
              directly to browse recent commits.
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
