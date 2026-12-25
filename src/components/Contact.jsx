import { useEffect, useRef, useState } from 'react'
import { site, whatsappLink } from '../data/site.js'
import { useToast } from './Toast.jsx'
import { ArrowRight, ChevronDown, Clock, Instagram, Mail, MapPin, WhatsApp } from './Icons.jsx'
import Reveal from './Reveal.jsx'

const TOPICS = ['Order enquiry', 'Sizing & fit', 'Press & wholesale', 'Something else']

const EMPTY_FORM = { name: '', email: '', topic: '', message: '' }

function validate(values) {
  const errors = {}
  if (values.name.trim().length < 2) errors.name = 'Please tell us your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.'
  if (!values.topic) errors.topic = 'Please choose a topic.'
  if (values.message.trim().length < 10)
    errors.message = 'Please add a little more detail (at least 10 characters).'
  return errors
}

export default function Contact({ prefill }) {
  const { toast } = useToast()
  const [values, setValues] = useState(EMPTY_FORM)
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | sent
  const [sentName, setSentName] = useState('')
  const fields = useRef({})
  const timer = useRef(null)

  const errors = validate(values)
  const showError = (field) => (touched[field] ? errors[field] : undefined)

  // A bag being sent from the drawer arrives here as a prefill.
  useEffect(() => {
    if (!prefill) return
    setValues((current) => ({
      ...current,
      topic: prefill.topic ?? current.topic,
      message: prefill.message
    }))
    setTouched({})
    setStatus('idle')
    const focusTimer = window.setTimeout(() => {
      fields.current.message?.focus({ preventScroll: true })
    }, 650)
    return () => window.clearTimeout(focusTimer)
  }, [prefill])

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const update = (field) => (event) => {
    const value = event.target.value
    setValues((current) => ({ ...current, [field]: value }))
    if (status === 'sent') setStatus('idle')
  }

  const blur = (field) => () => setTouched((current) => ({ ...current, [field]: true }))

  const handleSubmit = (event) => {
    event.preventDefault()
    setTouched({ name: true, email: true, topic: true, message: true })
    const found = validate(values)
    const order = ['name', 'email', 'topic', 'message']
    const firstError = order.find((field) => found[field])
    if (firstError) {
      setStatus('idle')
      fields.current[firstError]?.focus()
      return
    }

    setStatus('sending')
    timer.current = window.setTimeout(() => {
      const firstName = values.name.trim().split(/\s+/)[0]
      setSentName(firstName)
      setStatus('sent')
      setValues(EMPTY_FORM)
      setTouched({})
      toast(
        `Thank you, ${firstName} — your enquiry has been noted. Demo only: nothing was sent or stored.`
      )
    }, 750)
  }

  const underline = (field) =>
    `w-full appearance-none rounded-none border-b bg-transparent pb-2.5 pt-2 text-[15px] text-charcoal outline-none transition-colors placeholder:text-taupe/55 focus:border-charcoal ${
      showError(field) ? 'border-error' : 'border-charcoal/25'
    }`

  return (
    <section id="contact" className="bg-ivory-deep">
      <div className="mx-auto max-w-[1440px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left — contact details */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow text-taupe-dark">Enquiries</p>
              <h2 className="mt-4 font-display text-[44px] font-light leading-[0.98] tracking-[-0.01em] text-charcoal md:text-[64px]">
                Rather ask us
                <br />
                <em className="italic">directly?</em>
              </h2>
              <p className="mt-6 max-w-md text-[14px] leading-[1.85] text-taupe-dark">
                Questions about sizing, cloth, an order or a private appointment — send a note and someone
                from the studio will reply within one working day.
              </p>
            </Reveal>

            <Reveal delay={100} className="mt-9">
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-13 items-center gap-3 bg-charcoal px-6 text-[11px] uppercase tracking-[0.24em] text-ivory transition-colors duration-300 hover:bg-charcoal-soft"
              >
                <WhatsApp className="h-[18px] w-[18px]" />
                Chat on WhatsApp
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </a>
              <p className="mt-3 text-[11.5px] text-taupe-dark">
                Opens WhatsApp with a message ready to send · replies within a few hours
              </p>
            </Reveal>

            <Reveal delay={160} className="mt-10 border-t border-line">
              <ul className="divide-y divide-line text-[13.5px]">
                <li className="flex items-start gap-4 py-4">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.22em] text-taupe">Email</p>
                    <a href={`mailto:${site.email}`} className="link-underline mt-1 inline-block pb-0.5 text-charcoal">
                      {site.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4 py-4">
                  <WhatsApp className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.22em] text-taupe">WhatsApp</p>
                    <a
                      href={whatsappLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline mt-1 inline-block pb-0.5 text-charcoal"
                    >
                      {site.phoneDisplay}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-4 py-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.22em] text-taupe">The atelier</p>
                    <p className="mt-1 text-charcoal">
                      {site.addressLines[0]}
                      <br />
                      {site.addressLines[1]}
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-4 py-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
                  <div>
                    <p className="text-[9.5px] uppercase tracking-[0.22em] text-taupe">Studio hours</p>
                    <p className="mt-1 text-charcoal">{site.hours}</p>
                  </div>
                </li>
              </ul>
            </Reveal>

            <Reveal delay={200} className="mt-7 flex items-center gap-6 text-[10.5px] uppercase tracking-[0.22em] text-charcoal">
              <a
                href={site.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline inline-flex items-center gap-2 pb-0.5"
              >
                <Instagram className="h-4 w-4" /> Instagram
              </a>
              <a
                href={site.pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline pb-0.5"
              >
                Pinterest
              </a>
              <a href={`mailto:${site.email}`} className="link-underline pb-0.5">
                Email
              </a>
            </Reveal>
          </div>

          {/* Right — form */}
          <Reveal delay={120} className="lg:col-span-7">
            <div className="border border-line bg-ivory p-6 shadow-[0_30px_70px_-40px_rgba(28,27,25,0.35)] md:p-10">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-[30px] font-light leading-none md:text-[34px]">
                  Send an enquiry
                </h3>
                <span className="text-[9.5px] uppercase tracking-[0.22em] text-taupe">Response ≤ 1 day</span>
              </div>

              {status === 'sent' ? (
                <div
                  role="status"
                  className="mt-6 border border-charcoal/15 bg-ivory-soft px-5 py-4 text-[13px] leading-relaxed text-charcoal"
                >
                  Thank you{sentName ? `, ${sentName}` : ''} — your enquiry has been received. A member of
                  the studio will be in touch within one working day.{' '}
                  <span className="text-taupe-dark">(Demo only — nothing was actually sent.)</span>
                </div>
              ) : null}

              <form onSubmit={handleSubmit} noValidate className="mt-7">
                <div className="grid gap-x-7 gap-y-7 md:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[10px] uppercase tracking-[0.24em] text-taupe-dark"
                    >
                      Name <span aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={(node) => {
                        fields.current.name = node
                      }}
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={values.name}
                      onChange={update('name')}
                      onBlur={blur('name')}
                      aria-required="true"
                      aria-invalid={Boolean(showError('name'))}
                      aria-describedby={showError('name') ? 'contact-name-error' : undefined}
                      className={`mt-2.5 ${underline('name')}`}
                    />
                    {showError('name') ? (
                      <p id="contact-name-error" role="alert" className="mt-2 text-[11.5px] text-error">
                        {showError('name')}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[10px] uppercase tracking-[0.24em] text-taupe-dark"
                    >
                      Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={(node) => {
                        fields.current.email = node
                      }}
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      placeholder="you@example.com"
                      value={values.email}
                      onChange={update('email')}
                      onBlur={blur('email')}
                      aria-required="true"
                      aria-invalid={Boolean(showError('email'))}
                      aria-describedby={showError('email') ? 'contact-email-error' : undefined}
                      className={`mt-2.5 ${underline('email')}`}
                    />
                    {showError('email') ? (
                      <p id="contact-email-error" role="alert" className="mt-2 text-[11.5px] text-error">
                        {showError('email')}
                      </p>
                    ) : null}
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="contact-topic"
                      className="block text-[10px] uppercase tracking-[0.24em] text-taupe-dark"
                    >
                      Topic <span aria-hidden="true">*</span>
                    </label>
                    <div className="relative mt-2.5">
                      <select
                        ref={(node) => {
                          fields.current.topic = node
                        }}
                        id="contact-topic"
                        name="topic"
                        value={values.topic}
                        onChange={update('topic')}
                        onBlur={blur('topic')}
                        aria-required="true"
                        aria-invalid={Boolean(showError('topic'))}
                        aria-describedby={showError('topic') ? 'contact-topic-error' : undefined}
                        className={`${underline('topic')} cursor-pointer pr-8 ${values.topic ? '' : 'text-taupe/70'}`}
                      >
                        <option value="">Select a topic</option>
                        {TOPICS.map((topic) => (
                          <option key={topic} value={topic} className="text-charcoal">
                            {topic}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2 text-taupe" />
                    </div>
                    {showError('topic') ? (
                      <p id="contact-topic-error" role="alert" className="mt-2 text-[11.5px] text-error">
                        {showError('topic')}
                      </p>
                    ) : null}
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-[10px] uppercase tracking-[0.24em] text-taupe-dark"
                    >
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <textarea
                      ref={(node) => {
                        fields.current.message = node
                      }}
                      id="contact-message"
                      name="message"
                      rows={5}
                      placeholder="Tell us what you're looking for — a piece, a size, a date…"
                      value={values.message}
                      onChange={update('message')}
                      onBlur={blur('message')}
                      aria-required="true"
                      aria-invalid={Boolean(showError('message'))}
                      aria-describedby={showError('message') ? 'contact-message-error' : 'contact-message-hint'}
                      className={`mt-2.5 w-full resize-y border bg-ivory-soft p-4 text-[15px] leading-relaxed text-charcoal outline-none transition-colors placeholder:text-taupe/55 focus:border-charcoal ${
                        showError('message') ? 'border-error' : 'border-charcoal/20'
                      }`}
                    />
                    {showError('message') ? (
                      <p id="contact-message-error" role="alert" className="mt-2 text-[11.5px] text-error">
                        {showError('message')}
                      </p>
                    ) : (
                      <p id="contact-message-hint" className="mt-2 text-[11px] text-taupe">
                        We only use your details to reply to this enquiry.
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="group inline-flex h-13 items-center justify-center gap-3 bg-charcoal px-8 text-[11px] uppercase tracking-[0.24em] text-ivory transition-colors duration-300 hover:bg-charcoal-soft disabled:cursor-wait disabled:opacity-70"
                  >
                    {status === 'sending' ? 'Sending…' : 'Send enquiry'}
                    {status === 'sending' ? null : (
                      <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
                    )}
                  </button>
                  <p className="text-[11px] leading-relaxed text-taupe">
                    Concept demo form — submissions are not sent or stored.
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
