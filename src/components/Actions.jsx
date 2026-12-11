import React from 'react'
import { ACTIONS } from '../data/portfolio'

export default function Actions() {
  return (
    <>
      <h2 className="section-title">Actions</h2>
      <p className="section-lead">What I’m actively doing now — less planning, more building.</p>

      <div className="card-grid">
        {ACTIONS.map((action) => (
          <article key={action.title} className="glass-card action-card reveal-left">
            <div className="action-card__icon" aria-hidden="true">{action.icon}</div>
            <div className="action-card__meta">{action.meta}</div>
            <h3 className="glass-card__title">{action.title}</h3>
            <p className="glass-card__desc">{action.desc}</p>
          </article>
        ))}
      </div>
    </>
  )
}
