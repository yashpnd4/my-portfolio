import React, { useState, useRef, useEffect } from 'react'
import { SKILLS } from '../data/portfolio'

export default function Skills() {
  const [activeSkill, setActiveSkill] = useState(null)

  return (
    <>
      <h2 className="section-title">Skills &amp; Stack</h2>
      <p className="section-lead">Tools, languages, and technologies I work with — visualized.</p>

      <div className="skills-grid">
        {SKILLS.map((group) => (
          <div key={group.group} className="skill-group glass-card reveal-left">
            <div className="skill-group__title">{group.group}</div>
            <div className="skill-bars">
              {group.items.map((s) => (
                <div key={s.name} className="skill-bar" onMouseEnter={() => setActiveSkill(s.name)} onMouseLeave={() => setActiveSkill(null)}>
                  <div className="skill-bar__label">
                    <span>{s.name}</span>
                    <span className="skill-bar__pct">{s.level}%</span>
                  </div>
                  <div className="skill-bar__track">
                    <div
                      className="skill-bar__fill"
                      style={{ width: `${s.level}%`, background: activeSkill === s.name ? 'var(--accent-3)' : 'var(--accent)' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="skill-radar glass-card reveal-right" style={{ marginTop: '2rem', padding: '1.5rem' }}>
        <h3 className="skill-radar__title">Stack Overview</h3>
        <div className="skill-radar__chart">
          {SKILLS.map((g) => (
            <div key={g.group} className="skill-radar__slice">
              <span>{g.group}</span>
              <div className="skill-radar__bar" style={{ width: `${Math.round(g.items.reduce((a, b) => a + b.level, 0) / g.items.length)}%` }} />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
