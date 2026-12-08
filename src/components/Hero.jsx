import React from 'react'
import { PROFILE } from '../data/portfolio'

export default function Hero({ onNavigate }) {
  return (
    <>
      <div className="badge">
        <span className="badge__dot" />
        {PROFILE.badge}
      </div>
      <h1 className="hero-title">
        YASH
        <br />
        PANDEY
      </h1>
      <p className="hero-subtitle">{PROFILE.subtitle}</p>
      <div className="hero-cta">
        <button type="button" className="btn btn--primary" onClick={() => onNavigate('projects')}>
          See My Projects
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => onNavigate('testimonials')}>
          AI/ML Journey
        </button>
        <button type="button" className="btn btn--ghost" onClick={() => onNavigate('contact')}>
          Say Hello
        </button>
      </div>
      <ul className="hero-tags">
        {PROFILE.heroTags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </>
  )
}
