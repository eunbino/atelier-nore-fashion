import { useState } from 'react'
import { site, whatsappLink } from '../data/site.js'
import { useToast } from './Toast.jsx'
import { ArrowUpRight } from './Icons.jsx'

const COLLECTION_LINKS = [
  { label: 'All pieces', href: '#collection' },
  { label: 'Women', href: '#collection' },
  { label: 'Men', href: '#collection' },
  { label: 'Essentials', href: '#collection' }
]

const STUDIO_LINKS = [
  { label: 'The Atelier', href: '#atelier' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Enquiries', href: '#contact' }
]

export default function Footer() {
  const { toast } = useToast()
  const [email, setEmail] = useState('')

  const handleSubscribe = (event) => {
    event.preventDefault()
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())
    if (!valid) {
      toast('Please enter a valid email address.')
      return
    }
    toast(`Thank you — ${email.trim()} is on the list. Demo only: no email will be sent.`)
    setEmail('')
  }

  return (
    <footer className="bg-charcoal text-ivory">
      <div className="mx-auto max-w-[1440px] px-5 pb-10 pt-20 md:px-10 md:pt-24">
        <div className="grid gap-12 border-b border-ivory/15 pb-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <p className="font-display text-[30px] font-medium leading-none tracking-[0.18em]">
              {site.wordmark}
            </p>
            <p className="mt-5 max-w-xs text-[13px] leading-[1.8] text-ivory/60">
              Quiet forms, considered cloth. An independent studio working between Lisbon and Copenhagen.
            </p>

            <form onSubmit={handleSubscribe} noValidate className="mt-9 max-w-sm">
              <label htmlFor="newsletter-email" className="text-[9.5px] uppercase tracking-[0.24em] text-ivory/50">
                Join the list — one letter per season
              </label>
              <div className="mt-3 flex items-center border-b border-ivory/30 transition-colors focus-within:border-ivory">
                <input
                  id="newsletter-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent py-3 text-[13.5px] text-ivory outline-none placeholder:text-ivory/40"
                />
                <button
                  type="submit"
                  className="shrink-0 py-3 pl-4 text-[10px] uppercase tracking-[0.24em] text-ivory/80 transition-colors hover:text-ivory"
                >
                  Join
                </button>
              </div>
            </form>
          </div>

          <nav aria-label="Collection" className="lg:col-span-2 lg:col-start-7">
            <p className="text-[9.5px] uppercase tracking-[0.24em] text-ivory/45">Collection</p>
            <ul className="mt-5 space-y-3 text-[13px] text-ivory/75">
              {COLLECTION_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="link-underline pb-0.5 transition-colors hover:text-ivory">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Studio" className="lg:col-span-2">
            <p className="text-[9.5px] uppercase tracking-[0.24em] text-ivory/45">Studio</p>
            <ul className="mt-5 space-y-3 text-[13px] text-ivory/75">
              {STUDIO_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="link-underline pb-0.5 transition-colors hover:text-ivory">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Follow" className="lg:col-span-2">
            <p className="text-[9.5px] uppercase tracking-[0.24em] text-ivory/45">Follow</p>
            <ul className="mt-5 space-y-3 text-[13px] text-ivory/75">
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-ivory"
                >
                  Instagram <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={site.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-ivory"
                >
                  Pinterest <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-ivory"
                >
                  WhatsApp <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-ivory"
                >
                  Email <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-[10.5px] text-ivory/45 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Atelier Nore. All rights reserved.</p>
          <p className="uppercase tracking-[0.24em] text-ivory/60">Concept Demo · Built for Showcase</p>
        </div>
        <p className="mt-5 max-w-3xl text-[11px] leading-[1.8] text-ivory/40">{site.demoNotice}</p>
      </div>
    </footer>
  )
}
