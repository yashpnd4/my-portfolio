import React from 'react'
import { CAPABILITIES, STATS } from '../data/portfolio'

export default function Services() {
  return (
    <>
      <h2 className="section-title">Services &amp; Focus</h2>
      <p className="section-lead">What I am learning, experimenting with, and building in public.</p>

      <div className="card-grid">
        {CAPABILITIES.map((c) => (
          <div key={c.title} className="glass-card service-card reveal-zoom">
            <div className="glass-card__icon service-card__icon" aria-hidden>{c.icon}</div>
            <div className="glass-card__title service-card__title">{c.title}</div>
            <div className="glass-card__desc service-card__desc">{c.desc}</div>
          </div>
        ))}
      </div>

      <div className="stats-row">
        {STATS.map((s) => (
          <div key={s.label}>
            <div className="stat__value">{s.value}</div>
            <div className="stat__label">{s.label}</div>
          </div>
        ))}
      </div>
    </>
  )
}
