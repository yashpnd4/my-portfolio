import React, { useState } from 'react'
import { FAQS, PROFILE } from '../data/portfolio'

function Faq({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq ${open ? 'faq--open' : ''}`}>
      <button type="button" className="faq__q" onClick={() => setOpen(!open)}>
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
  const [status, setStatus] = useState('')
  const [sending, setSending] = useState(false)

  const submit = async (e) => {
    e.preventDefault()

    if (PROFILE.web3formsKey) {
      setSending(true)
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            access_key: PROFILE.web3formsKey,
            name: form.name,
            email: form.email,
            message: form.message,
            subject: `Portfolio message from ${form.name}`
          })
        })
        const data = await res.json()
        if (data.success) {
          setStatus('Message sent! Thanks for reaching out.')
          setForm({ name: '', email: '', message: '' })
        } else {
          setStatus('Could not send right now — please reach out on GitHub or email.')
        }
      } catch {
        setStatus('Network error — please reach out via GitHub or email.')
      } finally {
        setSending(false)
      }
      return
    }

    if (PROFILE.email) {
      const subject = encodeURIComponent(`Hello from ${form.name}`)
      const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
      setStatus('Opened your email app with your message pre-filled.')
      return
    }

    try {
      await navigator.clipboard.writeText(`From: ${form.name} (${form.email})\n\n${form.message}`)
      setStatus('Message copied to clipboard — paste it in a GitHub / social DM!')
    } catch {
      setStatus('Reach out directly via any of the social links on the left!')
    }
  }

  return (
    <div className="contact-layout">
      <div className="contact-left">
        <h2 className="section-title">Get in Touch</h2>
        <p className="section-lead">Want to talk code?</p>
        <p className="about-text">
          I&apos;m a beginner, not an agency — but if you want to swap ideas,
          study together or just say hi, my inbox is open.
        </p>
        <div className="socials">
          {PROFILE.socials.map((s) => (
            <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
              {s.label}
            </a>
          ))}
        </div>
        <div className="faq-list">
          {FAQS.map((f) => (
            <Faq key={f.q} {...f} />
          ))}
        </div>
      </div>

      <form className="contact-form" onSubmit={submit}>
        <input
          className="contact-input"
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="contact-input"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <textarea
          className="contact-input"
          placeholder="Say hi, share a resource, or tell me what you're building…"
          rows="5"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          required
        />
        <button className="btn btn--primary" type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send Message'}
        </button>
        {status && <p className="form-note">{status}</p>}
      </form>
    </div>
  )
}
