import React, { useState, useMemo } from 'react'
import { PROCESS, TECH_STACK } from '../data/portfolio'

export default function About() {
  const [group, setGroup] = useState('All')

  const groups = useMemo(
    () => ['All', ...new Set(TECH_STACK.map((t) => t.group))],
    []
  )

  const filteredTech = useMemo(
    () => (group === 'All' ? TECH_STACK : TECH_STACK.filter((t) => t.group === group)),
    [group]
  )

  return (
    <div className="section-inner">
      <h2 className="section-title">About Me</h2>
      <p className="section-lead">How I learn and build.</p>

      <p className="about-text">
        I&apos;m Yash Pandey, a 1st-year college student and creative developer. I enjoy turning
        complex ideas — from Three.js shaders to Python &amp; LLMs — into clean, fast, useful
        projects that anyone can try right in the browser.
      </p>

      <div className="process-grid">
        {PROCESS.map((p) => (
          <div key={p.num} className="process-step">
            <div className="process-step__num">{p.num}</div>
            <div className="process-step__title">{p.title}</div>
            <div className="process-step__desc">{p.desc}</div>
          </div>
        ))}
      </div>

      <div className="tech-section">
        <div className="tech-header">
          <h3 className="tech-heading">Tech Stack</h3>
          <div className="filter-pills" role="tablist" aria-label="Filter tech stack">
            {groups.map((g) => (
              <button
                key={g}
                type="button"
                role="tab"
                aria-selected={group === g}
                className={`filter-pill ${group === g ? 'active' : ''}`}
                onClick={() => setGroup(g)}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="tech-grid">
          {filteredTech.map((tech) => (
            <div key={tech.name} className="tech-chip">
              <span>{tech.name}</span>
              <small>{tech.group}</small>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
