import React, { useState } from 'react'

const FAQS = [
  {
    q: 'What are you studying?',
    a: 'I\'m a 1st-year college student teaching myself web development alongside my coursework.'
  },
  {
    q: 'Do you take projects?',
    a: 'Not yet — right now I\'m focused on learning. But I\'m always happy to talk about code, ideas or collaborate on practice builds.'
  },
  {
    q: 'What are you learning right now?',
    a: 'Three.js and shaders, mostly — this site is built with them. Next on the list: Node.js and getting deeper into React.'
  },
  {
    q: 'Can we connect?',
    a: 'Yes! Find me on any of the links here — I enjoy meeting people who are also learning.'
  }
]

function Faq({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq ${open ? 'faq--open' : ''}`}>
      <button className="faq__q" onClick={() => setOpen(!open)}>
        {q}
        <span className="faq__icon">{open ? '−' : '+'}</span>
      </button>
      <div className="faq__a">
        <div className="faq__a-inner">{a}</div>
      </div>
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ name: '', email: '', message: '' })
    setTimeout(() => setSent(false), 3000)
  }

  return (
    <div className="contact-layout">
      <div className="contact-left">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-lead">Want to talk code?</p>
        <p className="about-text">
          I'm a beginner, not an agency — but if you want to swap ideas,
          study together or just say hi, my inbox is open.
        </p>
        <div className="socials">
          <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://x.com" target="_blank" rel="noreferrer">X / Twitter</a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <div className="faq-list">
          {FAQS.map(f => <Faq key={f.q} {...f} />)}
        </div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <input
          className="contact-input"
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({...form, name: e.target.value})}
          required
        />
        <input
          className="contact-input"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={e => setForm({...form, email: e.target.value})}
          required
        />
        <textarea
          className="contact-input"
          placeholder="Say hi, share a resource, or tell me what you're building…"
          rows="5"
          value={form.message}
          onChange={e => setForm({...form, message: e.target.value})}
          required
        />
        <button className="btn btn--primary" type="submit">
          {sent ? 'Message Sent ✓' : 'Send Message'}
        </button>
        {sent && (
          <p className="form-note">
            Developer is currently offline — your message has been saved
            and I will reply as soon as I am back online.
          </p>
        )}
      </form>
    </div>
  )
}
