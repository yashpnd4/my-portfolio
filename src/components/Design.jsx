import React from 'react'
import { DESIGN_WORK } from '../data/portfolio'

export default function Design() {
  return (
    <>
      <h2 className="section-title">Design</h2>
      <p className="section-lead">Interface concepts and visual experiments behind the builds.</p>

      <div className="project-grid">
        {DESIGN_WORK.map((piece) => (
          <article key={piece.title} className="project-card design-card reveal-zoom">
            <div className="design-visual">
              <img src={piece.image} alt={piece.alt} loading="lazy" decoding="async" />
            </div>
            <h3 className="project-title">{piece.title}</h3>
            <p className="project-desc">{piece.desc}</p>
            <div className="project-tags">
              {piece.tags.map((tag) => (
                <span key={tag} className="tag">{tag}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </>
  )
}
