import React, { useState } from 'react'
import { FAQS, PROFILE } from '../data/portfolio'

function Faq({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <div className={`faq ${open ? 'faq--open' : ''}`}>
      <button
        type="button"
        className="faq__q"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {q}
        <span className="faq__icon" aria-hidden="true">{open ? '−' : '+'}</span>
      </button>
      <div className="faq__a">
        <div className="faq__a-inner">{a}</div>
      </div>
    </div>
  )
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState({ type: '', text: '' })
  const [sending, setSending] = useState(false)
  const [copiedEmail, setCopiedEmail] = useState(false)

  const copyEmail = async () => {
    if (!PROFILE.email) return
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const copyDraft = async () => {
    const draft = `From: ${form.name || 'Visitor'} (${form.email || 'no email'})\n\n${form.message}`
    try {
      await navigator.clipboard.writeText(draft)
      setStatus({ type: 'success', text: 'Message copied to clipboard — you can paste it directly on GitHub or email.' })
    } catch {
      setStatus({ type: 'info', text: 'Select and copy your message above or reach out via GitHub.' })
    }
  }

  const submit = async (e) => {
    e.preventDefault()

    // If a free Web3Forms key is configured in src/data/portfolio.js, send directly
    if (PROFILE.web3formsKey) {
      setSending(true)
      setStatus({ type: '', text: '' })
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
          setStatus({ type: 'success', text: 'Message sent! Thanks for reaching out.' })
          setForm({ name: '', email: '', message: '' })
        } else {
          setStatus({ type: 'error', text: 'Could not send right now. Try Email App or GitHub below.' })
        }
      } catch {
        setStatus({ type: 'error', text: 'Network error. Use Copy Message or GitHub below.' })
      } finally {
        setSending(false)
      }
      return
    }

    // Free zero-backend fallback: open pre-filled mailto if email is set, else copy draft
    if (PROFILE.email) {
      const subject = encodeURIComponent(`Hello from ${form.name}`)
      const body = encodeURIComponent(`Name: ${form.name}\nReply-to: ${form.email}\n\n${form.message}`)
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
      setStatus({ type: 'success', text: 'Opened your email app with the message pre-filled.' })
    } else {
      await copyDraft()
    }
  }

  return (
    <div className="section-inner">
      <div className="contact-layout">
        <div className="contact-left">
          <h2 className="section-title">Get in Touch</h2>
          <p className="section-lead">Want to talk code, 3D web, or AI/ML?</p>
          <p className="about-text">
            I&apos;m always happy to connect with fellow students, swap study resources, or
            collaborate on open-source practice builds.
          </p>

          <div className="socials">
            {PROFILE.socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            ))}
            {PROFILE.email && (
              <button type="button" className="social-copy-btn" onClick={copyEmail}>
                {copiedEmail ? 'Email Copied ✓' : `Copy ${PROFILE.email}`}
              </button>
            )}
          </div>

          <div className="faq-list">
            {FAQS.map((f) => (
              <Faq key={f.q} {...f} />
            ))}
          </div>
        </div>

        <form className="contact-form" onSubmit={submit}>
          <label className="sr-only" htmlFor="contact-name">Your Name</label>
          <input
            id="contact-name"
            className="contact-input"
            placeholder="Your Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />

          <label className="sr-only" htmlFor="contact-email">Your Email</label>
          <input
            id="contact-email"
            className="contact-input"
            type="email"
            placeholder="Your Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            required
          />

          <label className="sr-only" htmlFor="contact-msg">Message</label>
          <textarea
            id="contact-msg"
            className="contact-input"
            placeholder="Say hi, share a resource, or tell me what you're building…"
            rows="5"
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            required
          />

          <div className="contact-form-actions">
            <button className="btn btn--primary" type="submit" disabled={sending}>
              {sending
                ? 'Sending…'
                : PROFILE.web3formsKey
                  ? 'Send Message'
                  : PROFILE.email
                    ? 'Open in Email App'
                    : 'Copy & Send Message'}
            </button>
            <button type="button" className="btn btn--ghost" onClick={copyDraft}>
              Copy Draft
            </button>
          </div>

          {status.text && (
            <p className={`form-note form-note--${status.type || 'info'}`} role="status">
              {status.text}
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
