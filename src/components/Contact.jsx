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
  const [form, setForm] = useState({ name: '', email: '', message: '', honey: '' })
  const [status, setStatus] = useState({ type: '', text: '' })
  const [sending, setSending] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (form.honey) return // bot trap

    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    if (!name || !email || !message) return

    setSending(true)
    setStatus({ type: '', text: '' })

    try {
      if (PROFILE.web3formsKey) {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: PROFILE.web3formsKey,
            name,
            email,
            message,
            subject: `Portfolio message from ${name}`
          })
        })
        const data = await res.json()
        if (!res.ok || !data.success) throw new Error(data.message || 'Send failed')
      } else if (PROFILE.email) {
        const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(PROFILE.email)}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name,
            email,
            message,
            _subject: `New portfolio message from ${name}`,
            _replyto: email,
            _template: 'table',
            _captcha: 'false'
          })
        })
        const data = await res.json()
        if (!res.ok || (data.success !== true && data.success !== 'true')) {
          throw new Error(data.message || 'Send failed')
        }
      } else {
        throw new Error('No email configured')
      }

      setStatus({ type: 'success', text: 'Message sent! Thanks for reaching out — I will reply soon.' })
      setForm({ name: '', email: '', message: '', honey: '' })
    } catch {
      if (PROFILE.email) {
        const subject = encodeURIComponent(`Portfolio message from ${name}`)
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
        setStatus({
          type: 'error',
          text: 'Could not send directly right now (ad-blocker or offline). ',
          mailto: `mailto:${PROFILE.email}?subject=${subject}&body=${body}`
        })
      } else {
        setStatus({ type: 'error', text: 'Could not send right now — please reach out via the social links.' })
      }
    } finally {
      setSending(false)
    }
  }

  const handleTextareaKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      e.currentTarget.form?.requestSubmit()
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
          {PROFILE.email && (
            <a href={`mailto:${PROFILE.email}`}>Email</a>
          )}
        </div>
        <div className="faq-list">
          {FAQS.map((f) => (
            <Faq key={f.q} {...f} />
          ))}
        </div>
      </div>

      <form className="contact-form" onSubmit={submit}>
        <input
          type="text"
          name="_honey"
          value={form.honey}
          onChange={(e) => setForm({ ...form, honey: e.target.value })}
          style={{ display: 'none' }}
          tabIndex={-1}
          autoComplete="off"
        />
        <input
          className="contact-input"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="contact-input"
          name="email"
          type="email"
          placeholder="Your Email"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          required
        />
        <textarea
          className="contact-input"
          name="message"
          placeholder="Comments or message… (Enter to send, Shift+Enter for new line)"
          rows="5"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          onKeyDown={handleTextareaKeyDown}
          required
        />
        <button className="btn btn--primary" type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send Message'}
        </button>
        {status.text && (
          <p className={`form-note ${status.type === 'error' ? 'form-note--error' : ''}`} role="status">
            {status.text}
            {status.mailto && (
              <a href={status.mailto} className="form-note__link">
                Open in Email App ↗
              </a>
            )}
          </p>
        )}
      </form>
    </div>
  )
}
