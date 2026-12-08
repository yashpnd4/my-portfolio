import React, { useState } from 'react'
import { PROFILE } from '../data/portfolio'

export default function Hero({ onNavigate }) {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    if (!PROFILE.email) return
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  return (
    <div className="hero-inner">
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
        <button type="button" className="btn btn--ghost" onClick={() => onNavigate('journey')}>
          Explore AI/ML Roadmap
        </button>
        <a
          className="btn btn--ghost"
          href={`https://github.com/${PROFILE.githubUsername}`}
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>
        {PROFILE.email && (
          <button type="button" className="btn btn--ghost" onClick={copyEmail}>
            {copied ? 'Email Copied ✓' : 'Copy Email'}
          </button>
        )}
      </div>

      <ul className="hero-tags">
        {PROFILE.heroTags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </div>
  )
}
