import React, { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react'
import { PROFILE } from './data/portfolio'
import Hero from './components/Hero'
import Projects from './components/Projects'
import Services from './components/Services'
import About from './components/About'
import Roadmap from './components/Roadmap'
import Contact from './components/Contact'

const SceneCanvas = lazy(() => import('./SceneCanvas'))

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Focus' },
  { id: 'about', label: 'About' },
  { id: 'journey', label: 'AI/ML Roadmap' },
  { id: 'contact', label: 'Contact' }
]

const AMBIENT_COLORS = {
  home: 'rgba(99, 102, 241, 0.20)',
  projects: 'rgba(236, 72, 153, 0.18)',
  services: 'rgba(139, 92, 246, 0.18)',
  about: 'rgba(16, 185, 129, 0.16)',
  journey: 'rgba(245, 158, 11, 0.16)',
  contact: 'rgba(239, 68, 68, 0.16)'
}

function getInitial3DPreference() {
  if (typeof window === 'undefined') return false
  const saved = localStorage.getItem('yp_3d_mode')
  if (saved !== null) return saved === 'on'
  const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  const isSmallScreen = window.innerWidth < 768
  const lowCores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4
  return !reducedMotion && !isSmallScreen && !lowCores
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [enable3D, setEnable3D] = useState(getInitial3DPreference)
  const [menuOpen, setMenuOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)

  const mouseRef = useRef({ x: 0, y: 0 })
  const progressBarRef = useRef(null)

  const goTo = useCallback((id) => {
    setMenuOpen(false)
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    if (window.location.hash !== `#${id}`) {
      window.history.replaceState(null, '', `#${id}`)
    }
  }, [])

  const toggle3D = () => {
    setEnable3D((prev) => {
      const next = !prev
      localStorage.setItem('yp_3d_mode', next ? 'on' : 'off')
      return next
    })
  }

  // Track mouse in ref only (zero React re-renders) when 3D is active
  useEffect(() => {
    if (!enable3D) return
    const handleMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [enable3D])

  // Smooth scroll progress bar via DOM ref (zero React re-renders on scroll)
  useEffect(() => {
    let rafId = 0
    const updateScroll = () => {
      rafId = 0
      const scrollTop = window.scrollY || document.documentElement.scrollTop
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0
      if (progressBarRef.current) {
        progressBarRef.current.style.width = `${pct}%`
      }
      setShowTop(scrollTop > 420)
    }

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(updateScroll)
    }

    updateScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  // Active section detection via IntersectionObserver
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.1, 0.35, 0.6] }
    )

    SECTIONS.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  // Scroll to initial URL hash if present
  useEffect(() => {
    const hash = window.location.hash.replace('#', '')
    if (hash && SECTIONS.some((s) => s.id === hash)) {
      setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'auto' })
      }, 40)
    }
  }, [])

  return (
    <div className="app-shell">
      <div
        className="ambient-bg"
        style={{ '--ambient-accent': AMBIENT_COLORS[activeSection] || AMBIENT_COLORS.home }}
        aria-hidden="true"
      />

      {enable3D && (
        <div className="canvas-container" aria-hidden="true">
          <Suspense fallback={null}>
            <SceneCanvas activeSection={activeSection} mouseRef={mouseRef} />
          </Suspense>
        </div>
      )}

      <div className="progress-track" aria-hidden="true">
        <div className="progress-fill" ref={progressBarRef} />
      </div>

      <header className="nav">
        <a
          href="#home"
          className="nav-logo"
          onClick={(e) => {
            e.preventDefault()
            goTo('home')
          }}
        >
          ◇ {PROFILE.shortName}
        </a>

        <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Primary">
          {SECTIONS.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={`nav-link ${activeSection === s.id ? 'active' : ''}`}
              onClick={() => goTo(s.id)}
            >
              <span className="nav-link-num">0{idx + 1}</span>
              {s.label}
            </button>
          ))}
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className={`fx-toggle ${enable3D ? 'is-3d' : ''}`}
            onClick={toggle3D}
            title={enable3D ? 'Switch to Lite Mode (lowest CPU/battery)' : 'Enable 3D Background'}
            aria-pressed={enable3D}
          >
            {enable3D ? '3D: ON' : 'Lite Mode'}
          </button>
          <button
            type="button"
            className="nav-cta"
            onClick={() => goTo('contact')}
          >
            Say Hello <span aria-hidden="true">→</span>
          </button>
          <button
            type="button"
            className="nav-menu-btn"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </header>

      <aside className="section-indicator" aria-label="Section quick jump">
        {SECTIONS.map((s) => (
          <button
            key={s.id}
            type="button"
            title={s.label}
            aria-label={`Jump to ${s.label}`}
            className={`dot ${activeSection === s.id ? 'active' : ''}`}
            onClick={() => goTo(s.id)}
          />
        ))}
      </aside>

      <main className="main-content">
        <section id="home" className="section section--hero">
          <Hero onNavigate={goTo} />
        </section>

        <section id="projects" className="section">
          <Projects onNavigate={goTo} />
        </section>

        <section id="services" className="section">
          <Services />
        </section>

        <section id="about" className="section">
          <About />
        </section>

        <section id="journey" className="section">
          <Roadmap />
        </section>

        <section id="contact" className="section">
          <Contact />
        </section>
      </main>

      <footer className="footer">
        <span>© {new Date().getFullYear()} {PROFILE.name} · Built fast with React &amp; Vite</span>
        <div className="footer-links">
          <a href={`https://github.com/${PROFILE.githubUsername}`} target="_blank" rel="noreferrer">
            GitHub
          </a>
          <button type="button" className="footer-link-btn" onClick={() => goTo('journey')}>
            AI/ML Roadmap
          </button>
          <button type="button" className="footer-link-btn" onClick={() => goTo('contact')}>
            Contact
          </button>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          className="back-to-top"
          onClick={() => goTo('home')}
          aria-label="Back to top"
          title="Back to top"
        >
          ↑
        </button>
      )}
    </div>
  )
}
