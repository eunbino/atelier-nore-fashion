/**
 * Site-wide content & contact settings.
 * Swap these values for the client's real details before going live.
 */
export const site = {
  brand: 'Atelier Nore',
  wordmark: 'ATELIER NORE',
  tagline: 'Quiet forms, considered cloth.',
  season: 'Spring / Summer 2027',
  collectionName: 'The Quiet Line',
  baseUrl: 'https://eunbino.github.io/atelier-nore-fashion/',

  // Contact (fictional demo details)
  email: 'hello@ateliernore.com',
  phoneDisplay: '+1 (555) 014-0287',
  whatsappNumber: '15550140287',
  whatsappMessage:
    "Hello Atelier Nore — I'm browsing the SS27 collection and would like a hand with sizing or an order.",
  addressLines: ['Rua da Rosa 148', '1200-385 Lisbon, Portugal'],
  hours: 'Monday – Friday, 10:00 – 18:00 WET',

  // Social
  instagram: 'https://www.instagram.com/ateliernore/',
  pinterest: 'https://www.pinterest.com/ateliernore/',

  demoNotice:
    'Concept demo — Atelier Nore is a fictional brand created to showcase web design and front-end development. ' +
    'Products, prices, models, reviews and contact details are illustrative; no payments are processed and no enquiries are sent or stored.'
}

/** Build a WhatsApp deep link with a prefilled message. */
export function whatsappLink(message = site.whatsappMessage) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/** Resolve a file in /public against Vite's base path. */
export function asset(path) {
  return `${import.meta.env.BASE_URL}${String(path).replace(/^\//, '')}`
}

export const money = (value) => `$${Number(value).toLocaleString('en-US')}`
