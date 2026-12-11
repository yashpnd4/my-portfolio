import React, { useState, useEffect, useRef, useCallback } from 'react'
import SceneCanvas from './SceneCanvas'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import About from './components/About'
import Actions from './components/Actions'
import Reflections from './components/Reflections'
import Design from './components/Design'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'

const SECTIONS = ['home', 'services', 'projects', 'about', 'actions', 'reflections', 'design', 'testimonials', 'contact']
const LABELS = {
  home: 'Home',
  services: 'Services',
  projects: 'Projects',
  about: 'About',
  actions: 'Actions',
  reflections: 'Reflections',
  design: 'Design',
  testimonials: 'Journey',
  contact: 'Contact'
}

const SECTION_COMPONENTS = {
  home: Hero,
  services: Services,
  projects: Projects,
  about: About,
  actions: Actions,
  reflections: Reflections,
  design: Design,
  testimonials: Testimonials,
  contact: Contact
}

function getInitialLiteFx() {
  if (typeof window === 'undefined') return false
  return localStorage.getItem('yp_lite_fx') === '1'
}

function prefersReducedMotion() {
  if (typeof window === 'undefined') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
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
  const [navOpen, setNavOpen] = useState(false)
  const [enteringSection, setEnteringSection] = useState(false)
  const [domain, setDomain] = useState(null)
  const [canvasEventSource, setCanvasEventSource] = useState(null)

  const sectionIndex = useRef(SECTIONS.indexOf(activeSection))
  const wheelLock = useRef(false)
  const touchStartY = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const overlayRef = useRef(null)
  const domainTimersRef = useRef([])
  const reduceMotion = useRef(prefersReducedMotion())

  const goTo = useCallback((s) => {
    const i = SECTIONS.indexOf(s)
    if (i === -1) return
    sectionIndex.current = i
    setActiveSection(s)
    setEnteringSection(true)
    if (window.location.hash !== `#${s}`) {
      window.history.replaceState(null, '', `#${s}`)
    }
    if (navOpen) setNavOpen(false)
  }, [navOpen])

  const step = useCallback((dir) => {
    const next = Math.min(Math.max(sectionIndex.current + dir, 0), SECTIONS.length - 1)
    if (next === sectionIndex.current) return
    sectionIndex.current = next
    const nextId = SECTIONS[next]
    setActiveSection(nextId)
    setEnteringSection(true)
    if (window.location.hash !== `#${nextId}`) {
      window.history.replaceState(null, '', `#${nextId}`)
    }
    if (navOpen) setNavOpen(false)
  }, [navOpen])

  const activateDomain = useCallback((target, label) => {
    if (domain || !SECTIONS.includes(target)) return
    setDomain({ target, label })
    const timers = domainTimersRef.current
    if (reduceMotion.current) {
      timers.push(setTimeout(() => goTo(target), 120))
      timers.push(setTimeout(() => setDomain(null), 280))
      return
    }
    timers.push(setTimeout(() => goTo(target), 720))
    timers.push(setTimeout(() => setDomain(null), 1500))
  }, [domain, goTo])

  const toggleLiteFx = () => {
    setLiteFx((prev) => {
      const next = !prev
      localStorage.setItem('yp_lite_fx', next ? '1' : '0')
      return next
    })
  }

  // Let the WebGL canvas receive pointer coordinates through the UI overlay.
  // The active section covers the canvas visually, so without this the 3D
  // objects could not be tapped even though they are visible.
  useEffect(() => {
    setCanvasEventSource(overlayRef.current || document.querySelector('.ui-overlay'))
    const timers = domainTimersRef.current
    return () => timers.forEach((timer) => clearTimeout(timer))
  }, [])

  // Fast, smooth rAF loader (~300ms) with fade-out
  useEffect(() => {
    let rafId = 0
    const start = performance.now()
    const duration = 300

    const tick = (now) => {
      const elapsed = now - start
      const pct = Math.min(100, (elapsed / duration) * 100)
      setProgress(pct)
      if (pct < 100) {
        rafId = requestAnimationFrame(tick)
      } else {
        setLoaderDone(true)
        setTimeout(() => setLoading(false), 140)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  // Reset entrance flag after section mounts so stagger can run
  useEffect(() => {
    const id = setTimeout(() => setEnteringSection(false), 450)
    return () => clearTimeout(id)
  }, [activeSection])

  // Section snapping: wheel, keys, touch (respects internal scroll inside sections)
  useEffect(() => {
    if (loading) return

    let lockTimer
    const onWheel = (e) => {
      if (e.target.closest && e.target.closest('.mm-canvas, .mm-detail, .faq__a, textarea, .section:not(.active)')) return
      if (Math.abs(e.deltaY) < 16) return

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
      }, 300)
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
      if (Math.abs(dy) < 48) return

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

  // Reduced motion media query
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = () => { reduceMotion.current = mq.matches }
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  // Reveal animations inside the active full-screen section. The section itself
  // handles the top-level stagger in CSS; this observer animates nested reveals.
  useEffect(() => {
    if (loading) return

    const activeSectionEl = document.querySelector('.section.active')
    if (!activeSectionEl) return
    activeSectionEl.scrollTo({ top: 0 })

    const targets = activeSectionEl.querySelectorAll(
      '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-zoom, .reveal-rotate'
    )
    if (!targets.length) return

    if (reduceMotion.current) {
      targets.forEach((el) => el.classList.add('active'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.08, root: activeSectionEl, rootMargin: '0px 0px -4% 0px' }
    )
    targets.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [activeSection, loading])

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

      {domain && (
        <div className="domain-overlay" role="status" aria-live="polite">
          <div className="domain-overlay__void" aria-hidden="true" />
          <div className="domain-overlay__ring domain-overlay__ring--one" aria-hidden="true" />
          <div className="domain-overlay__ring domain-overlay__ring--two" aria-hidden="true" />
          <div className="domain-overlay__ring domain-overlay__ring--three" aria-hidden="true" />
          <div className="domain-overlay__content">
            <p className="domain-overlay__kicker">Opening a new space</p>
            <h2>Domain Expansion</h2>
            <p>Entering {domain.label}…</p>
          </div>
        </div>
      )}

      <div className={`canvas-container ${navOpen ? 'canvas--locked' : ''}`}>
        <SceneCanvas
          activeSection={activeSection}
          mouseRef={mouseRef}
          liteFx={liteFx}
          eventSource={canvasEventSource}
          onObjectActivate={activateDomain}
        />
      </div>

      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${sectionProgress}%` }} />
      </div>

      <nav className={`nav ${activeSection !== 'home' ? 'nav-scrolled' : ''}`}>
        <button type="button" className="nav-logo" onClick={() => goTo('home')}>
          ◇ YASH PANDEY
        </button>
        <button type="button" className="nav-toggle" aria-label="Open menu" aria-expanded={navOpen} onClick={() => setNavOpen(true)}>
          <span /><span /><span />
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

      <div className={`nav-mobile ${navOpen ? 'open' : ''}`} aria-hidden={!navOpen}>
        <button type="button" className="nav-mobile__close" aria-label="Close menu" onClick={() => setNavOpen(false)}>
          ×
        </button>
        <div className="nav-mobile__links">
          {SECTIONS.map((s, idx) => (
            <a
              key={s}
              className={`nav-mobile__link ${activeSection === s ? 'active' : ''}`}
              href={`#${s}`}
              onClick={() => { setNavOpen(false); goTo(s) }}
            >
              0{idx + 1} {LABELS[s]}
            </a>
          ))}
            <div style={{ marginTop: '1.4rem', paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.12)' }}>
            <button type="button" className="fx-pill" onClick={() => { setNavOpen(false); toggleLiteFx() }}>
              {liteFx ? 'FX: Smooth' : 'FX: Full'}
            </button>
          </div>
        </div>
      </div>

      <div className="side-info" aria-hidden>
        <div className="side-text">SCROLL</div>
        <div className="side-line" />
      </div>

      <div className="ui-overlay" ref={overlayRef}>
        {SECTIONS.map((s) => {
          const Cmp = SECTION_COMPONENTS[s]
          return (
            <div key={s} className={`section section--${s} ${activeSection === s ? 'active' : ''} ${enteringSection && activeSection === s ? 'section-entering' : ''}`}>
              <div className="reveal-stagger">
                <Cmp onNavigate={goTo} />
              </div>
            </div>
          )
        })}
      </div>

      <button
        type="button"
        className={`section-nav section-nav--prev ${navOpen ? 'hidden' : ''}`}
        onClick={() => step(-1)}
        aria-label="Previous section"
      >
        ↑
      </button>
      <button
        type="button"
        className={`section-nav section-nav--next ${navOpen ? 'hidden' : ''}`}
        onClick={() => step(1)}
        aria-label="Next section"
      >
        ↓
      </button>
    </>
  )
}
