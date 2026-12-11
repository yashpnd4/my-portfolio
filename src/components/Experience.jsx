import React from 'react'
import { EXPERIENCE } from '../data/portfolio'

export default function Experience() {
  return (
    <>
      <h2 className="section-title">Experience &amp; Timeline</h2>
      <p className="section-lead">A chronological log of builds, milestones, and learning sprints.</p>

      <div className="timeline">
        {EXPERIENCE.map((item, idx) => (
          <div key={item.year} className={`timeline-item ${idx % 2 === 0 ? 'timeline--left' : 'timeline--right'}`}>
            <div className="timeline-marker" />
            <div className="timeline-content glass-card reveal-scale">
              <div className="timeline-meta">
                <span className="timeline-year">{item.year}</span>
                <span className="timeline-role">{item.role}</span>
              </div>
              <div className="timeline-title">{item.title}</div>
              <div className="timeline-desc">{item.desc}</div>
              <div className="timeline-tags">
                {item.tags.map((t) => (
                  <span key={t} className="tag">{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
