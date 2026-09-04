import React from 'react'

const PROCESS = [
  { num: '01', title: 'Curiosity', desc: 'I find something I don\'t understand and refuse to skip past it.' },
  { num: '02', title: 'Learn', desc: 'Docs, tutorials and lots of broken code until the concept clicks.' },
  { num: '03', title: 'Build', desc: 'A small real project to lock the knowledge in — not just tutorials.' },
  { num: '04', title: 'Share', desc: 'Put it here, get feedback, note what to improve next time.' }
]

const TECH = [
  'HTML', 'CSS', 'JavaScript', 'React', 'Three.js', 'GLSL',
  'Node.js', 'Vite', 'Git', 'Figma', 'Tailwind', 'Python'
]

export default function About() {
  return (
    <>
      <h2 className="section-title">About</h2>
      <p className="section-lead">How I learn.</p>
      <p className="about-text">
        I'm Yash Pandey, a 1st-year college student and beginner creative
        developer. Right now I'm deep into 3D web — Three.js, WebGL and
        shaders — and this portfolio is part of the learning itself. No
        client work yet, just honest practice, curiosity and code that
        (usually) compiles.
      </p>
      <div className="process-grid">
        {PROCESS.map(p => (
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
            {[...TECH, ...TECH].map((t, i) => (
              <span key={i} className="marquee__item">{t}<em>✦</em></span>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
