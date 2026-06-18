import { useState, useEffect } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Toaster } from 'react-hot-toast'

// Effects
import LoadingScreen from './components/effects/LoadingScreen'
import CustomCursor from './components/effects/CustomCursor'

// Layout
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

// UI helpers
import BackToTop from './components/ui/BackToTop'

// Feature overlays
import CommandPalette from './components/features/CommandPalette'

// Sections (in scroll order)
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import TechStack from './components/sections/TechStack'
import Projects from './components/sections/Projects'
import Experience from './components/sections/Experience'
import Analytics from './components/sections/Analytics'
import Certifications from './components/sections/Certifications'
import Achievements from './components/sections/Achievements'
import Contact from './components/sections/Contact'

// Detect touch-only devices so we never render the custom cursor there
const IS_TOUCH = window.matchMedia('(pointer: coarse)').matches

export default function App() {
  const [loading, setLoading] = useState(true)

  // Enable cursor:none on non-touch devices once JS is running
  useEffect(() => {
    if (!IS_TOUCH) {
      document.documentElement.classList.add('js-cursor')
    }
  }, [])

  return (
    <>
      {/* Loading gate */}
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Main site — hidden behind loading screen */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Skip-to-content accessibility link */}
        <a href="#hero" className="skip-link">
          Skip to main content
        </a>

        {/* Custom cursor (desktop only) */}
        {!IS_TOUCH && <CustomCursor />}

        {/* Sticky navigation */}
        <Navbar />

        {/* Main content */}
        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <TechStack />
          <Projects />
          <Experience />
          <Analytics />
          <Certifications />
          <Achievements />
          <Contact />
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating utilities */}
        <BackToTop />

        {/* Command palette overlay (Ctrl/Cmd+K) */}
        <CommandPalette />

        {/* Toast notifications */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: 'rgba(10, 10, 26, 0.95)',
              color: '#e2e8f0',
              border: '1px solid rgba(124, 58, 237, 0.25)',
              backdropFilter: 'blur(20px)',
              borderRadius: '12px',
              fontSize: '13px',
              fontFamily: "'Space Grotesk', sans-serif",
              boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
            },
            success: {
              iconTheme: { primary: '#a78bfa', secondary: 'transparent' },
            },
            error: {
              iconTheme: { primary: '#f87171', secondary: 'transparent' },
            },
          }}
        />
      </motion.div>
    </>
  )
}
