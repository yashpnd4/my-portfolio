import React, { useState } from 'react'
import { CASE_STUDIES } from '../data/portfolio'

export default function CaseStudies() {
  const [selected, setSelected] = useState(null)

  return (
    <>
      <h2 className="section-title">Case Studies</h2>
      <p className="section-lead">Deep dives into how I think, build, and solve problems.</p>

      <div className="case-grid">
        {CASE_STUDIES.map((c) => (
          <div
            key={c.id}
            className={`case-card glass-card reveal-scale ${selected?.id === c.id ? 'case-card--expanded' : ''}`}
            onClick={() => setSelected(selected?.id === c.id ? null : c)}
          >
            <div className="case-badge">{c.category}</div>
            <div className="case-title">{c.title}</div>
            <div className="case-desc">{c.shortDesc}</div>
            <div className="case-tags">
              {c.tags.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            {selected?.id === c.id && (
              <div className="case-detail">
                <div className="case-detail__section">
                  <span className="case-detail__label">Challenge</span>
                  <p>{c.challenge}</p>
                </div>
                <div className="case-detail__section">
                  <span className="case-detail__label">Solution</span>
                  <p>{c.solution}</p>
                </div>
                <div className="case-detail__section">
                  <span className="case-detail__label">Result</span>
                  <p>{c.result}</p>
                </div>
                <div className="case-detail__actions">
                  {c.liveUrl && (
                    <a href={c.liveUrl} target="_blank" rel="noreferrer" className="btn btn--ghost btn--small">Live Demo ↗</a>
                  )}
                  {c.repoUrl && (
                    <a href={c.repoUrl} target="_blank" rel="noreferrer" className="btn btn--ghost btn--small">View Code ↗</a>
                  )}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </>
  )
}
