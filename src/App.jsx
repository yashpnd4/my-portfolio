import React, { useState, useEffect, useRef, useCallback, Suspense, lazy } from 'react'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

const SceneCanvas = lazy(() => import('./SceneCanvas'))

const SECTIONS = ['home', 'services', 'projects', 'about', 'testimonials', 'contact']
const LABELS = {
  home: 'Home',
  services: 'Services',
  projects: 'Projects',
  about: 'About',
  testimonials: 'Journey',
  contact: 'Contact'
}

const SECTION_COMPONENTS = {
  home: Hero,
  services: Services,
  projects: Projects,
  about: About,
  testimonials: Testimonials,
  contact: Contact
}

function getInitialLiteFx() {
  if (typeof window === 'undefined') return false
  const saved = localStorage.getItem('yp_lite_fx')
  if (saved !== null) return saved === '1'
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches || false
}

export default function App() {
  const [activeSection, setActiveSection] = useState(() => {
    if (typeof window === 'undefined') return 'home'
    const hash = window.location.hash.replace('#', '')
    return SECTIONS.includes(hash) ? hash : 'home'
  })
  const [loading, setLoading] = useState(true)
  const [loaderDone, setLoaderDone] = useState(false)
  const [progress, setProgress] = useState(0)
  const [liteFx, setLiteFx] = useState(getInitialLiteFx)

  const sectionIndex = useRef(SECTIONS.indexOf(activeSection))
  const wheelLock = useRef(false)
  const touchStartY = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  const goTo = useCallback((s) => {
    const i = SECTIONS.indexOf(s)
    if (i === -1) return
    sectionIndex.current = i
    setActiveSection(s)
    if (window.location.hash !== `#${s}`) {
      window.history.replaceState(null, '', `#${s}`)
    }
  }, [])

  const step = useCallback((dir) => {
    const next = Math.min(Math.max(sectionIndex.current + dir, 0), SECTIONS.length - 1)
    if (next === sectionIndex.current) return
    sectionIndex.current = next
    const nextId = SECTIONS[next]
    setActiveSection(nextId)
    if (window.location.hash !== `#${nextId}`) {
      window.history.replaceState(null, '', `#${nextId}`)
    }
  }, [])

  const toggleLiteFx = () => {
    setLiteFx((prev) => {
      const next = !prev
      localStorage.setItem('yp_lite_fx', next ? '1' : '0')
      return next
    })
  }

  // Fast, smooth rAF loader (~550ms) with fade-out
  useEffect(() => {
    let rafId = 0
    const start = performance.now()
    const duration = 550

    const tick = (now) => {
      const elapsed = now - start
      const pct = Math.min(100, (elapsed / duration) * 100)
      setProgress(pct)
      if (pct < 100) {
        rafId = requestAnimationFrame(tick)
      } else {
        setLoaderDone(true)
        setTimeout(() => setLoading(false), 260)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  // Section snapping: wheel, keys, touch (respects internal scroll inside sections)
  useEffect(() => {
    if (loading) return

    let lockTimer
    const onWheel = (e) => {
      if (e.target.closest && e.target.closest('.mm-canvas, .faq__a, textarea, .section:not(.active)')) return
      if (Math.abs(e.deltaY) < 16) return

      // If active section overflows vertically, let user scroll its content before snapping
      const activeEl = document.querySelector('.section.active')
      if (activeEl && activeEl.scrollHeight > activeEl.clientHeight + 4) {
        const atTop = activeEl.scrollTop <= 2
        const atBottom = activeEl.scrollTop + activeEl.clientHeight >= activeEl.scrollHeight - 2
        if ((e.deltaY < 0 && !atTop) || (e.deltaY > 0 && !atBottom)) return
      }

      if (wheelLock.current) return
      wheelLock.current = true
      step(e.deltaY > 0 ? 1 : -1)
      clearTimeout(lockTimer)
      lockTimer = setTimeout(() => {
        wheelLock.current = false
      }, 480)
    }

    const onKey = (e) => {
      if (e.target.matches && e.target.matches('input, textarea')) return
      if (e.key === 'ArrowDown' || e.key === 'PageDown') step(1)
      if (e.key === 'ArrowUp' || e.key === 'PageUp') step(-1)
      if (e.key === 'Home') goTo('home')
      if (e.key === 'End') goTo('contact')
    }

    const onTouchStart = (e) => {
      if (e.target.closest && e.target.closest('.mm-canvas')) return
      touchStartY.current = e.touches[0].clientY
    }

    const onTouchEnd = (e) => {
      if (touchStartY.current === null) return
      const dy = touchStartY.current - e.changedTouches[0].clientY
      touchStartY.current = null
      if (Math.abs(dy) < 55) return

      const activeEl = document.querySelector('.section.active')
      if (activeEl && activeEl.scrollHeight > activeEl.clientHeight + 4) {
        const atTop = activeEl.scrollTop <= 2
        const atBottom = activeEl.scrollTop + activeEl.clientHeight >= activeEl.scrollHeight - 2
        if ((dy < 0 && !atTop) || (dy > 0 && !atBottom)) return
      }

      step(dy > 0 ? 1 : -1)
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      clearTimeout(lockTimer)
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [loading, step, goTo])

  // Mouse tracking in ref only (zero React re-renders!)
  useEffect(() => {
    const handleMove = (e) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1
    }
    window.addEventListener('mousemove', handleMove, { passive: true })
    return () => window.removeEventListener('mousemove', handleMove)
  }, [])

  const sectionProgress = (SECTIONS.indexOf(activeSection) / (SECTIONS.length - 1)) * 100

  return (
    <>
      {loading && (
        <div className={`loader ${loaderDone ? 'loader--done' : ''}`}>
          <div className="loader__logo">YASH PANDEY</div>
          <div className="loader__bar">
            <div className="loader__progress" style={{ width: `${progress}%` }} />
          </div>
          <div className="loader__percent">{Math.floor(progress)}%</div>
        </div>
      )}

      <div className="canvas-container">
        <Suspense fallback={null}>
          <SceneCanvas activeSection={activeSection} mouseRef={mouseRef} liteFx={liteFx} />
        </Suspense>
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${sectionProgress}%` }} />
      </div>

      <nav className="nav">
        <button type="button" className="nav-logo" onClick={() => goTo('home')}>
          ◇ YASH PANDEY
        </button>
        <div className="nav-links">
          {SECTIONS.map((s, idx) => (
            <button
              key={s}
              type="button"
              className={`nav-link ${activeSection === s ? 'active' : ''}`}
              onClick={() => goTo(s)}
            >
              <span className="nav-link-num">0{idx + 1}</span>
              {LABELS[s]}
            </button>
          ))}
        </div>
        <div className="nav-right">
          <button
            type="button"
            className="fx-pill"
            onClick={toggleLiteFx}
            title={liteFx ? 'Enable full Glitch & Bloom post-processing' : 'Reduce post-processing for extra FPS'}
          >
            {liteFx ? 'FX: Smooth' : 'FX: Full'}
          </button>
          <button type="button" className="nav-cta" onClick={() => goTo('contact')}>
            Say Hello <span aria-hidden>→</span>
          </button>
        </div>
      </nav>

      <div className="side-info" aria-hidden>
        <div className="side-text">SCROLL</div>
        <div className="side-line" />
      </div>

      <div className="section-indicator">
        {SECTIONS.map((s) => (
          <button
            key={s}
            type="button"
            aria-label={`Go to ${LABELS[s]}`}
            className={`dot ${activeSection === s ? 'active' : ''}`}
            onClick={() => goTo(s)}
          />
        ))}
      </div>

      <div className="ui-overlay">
        {SECTIONS.map((s) => {
          const Cmp = SECTION_COMPONENTS[s]
          return (
            <div key={s} className={`section ${activeSection === s ? 'active' : ''}`}>
              <Cmp onNavigate={goTo} />
            </div>
          )
        })}
      </div>

      <button
        type="button"
        className="section-nav section-nav--prev"
        onClick={() => step(-1)}
        aria-label="Previous section"
      >
        ↑
      </button>
      <button
        type="button"
        className="section-nav section-nav--next"
        onClick={() => step(1)}
        aria-label="Next section"
      >
        ↓
      </button>
    </>
  )
}
