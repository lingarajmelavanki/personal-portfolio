import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Terminal as TerminalIcon, X } from 'lucide-react'
import { personalInfo, projects, stackGroups } from '../data/portfolio'

const COMMAND_NAMES = ['help', 'about', 'projects', 'skills', 'contact', 'github', 'resume', 'clear', 'exit']

function executeCommand(raw) {
  const cmd = raw.trim().toLowerCase()
  if (!cmd) return { type: 'noop', lines: [] }

  switch (cmd) {
    case 'help':
      return {
        type: 'text',
        lines: [
          'Available commands:',
          '  about      — Education, CGPA, and current focus',
          '  projects   — List verified GitHub projects',
          '  skills     — Technical foundation & stack',
          '  contact    — Email, GitHub, and LinkedIn',
          '  github     — Open github.com/lingarajmelavanki',
          '  resume     — Jump to Resume section',
          '  clear      — Clear terminal output',
          '  exit       — Close terminal',
        ],
      }

    case 'about':
      return {
        type: 'text',
        lines: [
          `${personalInfo.name} — ${personalInfo.role}`,
          `College  : ${personalInfo.college}, Bengaluru`,
          `Batch    : ${personalInfo.batch} (${personalInfo.semester} Semester)`,
          `CGPA     : ${personalInfo.cgpa}`,
          `Objective: ${personalInfo.objective}`,
          `Focus    : ${personalInfo.focusAreas.join(', ')}`,
        ],
      }

    case 'projects':
      return {
        type: 'projects',
        lines: projects.map((p) => ({
          label: `${p.index}. ${p.title} (${p.category})`,
          url: p.github,
        })),
      }

    case 'skills':
      return {
        type: 'text',
        lines: stackGroups.map((g) => `${g.group.padEnd(18)} : ${g.items.join(', ')}`),
      }

    case 'contact':
      return {
        type: 'links',
        lines: [
          { label: `Email    : ${personalInfo.email}`, url: `mailto:${personalInfo.email}` },
          { label: `GitHub   : ${personalInfo.github}`, url: personalInfo.github },
          { label: `LinkedIn : ${personalInfo.linkedin}`, url: personalInfo.linkedin },
        ],
      }

    case 'github':
      return {
        type: 'action',
        action: 'github',
        lines: [`Opening ${personalInfo.github} …`],
      }

    case 'resume':
      return {
        type: 'action',
        action: 'resume',
        lines: [
          personalInfo.resumeUrl
            ? `Opening resume at ${personalInfo.resumeUrl} …`
            : 'Scrolling to #resume (PDF upload pending).',
        ],
      }

    case 'clear':
      return { type: 'clear', lines: [] }

    case 'exit':
      return { type: 'exit', lines: [] }

    default:
      return {
        type: 'error',
        lines: [`Command not found: "${raw}". Type "help" for available commands.`],
      }
  }
}

const WELCOME = {
  id: 'welcome',
  input: null,
  result: {
    type: 'text',
    lines: [
      `${personalInfo.name} — Interactive Portfolio Shell`,
      'Type "help" to see available commands (Tab completes, ↑/↓ history, Esc closes).',
    ],
  },
}

