import React, { useMemo, useRef, useState } from 'react'
import { SITE, BUDGETS, NEEDS, TIMES } from '../data/config.js'
import { Eyebrow, Mark } from './ui.jsx'
import { scrollToTarget } from '../lib/motion.js'

const todayLocal = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }
const EMPTY = { name: '', company: '', email: '', phone: '', needs: [], budget: '', details: '', call: false, date: '', time: '' }

function validate(v, min) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your full name.'
  if (v.company.trim().length < 2) e.company = 'Please enter your business or company name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim())) e.email = 'Please enter a valid email, e.g. name@company.com.'
  const digits = v.phone.replace(/\D/g, '')
  if (v.phone.trim() && (!/^[+()\d\s-]+$/.test(v.phone) || digits.length < 7 || digits.length > 15)) e.phone = 'Please enter a valid phone number (7-15 digits).'
  if (!v.needs.length) e.needs = 'Choose at least one option.'
  if (!v.budget) e.budget = 'Please choose an approximate budget.'
  if (v.details.trim().length < 20) e.details = 'Please share a few more details (at least 20 characters).'
  if (v.call && !v.date) e.date = 'Pick a preferred date for the call.'
  else if (v.date && v.date < min) e.date = 'Please choose today or a future date.'
  if (v.call && !v.time) e.time = 'Pick a preferred time.'
  return e
}

const summary = (v) => `New project enquiry - webclay

Name: ${v.name}
Company: ${v.company}
Email: ${v.email}
Phone: ${v.phone || '-'}
Needs: ${v.needs.join(', ')}
Budget: ${v.budget}
Discovery call: ${v.call ? 'Yes' : 'No'}${v.date ? `\nPreferred date: ${v.date}` : ''}${v.time ? `\nPreferred time: ${v.time}` : ''}

Details:
${v.details}`

/** Wavy-letter submit button (QClay "Submit the request" hover) */
function WaveBtn({ children, busy }) {
  const letters = useMemo(() => [...children], [children])
  return (
    <button type="submit" className={`wave-btn ${busy ? 'is-busy' : ''}`} disabled={busy} data-cursor="hov">
      <span className="sr">{children}</span>
      <span className="wave" aria-hidden="true">{letters.map((c, i) => <span key={i} style={{ '--i': i }}>{c === ' ' ? ' ' : c}</span>)}</span>
      <span className="wave-ic" aria-hidden="true">{busy ? '…' : '↗'}</span>
    </button>
  )
}

function Field({ id, label, opt, err, children }) {
  return (
    <div className={`fld ${err[id] ? 'has-err' : ''}`}>
      <label htmlFor={`f-${id}`}>{label}{opt && <span className="opt"> (optional)</span>}</label>
      {children}
      {err[id] && <span className="err" id={`e-${id}`}>{err[id]}</span>}
    </div>
  )
}

