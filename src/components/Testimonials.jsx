import React, { useState, useRef, useEffect, useCallback } from 'react'
import { ROADMAP } from '../data/portfolio'

const STORAGE_KEY = 'yp_roadmap_done_v1'

export default function Testimonials() {
  const [selected, setSelected] = useState(null)
  const [completed, setCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const canvasRef = useRef(null)
  const worldRef = useRef(null)
  const transformRef = useRef({ x: 0, y: 0, zoom: 1 })
  const dragRef = useRef(null)
  const rafRef = useRef(0)

  const applyTransform = useCallback(() => {
    rafRef.current = 0
    if (!worldRef.current) return
    const { x, y, zoom } = transformRef.current
    worldRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${zoom})`
  }, [])

  const scheduleTransform = useCallback(() => {
    if (!rafRef.current) {
      rafRef.current = requestAnimationFrame(applyTransform)
    }
  }, [applyTransform])

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
    } catch {
      // ignore storage errors
    }
  }, [completed])

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  // Native non-passive wheel zoom inside mind map without React re-renders
  useEffect(() => {
    const el = canvasRef.current
    if (!el) return
    const onWheel = (e) => {
      e.preventDefault()
      e.stopPropagation()
      const next = Math.min(1.6, Math.max(0.55, transformRef.current.zoom - e.deltaY * 0.001))
      transformRef.current.zoom = next
      scheduleTransform()
    }
    el.addEventListener('wheel', onWheel, { passive: false })
    return () => el.removeEventListener('wheel', onWheel)
  }, [scheduleTransform])

  // Zero-lag drag-to-pan via DOM ref + rAF
  const onPointerDown = (e) => {
    if (e.target.closest('.mm-node, .mm-detail, .mm-controls')) return
    dragRef.current = {
      sx: e.clientX,
      sy: e.clientY,
      px: transformRef.current.x,
      py: transformRef.current.y
    }
    canvasRef.current?.setPointerCapture?.(e.pointerId)
  }

  const onPointerMove = (e) => {
    if (!dragRef.current) return
    transformRef.current.x = dragRef.current.px + (e.clientX - dragRef.current.sx)
    transformRef.current.y = dragRef.current.py + (e.clientY - dragRef.current.sy)
    scheduleTransform()
  }

  const onPointerUp = (e) => {
    dragRef.current = null
    canvasRef.current?.releasePointerCapture?.(e.pointerId)
  }

  const zoomBy = (delta) => {
    transformRef.current.zoom = Math.min(1.6, Math.max(0.55, transformRef.current.zoom + delta))
    scheduleTransform()
  }

  const reset = () => {
    transformRef.current = { x: 0, y: 0, zoom: 1 }
    scheduleTransform()
  }

  const toggleDone = (id) => {
    setCompleted((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
  }

  return (
    <>
      <h2 className="section-title">My AI/ML Journey</h2>
      <p className="section-lead">
        The full path — from Python basics to running and managing LLMs.
        Click a node for free resources · drag to pan · scroll to zoom.
      </p>

      <div
        className="mm-canvas"
        ref={canvasRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <div className="mm-world" ref={worldRef}>
          {ROADMAP.map((stage) => (
            <div key={stage.id} className="mm-branch" style={{ '--stage-color': stage.color }}>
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
                      onClick={() => setSelected(isActive ? null : n)}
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
          <div className="mm-detail">
            <button type="button" className="mm-detail__close" onClick={() => setSelected(null)}>×</button>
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

        <div className="mm-controls">
          <button type="button" onClick={() => zoomBy(0.12)} aria-label="Zoom in">+</button>
          <button type="button" onClick={() => zoomBy(-0.12)} aria-label="Zoom out">−</button>
          <button type="button" onClick={reset}>Reset</button>
        </div>
      </div>
    </>
  )
}