export default function DevTerminal({ open, onClose }) {
  const [input, setInput] = useState('')
  const [entries, setEntries] = useState([WELCOME])
  const [history, setHistory] = useState([])
  const [historyIdx, setHistoryIdx] = useState(-1)
  const inputRef = useRef(null)
  const bottomRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    setTimeout(() => inputRef.current?.focus(), 40)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [entries])

  const runCommand = useCallback(
    (raw) => {
      const result = executeCommand(raw)
      if (result.type === 'clear') {
        setEntries([WELCOME])
        return
      }
      if (result.type === 'exit') {
        onClose()
        return
      }
      if (raw.trim()) {
        setHistory((prev) => [raw.trim(), ...prev.slice(0, 29)])
      }
      setHistoryIdx(-1)

      if (result.type !== 'noop') {
        setEntries((prev) => [
          ...prev,
          { id: `${Date.now()}-${prev.length}`, input: raw, result },
        ])
      }

      if (result.action === 'github') {
        window.open(personalInfo.github, '_blank', 'noopener,noreferrer')
      } else if (result.action === 'resume') {
        if (personalInfo.resumeUrl) {
          window.open(personalInfo.resumeUrl, '_blank', 'noopener,noreferrer')
        } else {
          onClose()
          document.getElementById('resume')?.scrollIntoView({ behavior: 'smooth' })
        }
      }
    },
    [onClose]
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    runCommand(input)
    setInput('')
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (!history.length) return
      const next = Math.min(historyIdx + 1, history.length - 1)
      setHistoryIdx(next)
      setInput(history[next])
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIdx <= 0) {
        setHistoryIdx(-1)
        setInput('')
        return
      }
      const next = historyIdx - 1
      setHistoryIdx(next)
      setInput(history[next])
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const q = input.trim().toLowerCase()
      if (!q) return
      const match = COMMAND_NAMES.find((c) => c.startsWith(q))
      if (match) setInput(match)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[260] flex items-end sm:items-center justify-center p-0 sm:p-4"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.65)', backdropFilter: 'blur(4px)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => {
              e.stopPropagation()
              inputRef.current?.focus()
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Interactive developer terminal"
            className="w-full sm:max-w-[720px] h-[72vh] sm:h-[480px] flex flex-col border border-line-strong overflow-hidden"
            style={{ backgroundColor: '#0d0d0c', color: '#f2efe9' }}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/15 shrink-0">
              <div className="flex items-center gap-2 text-[13px] font-medium text-[#f2efe9]">
                <TerminalIcon size={15} className="text-accent" />
                <span>lingaraj@portfolio:~</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close terminal"
                className="w-[32px] h-[32px] rounded-full border border-white/20 flex items-center justify-center text-[#f2efe9] hover:border-accent hover:text-accent active:scale-90 transition-all"
              >
                <X size={16} />
              </button>
            </div>

            {/* Quick command buttons (mobile friendly) */}
            <div className="flex flex-wrap gap-1 px-3 py-2 border-b border-white/10 shrink-0">
              {['help', 'about', 'projects', 'skills', 'contact'].map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  onClick={() => runCommand(cmd)}
                  className="px-2 py-[2px] border border-white/20 text-[12px] font-medium text-[#d4cfc6] hover:border-accent hover:text-accent active:scale-95 transition-all"
                >
                  {cmd}
                </button>
              ))}
            </div>

            {/* Output area */}
            <div
              className="flex-1 overflow-y-auto px-3 py-3 space-y-2 text-[13px] sm:text-[14px] leading-[1.6] font-mono"
              style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' }}
            >
              {entries.map((entry) => (
                <div key={entry.id} className="space-y-[2px]">
                  {entry.input !== null && (
                    <p className="text-[#f2efe9]">
                      <span className="text-accent mr-1">$</span>
                      {entry.input}
                    </p>
                  )}
                  {entry.result.type === 'projects' || entry.result.type === 'links' ? (
                    entry.result.lines.map((item) => (
                      <a
                        key={item.label}
                        href={item.url}
                        target={item.url.startsWith('http') ? '_blank' : undefined}
                        rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="block text-[#d4cfc6] hover:text-accent underline-offset-2 hover:underline"
                      >
                        {item.label}
                      </a>
                    ))
                  ) : (
                    entry.result.lines.map((line, i) => (
                      <p
                        key={i}
                        className={
                          entry.result.type === 'error'
                            ? 'text-accent whitespace-pre-wrap'
                            : 'text-[#b8b2a6] whitespace-pre-wrap'
                        }
                      >
                        {line}
                      </p>
                    ))
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {/* Input prompt */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 px-3 py-2 border-t border-white/15 shrink-0"
              style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' }}
            >
              <span className="text-accent font-semibold" aria-hidden="true">
                $
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                autoComplete="off"
                spellCheck={false}
                placeholder="Type a command (try help)…"
                aria-label="Terminal command input"
                className="flex-1 bg-transparent outline-none text-[14px] text-[#f2efe9] placeholder:text-[#7c776d]"
              />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
