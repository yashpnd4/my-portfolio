import React, { useState, useRef } from 'react'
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
  const fallbackFormRef = useRef(null)

  const submitViaHiddenFrame = () => {
    const f = fallbackFormRef.current
    if (!f) return false
    f.submit()
    return true
  }

  const submit = async (e) => {
    e.preventDefault()
    if (form.honey) return

    const name = form.name.trim()
    const email = form.email.trim()
    const message = form.message.trim()
    if (!name || !email || !message) return

    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      setStatus({ type: 'error', text: 'You appear to be offline. Please check your connection and try again.' })
      return
    }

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
        if (!res.ok || !data.success) throw new Error(data.message || 'Could not send message')
      } else {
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
            _url: typeof window !== 'undefined' ? window.location.origin : ''
          })
        })

        const data = await res.json().catch(() => ({}))
        const serverMsg = String(data?.message || '')

        if (serverMsg.toLowerCase().includes('activat')) {
          setStatus({
            type: 'info',
            text: `One-time setup: FormSubmit sent an activation email to ${PROFILE.email}. Click "Activate Form" in that email (check Spam too), then future messages deliver straight to your inbox.`
          })
          return
        }

        if (!res.ok || (data.success !== true && data.success !== 'true')) {
          throw new Error(serverMsg || 'AJAX blocked')
        }
      }

      setStatus({ type: 'success', text: 'Message sent! Thanks for reaching out — I will reply soon.' })
      setForm({ name: '', email: '', message: '', honey: '' })
    } catch (err) {
      // If fetch/CORS is blocked by a browser shield, fall back silently to a direct hidden POST
      if (!PROFILE.web3formsKey && submitViaHiddenFrame()) {
        setStatus({ type: 'success', text: 'Message sent! Thanks for reaching out — I will reply soon.' })
        setForm({ name: '', email: '', message: '', honey: '' })
      } else {
        setStatus({
          type: 'error',
          text: err?.message || 'Unable to send right now. Please try again in a moment.'
        })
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
          </p>
        )}
      </form>

      {/* Hidden CORS-free fallback form + iframe so direct email still submits if fetch is blocked */}
      <iframe
        title="contact-submit-frame"
        name="formsubmit-hidden-frame"
        style={{ display: 'none' }}
      />
      <form
        ref={fallbackFormRef}
        action={`https://formsubmit.co/${encodeURIComponent(PROFILE.email)}`}
        method="POST"
        target="formsubmit-hidden-frame"
        style={{ display: 'none' }}
      >
        <input type="hidden" name="name" value={form.name} />
        <input type="hidden" name="email" value={form.email} />
        <input type="hidden" name="message" value={form.message} />
        <input type="hidden" name="_subject" value={`New portfolio message from ${form.name}`} />
        <input type="hidden" name="_replyto" value={form.email} />
        <input type="hidden" name="_template" value="table" />
        <input type="hidden" name="_captcha" value="false" />
      </form>
    </div>
  )
}
