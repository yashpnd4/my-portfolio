import React, { useState, useEffect, useRef, useCallback } from 'react'
import { Canvas } from '@react-three/fiber'
import Scene from './Scene'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

const SECTIONS = ['home', 'services', 'projects', 'about', 'testimonials', 'contact']
const LABELS = { home: 'Home', services: 'Services', projects: 'Projects', about: 'About', testimonials: 'Journey', contact: 'Contact' }

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)
  const sectionIndex = useRef(0)
  const animating = useRef(false)
  const wheelLock = useRef(false)
  const touchStartY = useRef(null)

  const goTo = useCallback((s) => {
    const i = SECTIONS.indexOf(s)
    if (i === -1) return
    sectionIndex.current = i
    setActiveSection(s)
  }, [])

  const step = useCallback((dir) => {
    const next = Math.min(Math.max(sectionIndex.current + dir, 0), SECTIONS.length - 1)
    if (next === sectionIndex.current) return
    sectionIndex.current = next
    setActiveSection(SECTIONS[next])
  }, [])

  // Loading screen: ramp to 100% then reveal
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => (p >= 100 ? 100 : Math.min(100, p + Math.random() * 18)))
    }, 130)
    const timer = setTimeout(() => setLoading(false), 1500)
    return () => { clearInterval(interval); clearTimeout(timer) }
  }, [])

  // Section snapping: wheel, keys, touch
  useEffect(() => {
    if (loading) return

    const onWheel = (e) => {
      if (e.target.closest && e.target.closest('.faq__a, textarea, .section:not(.active)')) return
      if (wheelLock.current || Math.abs(e.deltaY) < 12) return
      wheelLock.current = true
      animating.current = true
      step(e.deltaY > 0 ? 1 : -1)
      setTimeout(() => { animating.current = false }, 700)
      setTimeout(() => { wheelLock.current = false }, 900)
    }

    const onKey = (e) => {
      if (e.target.matches && e.target.matches('input, textarea')) return
      if (e.key === 'ArrowDown' || e.key === 'PageDown') step(1)
      if (e.key === 'ArrowUp' || e.key === 'PageUp') step(-1)
      if (e.key === 'Home') goTo('home')
      if (e.key === 'End') goTo('contact')
    }

    const onTouchStart = (e) => { touchStartY.current = e.touches[0].clientY }
    const onTouchEnd = (e) => {
      if (touchStartY.current === null) return
      const dy = touchStartY.current - e.changedTouches[0].clientY
      if (Math.abs(dy) > 60) step(dy > 0 ? 1 : -1)
      touchStartY.current = null
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [loading, step, goTo])

  useEffect(() => {
    const handleMove = (e) => {
      setMousePos({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1
      })
    }
    window.addEventListener('mousemove', handleMove)
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  const sectionProgress = (SECTIONS.indexOf(activeSection) / (SECTIONS.length - 1)) * 100

  return (
    <>
      {loading && (
        <div className="loader">
          <div className="loader__logo">YASH PANDEY</div>
          <div className="loader__bar"><div className="loader__progress" style={{ width: `${progress}%` }} /></div>
          <div className="loader__percent">{Math.floor(progress)}%</div>
        </div>
      )}

      <div className="canvas-container">
        <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
          <Scene activeSection={activeSection} mousePos={mousePos} />
        </Canvas>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${sectionProgress}%` }} />
      </div>

      <nav className="nav">
        <div className="nav-logo">◇ YASH PANDEY</div>
        <div className="nav-links">
          {SECTIONS.map(s => (
            <button
              key={s}
              className={`nav-link ${activeSection === s ? 'active' : ''}`}
              onClick={() => goTo(s)}
            >
              <span className="nav-link-num">0{SECTIONS.indexOf(s) + 1}</span>
              {LABELS[s]}
            </button>
          ))}
        </div>
        <button className="nav-cta" onClick={() => goTo('contact')}>
          Say Hello <span aria-hidden>→</span>
        </button>
      </nav>

      <div className="side-info" aria-hidden>
        <div className="side-text">SCROLL</div>
        <div className="side-line" />
      </div>

      <div className="section-indicator">
        {SECTIONS.map(s => (
          <button
            key={s}
            aria-label={`Go to ${s}`}
            className={`dot ${activeSection === s ? 'active' : ''}`}
            onClick={() => goTo(s)}
          />
        ))}
      </div>

      <div className="ui-overlay">
        {SECTIONS.map(s => {
          const Cmp = { home: Hero, services: Services, projects: Projects, about: About, testimonials: Testimonials, contact: Contact }[s]
          return (
            <div key={s} className={`section ${activeSection === s ? 'active' : ''}`}>
              <Cmp onNavigate={goTo} />
            </div>
          )
        })}
      </div>

      <button
        className="section-nav section-nav--prev"
        onClick={() => step(-1)}
        aria-label="Previous section"
      >↑</button>
      <button
        className="section-nav section-nav--next"
        onClick={() => step(1)}
        aria-label="Next section"
      >↓</button>
    </>
  )
}
