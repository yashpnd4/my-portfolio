import React from 'react'
import { PROCESS, TECH_STACK } from '../data/portfolio'

export default function About() {
  return (
    <>
      <h2 className="section-title">About</h2>
      <p className="section-lead">How I learn.</p>
      <p className="about-text">
        I&apos;m Yash Pandey, a 1st-year college student and beginner creative
        developer. Right now I&apos;m deep into 3D web — Three.js, WebGL and
        shaders — alongside Python &amp; AI/ML. No client work yet, just honest
        practice, curiosity and code that (usually) compiles.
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
      <div className="marquee-wrap">
        <div className="marquee">
          <div className="marquee__track">
            {[...TECH_STACK, ...TECH_STACK].map((t, i) => (
              <span key={i} className="marquee__item">
                {t.name}
                <em>✦</em>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
