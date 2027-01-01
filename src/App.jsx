import { useState } from 'react'
import { useScrollTheme } from './hooks/useScrollTheme'
import { useGitHubData } from './hooks/useGitHubData'
import ErrorBoundary from './components/ui/ErrorBoundary'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Engineering from './components/Engineering'
import About from './components/About'
import Stack from './components/Stack'
import Resume from './components/Resume'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'
import DevTerminal from './components/DevTerminal'

export default function App() {
  const { isDay, progress, toggleTheme } = useScrollTheme()
  const github = useGitHubData()
  const [terminalOpen, setTerminalOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        isDay={isDay}
        scrollProgress={progress}
        onToggleTheme={toggleTheme}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <main id="main-content" className="flex-1">
        <ErrorBoundary label="The hero section could not be displayed.">
          <Hero github={github} onOpenTerminal={() => setTerminalOpen(true)} />
        </ErrorBoundary>

        <ErrorBoundary label="Projects could not be loaded.">
          <Projects repoMap={github.repoMap} />
        </ErrorBoundary>

        <Engineering />
        <About />

        <ErrorBoundary label="GitHub activity could not be loaded.">
          <Stack github={github} isDay={isDay} />
        </ErrorBoundary>

        <Resume />

        <ErrorBoundary label="The contact form could not be loaded.">
          <Contact />
        </ErrorBoundary>
      </main>

      <Footer />

      <CommandPalette
        onToggleTheme={toggleTheme}
        onOpenTerminal={() => setTerminalOpen(true)}
      />

      <DevTerminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </div>
  )
}
