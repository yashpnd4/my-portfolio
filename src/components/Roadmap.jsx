import React, { useState, useMemo, useEffect } from 'react'
import { ROADMAP } from '../data/portfolio'

const STORAGE_KEY = 'yp_roadmap_done_v1'

export default function Roadmap() {
  const [selected, setSelected] = useState(ROADMAP[0].nodes[0])
  const [activeStage, setActiveStage] = useState('all')
  const [query, setQuery] = useState('')
  const [completed, setCompleted] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completed))
    } catch {
      // ignore storage errors
    }
  }, [completed])

  const totalNodes = useMemo(
    () => ROADMAP.reduce((sum, stage) => sum + stage.nodes.length, 0),
    []
  )

  const toggleComplete = (id) => {
    setCompleted((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  const filteredStages = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ROADMAP.filter((stage) => activeStage === 'all' || stage.id === activeStage)
      .map((stage) => ({
        ...stage,
        nodes: stage.nodes.filter(
          (n) =>
            !q ||
            n.label.toLowerCase().includes(q) ||
            n.detail.toLowerCase().includes(q) ||
            n.res.toLowerCase().includes(q)
        )
      }))
      .filter((stage) => stage.nodes.length > 0)
  }, [activeStage, query])

  const pct = Math.round((completed.length / totalNodes) * 100)

  return (
    <div className="section-inner">
      <div className="section-head">
        <div>
          <h2 className="section-title">Free AI/ML Roadmap</h2>
          <p className="section-lead">
            My interactive study path from Python basics to running LLMs. Click any topic for free
            resources, or check off topics to track your own progress locally.
          </p>
        </div>

        <div className="roadmap-progress-card">
          <div className="roadmap-progress-top">
            <span>Progress: {completed.length} / {totalNodes} ({pct}%)</span>
            {completed.length > 0 && (
              <button
                type="button"
                className="roadmap-reset-btn"
                onClick={() => setCompleted([])}
              >
                Reset
              </button>
            )}
          </div>
          <div className="roadmap-bar">
            <div className="roadmap-bar__fill" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </div>

      <div className="roadmap-toolbar">
        <input
          type="search"
          className="roadmap-search"
          placeholder="Search topics or resources (e.g. PyTorch, RAG, Colab)…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search AI/ML roadmap topics"
        />

        <div className="filter-pills" role="tablist" aria-label="Filter roadmap stages">
          <button
            type="button"
            className={`filter-pill ${activeStage === 'all' ? 'active' : ''}`}
            onClick={() => setActiveStage('all')}
          >
            All Stages
          </button>
          {ROADMAP.map((stage) => (
            <button
              key={stage.id}
              type="button"
              className={`filter-pill ${activeStage === stage.id ? 'active' : ''}`}
              onClick={() => setActiveStage(stage.id)}
            >
              {stage.stage}
            </button>
          ))}
        </div>
      </div>

      <div className="roadmap-layout">
        <div className="roadmap-stages">
          {filteredStages.length === 0 ? (
            <div className="roadmap-empty">
              No topics matched &ldquo;{query}&rdquo;. Clear the search to see all stages.
            </div>
          ) : (
            filteredStages.map((stage) => (
              <div
                key={stage.id}
                className="roadmap-stage-card"
                style={{ '--stage-color': stage.color }}
              >
                <div className="roadmap-stage-head">
                  <span className="mm-stage__badge">{stage.stage}</span>
                  <h3 className="mm-stage__title">{stage.title}</h3>
                </div>

                <div className="mm-nodes">
                  {stage.nodes.map((node) => {
                    const isDone = completed.includes(node.id)
                    const isSelected = selected?.id === node.id
                    return (
                      <div
                        key={node.id}
                        className={`roadmap-node ${isSelected ? 'is-selected' : ''} ${isDone ? 'is-done' : ''}`}
                      >
                        <button
                          type="button"
                          className="roadmap-check"
                          onClick={() => toggleComplete(node.id)}
                          aria-label={isDone ? `Mark ${node.label} incomplete` : `Mark ${node.label} complete`}
                          title={isDone ? 'Completed' : 'Mark as completed'}
                        >
                          {isDone ? '✓' : ''}
                        </button>
                        <button
                          type="button"
                          className="roadmap-node-btn"
                          onClick={() => setSelected(node)}
                        >
                          {node.label}
                        </button>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))
          )}
        </div>

        <aside className="roadmap-detail-panel" aria-live="polite">
          {selected ? (
            <>
              <div className="roadmap-detail-eyebrow">SELECTED TOPIC</div>
              <h3 className="roadmap-detail-title">{selected.label}</h3>
              <p className="roadmap-detail-text">{selected.detail}</p>

              <div className="roadmap-detail-res">
                <span>Free Learning Resource</span>
                <strong>{selected.res}</strong>
              </div>

              <div className="roadmap-detail-actions">
                {selected.url && (
                  <a
                    href={selected.url}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn--primary btn--sm"
                  >
                    Open Resource ↗
                  </a>
                )}
                <button
                  type="button"
                  className="btn btn--ghost btn--sm"
                  onClick={() => toggleComplete(selected.id)}
                >
                  {completed.includes(selected.id) ? 'Completed ✓' : 'Mark Complete'}
                </button>
              </div>
            </>
          ) : (
            <p className="roadmap-detail-text">Select any topic on the left to view free resources.</p>
          )}
        </aside>
      </div>
    </div>
  )
}
