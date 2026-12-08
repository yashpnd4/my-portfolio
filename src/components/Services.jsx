import React from 'react'
import { CAPABILITIES, STATS } from '../data/portfolio'

export default function Services() {
  return (
    <div className="section-inner">
      <h2 className="section-title">What I Focus On</h2>
      <p className="section-lead">
        Areas I am actively building in — clean frontend UI, lightweight 3D, and AI/ML foundations.
      </p>

      <div className="card-grid">
        {CAPABILITIES.map((item) => (
          <article key={item.title} className="service-card">
            <div className="service-card__icon" aria-hidden="true">{item.icon}</div>
            <h3 className="service-card__title">{item.title}</h3>
            <p className="service-card__desc">{item.desc}</p>
          </article>
        ))}
      </div>

      <div className="stats-row">
        {STATS.map((stat) => (
          <div key={stat.label} className="stat-box">
            <div className="stat__value">{stat.value}</div>
            <div className="stat__label">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
