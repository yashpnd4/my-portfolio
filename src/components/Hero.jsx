import React from 'react'

const TAGS = ['Learning 3D Web', 'React & Three.js', 'Shaders', 'Building Projects']

export default function Hero({ onNavigate }) {
  return (
    <>
      <div className="badge">
        <span className="badge__dot" />
        1st-year student, learning by building
      </div>
      <h1 className="hero-title">
        YASH<br />PANDEY
      </h1>
      <p className="hero-subtitle">
        Beginner creative developer learning to build immersive 3D web
        experiences — one project at a time, sharing everything I make along
        the way.
      </p>
      <div className="hero-cta">
        <button className="btn btn--primary" onClick={() => onNavigate('projects')}>
          See My Projects
        </button>
        <button className="btn btn--ghost" onClick={() => onNavigate('contact')}>
          Say Hello
        </button>
      </div>
      <ul className="hero-tags">
        {TAGS.map(t => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </>
  )
}