export default function Contact() {
  const [v, setV] = useState(EMPTY)
  const [err, setErr] = useState({})
  const [tried, setTried] = useState(false)
  const [status, setStatus] = useState('idle') // idle | sending | sent | ready | error
  const [copied, setCopied] = useState(false)
  const min = useMemo(todayLocal, [])
  const formRef = useRef(null)
  const doneRef = useRef(null)

  const set = (k, val) => { const nv = { ...v, [k]: val }; setV(nv); if (tried) setErr(validate(nv, min)) }
  const toggleNeed = (n) => set('needs', v.needs.includes(n) ? v.needs.filter((x) => x !== n) : [...v.needs, n])

  const onDiscovery = (e) => {
    if (SITE.bookingUrl) return // real link opens normally
    e.preventDefault()
    set('call', true)
    scrollToTarget('#f-call', { offset: -200 })
    setTimeout(() => document.getElementById('f-date')?.focus({ preventScroll: true }), 900)
  }

  const submit = async (e) => {
    e.preventDefault()
    setTried(true)
    const ev = validate(v, min)
    setErr(ev)
    if (Object.keys(ev).length) {
      const first = formRef.current.querySelector(`[data-f="${Object.keys(ev)[0]}"]`)
      first?.focus()
      return
    }
    if (!SITE.form.endpoint) { setStatus('ready'); setTimeout(() => doneRef.current?.focus(), 50); return }
    setStatus('sending')
    try {
      const res = await fetch(SITE.form.endpoint, { method: 'POST', headers: SITE.form.headers, body: JSON.stringify({ ...v, submittedAt: new Date().toString() }) })
      if (!res.ok) throw new Error(res.status)
      setStatus('sent'); setTimeout(() => doneRef.current?.focus(), 50)
    } catch {
      setStatus('error')
    }
  }
  const reset = () => { setV(EMPTY); setErr({}); setTried(false); setStatus('idle'); setCopied(false) }
  const copy = async () => { try { await navigator.clipboard.writeText(summary(v)); setCopied(true) } catch { setCopied(false) } }
  const nErr = Object.keys(err).length

  const inp = (id, props = {}) => ({
    id: `f-${id}`, 'data-f': id, value: v[id], onChange: (e) => set(id, e.target.value),
    'aria-invalid': err[id] ? 'true' : undefined, 'aria-describedby': err[id] ? `e-${id}` : undefined, ...props,
  })

  return (
    <section id="contact" className="contact" aria-labelledby="ct-h">
      <div className="wrap ct-in">
        <div className="ct-l">
          <Eyebrow>Let's build something together</Eyebrow>
          <h2 id="ct-h" className="ct-h">
            Have something <span className="ct-bubble" aria-hidden="true"><Mark size={56} /></span> in mind?<br /><em>Let's make it happen.</em>
          </h2>
          <p className="lead">Tell us a little about your business and what you're looking to build. We'll take it from there.</p>
          <div className="ct-call">
            <b>Prefer to talk first?</b>
            <p>Book a short discovery call. We'll learn about your goals and suggest the right next step - no obligation.</p>
            <a className="ct-call-btn" href={SITE.bookingUrl || '#f-call'} onClick={onDiscovery} {...(SITE.bookingUrl ? { target: '_blank', rel: 'noopener noreferrer' } : {})} data-cursor="hov">
              Schedule a discovery call <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="ct-r">
          {(status === 'ready' || status === 'sent') ? (
            <div className="done" ref={doneRef} tabIndex={-1} role="status">
              <span className="done-tick" aria-hidden="true">✓</span>
              {status === 'sent' ? (
                <>
                  <h3>Thanks - we've got it.</h3>
                  <p>We'll reply to {v.email} soon{v.call ? ' to confirm your discovery call' : ''}.</p>
                </>
              ) : (
                <>
                  <h3>Your enquiry is ready.</h3>
                  <p>Delivery isn't connected yet: set <code>SITE.form.endpoint</code> in <code>src/data/config.js</code> to send enquiries straight to the studio inbox. Until then, here's the full enquiry to copy.</p>
                  <pre>{summary(v)}</pre>
                  <button className="pill-btn is-dark" onClick={copy}>{copied ? 'Copied' : 'Copy enquiry'}</button>
                </>
              )}
              <button className="pill-btn" onClick={reset}>Send another</button>
            </div>
          ) : (
            <form ref={formRef} onSubmit={submit} noValidate className="form">
              {tried && nErr > 0 && <div className="f-banner" role="alert">Please fix {nErr} field{nErr > 1 ? 's' : ''} highlighted below.</div>}
              {status === 'error' && <div className="f-banner" role="alert">Sorry, your message couldn't be sent. Please check your connection and try again.</div>}
              <div className="f-grid">
                <Field err={err} id="name" label="Full name"><input {...inp('name', { autoComplete: 'name', placeholder: 'Your name' })} /></Field>
                <Field err={err} id="company" label="Business / company name"><input {...inp('company', { autoComplete: 'organization', placeholder: 'Company' })} /></Field>
                <Field err={err} id="email" label="Email address"><input {...inp('email', { type: 'email', autoComplete: 'email', placeholder: 'you@company.com' })} /></Field>
                <Field err={err} id="phone" label="Phone number" opt><input {...inp('phone', { type: 'tel', autoComplete: 'tel', placeholder: '+91 …' })} /></Field>
              </div>

              <fieldset className={`fld chips-f ${err.needs ? 'has-err' : ''}`} aria-describedby={err.needs ? 'e-needs' : undefined}>
                <legend>What do you need?</legend>
                <div className="chips">
                  {NEEDS.map((n, i) => (
                    <label className="chip" key={n}>
                      <input type="checkbox" checked={v.needs.includes(n)} onChange={() => toggleNeed(n)} data-f={i === 0 ? 'needs' : undefined} />
                      <span>{n}</span>
                    </label>
                  ))}
                </div>
                {err.needs && <span className="err" id="e-needs">{err.needs}</span>}
              </fieldset>

              <fieldset className={`fld chips-f ${err.budget ? 'has-err' : ''}`} aria-describedby={err.budget ? 'e-budget' : undefined}>
                <legend>Approximate budget</legend>
                <div className="chips">
                  {BUDGETS.map((b, i) => (
                    <label className="chip" key={b}>
                      <input type="radio" name="budget" checked={v.budget === b} onChange={() => set('budget', b)} data-f={i === 0 ? 'budget' : undefined} />
                      <span>{b}</span>
                    </label>
                  ))}
                </div>
                {err.budget && <span className="err" id="e-budget">{err.budget}</span>}
              </fieldset>

              <Field err={err} id="details" label="Project details"><textarea {...inp('details', { rows: 4, placeholder: 'Goals, timeline, links to anything relevant…' })} /></Field>

              <label className="callbox" htmlFor="f-call">
                <input id="f-call" type="checkbox" checked={v.call} onChange={(e) => set('call', e.target.checked)} />
                <span><b>I'd like a discovery call</b><small>Pick a preferred date and time and we'll confirm by email.</small></span>
              </label>
              <div className="f-grid">
                <Field err={err} id="date" label="Preferred meeting date" opt={!v.call}><input {...inp('date', { type: 'date', min })} /></Field>
                <Field err={err} id="time" label="Preferred meeting time" opt={!v.call}>
                  <select {...inp('time')}><option value="">Select a time</option>{TIMES.map((t) => <option key={t}>{t}</option>)}</select>
                </Field>
              </div>

              <div className="f-sub">
                <WaveBtn busy={status === 'sending'}>{status === 'sending' ? 'Sending your project…' : "Let's Talk About Your Project"}</WaveBtn>
                <small>We'll only use your details to reply to this enquiry.</small>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
