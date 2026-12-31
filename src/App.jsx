import { useScrollTheme } from './hooks/useScrollTheme'
import { useGitHubData } from './hooks/useGitHubData'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Projects from './components/Projects'
import About from './components/About'
import Stack from './components/Stack'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'

export default function App() {
  const { isDay, progress, toggleTheme } = useScrollTheme()
  const github = useGitHubData()

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Navbar
        isDay={isDay}
        scrollProgress={progress}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" className="flex-1">
        <Hero github={github} />
        <Projects repoMap={github.repoMap} />
        <About />
        <Stack github={github} isDay={isDay} />
        <Contact />
      </main>

      <Footer />

      <CommandPalette onToggleTheme={toggleTheme} />
    </div>
  )
}
