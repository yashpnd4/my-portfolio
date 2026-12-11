import React, { useState, useRef, useEffect, useCallback } from 'react'
import { ROADMAP } from '../data/portfolio'

const STORAGE_KEY = 'yp_roadmap_done_v1'
const TOTAL_TOPICS = ROADMAP.reduce((sum, s) => sum + s.nodes.length, 0)

export default function Testimonials() {
  const [selected, setSelected] = useState(null)
  const [zoomPct, setZoomPct] = useState(100)
  const [completed, setCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const [compact, setCompact] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 900px)').matches
  )

  const canvasRef = useRef(null)
  const worldRef = useRef(null)
  const branchRefs = useRef({})
  const transformRef = useRef({ x: 0, y: 0, zoom: 1 })
  const dragRef = useRef(null)
  const suppressClickRef = useRef(false)
  const rafRef = useRef(0)

  const clampPan = useCallback((x, y, zoom) => {
    const canvas = canvasRef.current
    const world = worldRef.current
    if (!canvas || !world) return { x, y }

    const cw = canvas.clientWidth
    const ch = canvas.clientHeight
    const ww = world.scrollWidth * zoom
    const wh = world.scrollHeight * zoom

    const minX = Math.min(0, cw - ww - 24)
    const maxX = 24
    const minY = Math.min(0, ch - wh - 40)
    const maxY = 16

    return {
      x: Math.min(maxX, Math.max(minX, x)),
      y: Math.min(maxY, Math.max(minY, y)),
      minY,
      maxY
    }
  }, [])

  const applyTransform = useCallback((animate = false) => {
    rafRef.current = 0
    const world = worldRef.current
    if (!world) return
    if (compact) {
      world.style.transition = 'none'
      world.style.transform = 'none'
      return
    }
    const { x, y, zoom } = transformRef.current
    world.style.transition = animate
      ? 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)'
      : 'none'
    world.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${zoom})`
  }, [compact])

  const scheduleTransform = useCallback(
    (animate = false) => {
      if (animate) {
        if (rafRef.current) cancelAnimationFrame(rafRef.current)
        rafRef.current = requestAnimationFrame(() => applyTransform(true))
        return
      }
      if (!rafRef.current) {
        rafRef.current = requestAnimationFrame(() => applyTransform(false))
      }
    },
    [applyTransform]
  )

  useEffect(() => {
    applyTransform(false)
  }, [compact, applyTransform])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
    } catch {
      // ignore storage errors
    }
  }, [completed])

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 900px)')
    const onChange = (e) => setCompact(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // Wheel inside mind map:
  // - Ctrl/Meta + wheel (or pinch) zooms smoothly around cursor
  // - Normal wheel scrolls vertically through stages, and hands off to section switcher at top/bottom edge
  useEffect(() => {
    const el = canvasRef.current
    if (!el) return

    const onWheel = (e) => {
      if (compact) return
      if (e.target.closest('.mm-detail')) return

      const state = transformRef.current

      if (e.ctrlKey || e.metaKey) {
        e.preventDefault()
        e.stopPropagation()
        const rect = el.getBoundingClientRect()
        const cx = e.clientX - rect.left
        const cy = e.clientY - rect.top
        const oldZoom = state.zoom
        const nextZoom = Math.min(1.6, Math.max(0.6, oldZoom - e.deltaY * 0.002))
        const ratio = nextZoom / oldZoom
        const nextX = cx - (cx - state.x) * ratio
        const nextY = cy - (cy - state.y) * ratio
        const clamped = clampPan(nextX, nextY, nextZoom)
        transformRef.current = { x: clamped.x, y: clamped.y, zoom: nextZoom }
        setZoomPct(Math.round(nextZoom * 100))
        scheduleTransform(false)
        return
      }

      const bounds = clampPan(state.x, state.y, state.zoom)
      const atTop = state.y >= bounds.maxY - 2
      const atBottom = state.y <= bounds.minY + 2

      // Let App's section switcher take over when user scrolls past top/bottom edge
      if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) {
        return
      }

      e.preventDefault()
      e.stopPropagation()
      const nextX = state.x - e.deltaX
      const nextY = state.y - e.deltaY
      const clamped = clampPan(nextX, nextY, state.zoom)
      transformRef.current.x = clamped.x
      transformRef.current.y = clamped.y
      scheduleTransform(false)
    }

    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [clampPan, scheduleTransform, compact])

  // Drag-to-pan anywhere on canvas (including starting on nodes, distinguishing tap vs drag)
  const onPointerDown = (e) => {
    if (compact) return
    if (e.button !== 0 && e.pointerType === 'mouse') return
    if (e.target.closest('.mm-detail, .mm-controls, .mm-stage-nav')) return
    suppressClickRef.current = false
    dragRef.current = {
      id: e.pointerId,
      sx: e.clientX,
      sy: e.clientY,
      px: transformRef.current.x,
      py: transformRef.current.y,
      moved: false
    }
  }

  const onPointerMove = (e) => {
    if (compact) return
    const drag = dragRef.current
    if (!drag) return
    const dx = e.clientX - drag.sx
    const dy = e.clientY - drag.sy

    if (!drag.moved && Math.hypot(dx, dy) > 6) {
      drag.moved = true
      suppressClickRef.current = true
      canvasRef.current?.classList.add('is-dragging')
      canvasRef.current?.setPointerCapture?.(drag.id)
    }

    if (!drag.moved) return

    const clamped = clampPan(drag.px + dx, drag.py + dy, transformRef.current.zoom)
    transformRef.current.x = clamped.x
    transformRef.current.y = clamped.y
    scheduleTransform(false)
  }

  const endDrag = (e) => {
    if (compact) {
      dragRef.current = null
      canvasRef.current?.classList.remove('is-dragging')
      return
    }
    const drag = dragRef.current
    if (!drag) return
    dragRef.current = null
    canvasRef.current?.classList.remove('is-dragging')
    if (canvasRef.current?.hasPointerCapture?.(e.pointerId)) {
      canvasRef.current.releasePointerCapture(e.pointerId)
    }
    if (drag.moved) {
      setTimeout(() => {
        suppressClickRef.current = false
      }, 40)
    }
  }

  const onCanvasClick = (e) => {
    if (suppressClickRef.current) return
    if (!e.target.closest('.mm-node, .mm-detail, .mm-controls, .mm-stage-nav')) {
      setSelected(null)
    }
  }

  const zoomBy = (delta) => {
    if (compact) return
    const el = canvasRef.current
    const state = transformRef.current
    const oldZoom = state.zoom
    const nextZoom = Math.min(1.6, Math.max(0.6, +(oldZoom + delta).toFixed(2)))
    const cx = el ? el.clientWidth / 2 : 0
    const cy = el ? el.clientHeight / 2 : 0
    const ratio = nextZoom / oldZoom
    const clamped = clampPan(cx - (cx - state.x) * ratio, cy - (cy - state.y) * ratio, nextZoom)
    transformRef.current = { x: clamped.x, y: clamped.y, zoom: nextZoom }
    setZoomPct(Math.round(nextZoom * 100))
    scheduleTransform(true)
  }

  const reset = () => {
    if (compact) return
    transformRef.current = { x: 0, y: 0, zoom: 1 }
    setZoomPct(100)
    scheduleTransform(true)
  }

  const jumpToStage = (stageId) => {
    const branch = branchRefs.current[stageId]
    if (!branch) return
    if (compact) {
      const canvas = canvasRef.current
      const world = worldRef.current
      if (canvas && world) {
        canvas.scrollTo({
          top: Math.max(0, world.offsetTop + branch.offsetTop - 76),
          behavior: 'smooth'
        })
      }
      return
    }
    const zoom = transformRef.current.zoom
    const targetY = -(branch.offsetTop - 20) * zoom
    const clamped = clampPan(0, targetY, zoom)
    transformRef.current.x = clamped.x
    transformRef.current.y = clamped.y
    scheduleTransform(true)
  }

  const handleNodeClick = (node) => {
    if (suppressClickRef.current) return
    setSelected((prev) => (prev?.id === node.id ? null : node))
  }

  const toggleDone = (id) => {
    setCompleted((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  return (
    <div className="journey-wrap">
      <div className="journey-header">
        <div>
          <h2 className="section-title">My AI/ML Journey</h2>
          <p className="section-lead journey-lead">
            {compact
              ? 'Scroll through each stage, tap any topic to open its details and a free resource, then mark it as learned.'
              : 'The full path — from Python basics to running and managing LLMs. Tap a node for free resources · drag to pan · scroll stages · Ctrl+scroll or +/− to zoom.'}
          </p>
        </div>
        <div className="journey-meta">
          <span className="journey-progress-pill">
            {completed.length} / {TOTAL_TOPICS} learned
          </span>
        </div>
      </div>

      <div className="journey-progress" aria-hidden="true">
        <span style={{ width: `${TOTAL_TOPICS ? Math.round((completed.length / TOTAL_TOPICS) * 100) : 0}%` }} />
      </div>

      <div
        className={`mm-canvas ${compact ? 'mm-canvas--scroll' : ''}`}
        ref={canvasRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClick={onCanvasClick}
      >
        <div className="mm-stage-nav" aria-label="Jump to stage">
          {ROADMAP.map((stage, idx) => (
            <button
              key={stage.id}
              type="button"
              className="mm-stage-pill"
              style={{ '--stage-color': stage.color }}
              onClick={() => jumpToStage(stage.id)}
              title={stage.title}
            >
              0{idx + 1}
            </button>
          ))}
        </div>

        <div className="mm-world" ref={worldRef}>
          {ROADMAP.map((stage) => (
            <div
              key={stage.id}
              ref={(el) => {
                branchRefs.current[stage.id] = el
              }}
              className="mm-branch"
              style={{ '--stage-color': stage.color }}
            >
              <div className="mm-stage">
                <div className="mm-stage__badge">{stage.stage}</div>
                <div className="mm-stage__title">{stage.title}</div>
                <div className="mm-stage__count">{stage.nodes.length} topics</div>
              </div>
              <div className="mm-nodes">
                {stage.nodes.map((n) => {
                  const isDone = completed.includes(n.id)
                  const isActive = selected?.id === n.id
                  return (
                    <button
                      type="button"
                      key={n.id}
                      className={`mm-node ${isActive ? 'mm-node--active' : ''} ${isDone ? 'mm-node--done' : ''}`}
                      onClick={() => handleNodeClick(n)}
                    >
                      <span className="mm-node__dot" />
                      <span className="mm-node__label">{n.label}</span>
                      {isDone && <span className="mm-node__check" aria-hidden>✓</span>}
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>

        {selected && (
          <div className="mm-detail" role="dialog" aria-label={selected.label}>
            <button
              type="button"
              className="mm-detail__close"
              onClick={() => setSelected(null)}
              aria-label="Close topic details"
            >
              ×
            </button>
            <div className="mm-detail__label">{selected.label}</div>
            <p className="mm-detail__text">{selected.detail}</p>
            <div className="mm-detail__res">
              <span>Start here (Free)</span>
              {selected.url ? (
                <a href={selected.url} target="_blank" rel="noreferrer" className="mm-detail__link">
                  {selected.res} ↗
                </a>
              ) : (
                selected.res
              )}
            </div>
            <button
              type="button"
              className="mm-detail__done-btn"
              onClick={() => toggleDone(selected.id)}
            >
              {completed.includes(selected.id) ? 'Completed ✓' : 'Mark as Learned'}
            </button>
          </div>
        )}

        {!compact && (
          <div className="mm-controls">
            <button type="button" onClick={() => zoomBy(0.15)} aria-label="Zoom in">+</button>
            <span className="mm-zoom-label">{zoomPct}%</span>
            <button type="button" onClick={() => zoomBy(-0.15)} aria-label="Zoom out">−</button>
            <button type="button" onClick={reset}>Reset</button>
          </div>
        )}
      </div>
    </div>
  )
}
