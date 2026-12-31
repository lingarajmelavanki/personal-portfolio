import { ArrowUp } from 'lucide-react'
import { navLinks, personalInfo } from '../data/portfolio'

export default function Footer() {
  return (
    <footer className="rule-t py-6">
      <div className="container-editorial flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[14px] text-muted">
        <p>
          © {new Date().getFullYear()} {personalInfo.name} · {personalInfo.locationShort}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() =>
                document.getElementById(link.href.replace('#', ''))?.scrollIntoView({ behavior: 'smooth' })
              }
              className="link-rule text-[14px] hover:text-ink"
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1 text-ink hover:text-accent active:scale-95 transition-all font-medium"
          >
            Top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
