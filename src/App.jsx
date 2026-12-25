import { useCallback, useState } from 'react'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Collection from './components/Collection.jsx'
import Lookbook from './components/Lookbook.jsx'
import Atelier from './components/Atelier.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import QuickView from './components/QuickView.jsx'
import BagDrawer from './components/BagDrawer.jsx'
import WhatsAppFloat from './components/WhatsAppFloat.jsx'
import { ToastProvider, useToast } from './components/Toast.jsx'
import { scrollToId, useLockBodyScroll } from './hooks/useUi.js'
import { money } from './data/site.js'

const lineKey = (item) => `${item.id}::${item.size}`

function Storefront() {
  const { toast } = useToast()

  const [quickView, setQuickView] = useState(null)
  const [bagOpen, setBagOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [bag, setBag] = useState([]) // [{ id, size, qty }]
  const [prefill, setPrefill] = useState(null)

  const anyOverlay = Boolean(quickView) || bagOpen || menuOpen
  useLockBodyScroll(anyOverlay)

  const bagCount = bag.reduce((total, item) => total + item.qty, 0)

  const closeQuickView = useCallback(() => setQuickView(null), [])
  const closeBag = useCallback(() => setBagOpen(false), [])

  const openBag = useCallback(() => {
    setMenuOpen(false)
    setBagOpen(true)
  }, [])

  const addToBag = useCallback(
    (product, size) => {
      setBag((items) => {
        const key = `${product.id}::${size}`
        const exists = items.some((item) => lineKey(item) === key)
        if (exists) {
          return items.map((item) =>
            lineKey(item) === key ? { ...item, qty: Math.min(item.qty + 1, 9) } : item
          )
        }
        return [...items, { id: product.id, size, qty: 1 }]
      })
      toast(`Added to bag — ${product.name} (${size})`, {
        action: {
          label: 'View bag',
          onClick: () => {
            setQuickView(null)
            setBagOpen(true)
          }
        }
      })
    },
    [toast]
  )

  const updateQty = useCallback((key, delta) => {
    setBag((items) =>
      items
        .map((item) => (lineKey(item) === key ? { ...item, qty: Math.min(Math.max(item.qty + delta, 0), 9) } : item))
        .filter((item) => item.qty > 0)
    )
  }, [])

  const removeItem = useCallback((key) => {
    setBag((items) => items.filter((item) => lineKey(item) !== key))
  }, [])

  const handleBagEnquiry = useCallback(
    (lines, subtotal) => {
      const list = lines
        .map(
          (line) =>
            `• ${line.product.name} — ${line.product.color}, size ${line.size} × ${line.qty} — ${money(
              line.product.price * line.qty
            )}`
        )
        .join('\n')
      const message =
        `Hello Atelier Nore,\n\nI'd like to enquire about the following pieces from the ${'SS27'} collection:\n` +
        `${list}\n\nSubtotal: ${money(subtotal)}\n\n` +
        'Could you let me know about availability, shipping and how to order?'
      setPrefill({ message, topic: 'Order enquiry', ts: Date.now() })
      setBagOpen(false)
      window.setTimeout(() => scrollToId('contact'), 90)
      toast('Your bag has been added to the enquiry form — review it and send when ready. (Demo)')
    },
    [toast]
  )

  const handleExplore = useCallback(() => {
    setBagOpen(false)
    window.setTimeout(() => scrollToId('collection'), 90)
  }, [])

  return (
    <div className="relative min-h-screen bg-ivory">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-charcoal focus:px-4 focus:py-2.5 focus:text-[11px] focus:uppercase focus:tracking-[0.2em] focus:text-ivory"
      >
        Skip to content
      </a>

      <Header bagCount={bagCount} onOpenBag={openBag} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main id="main">
        <Hero />
        <Marquee />
        <Collection onQuickView={setQuickView} />
        <Lookbook />
        <Atelier />
        <Contact prefill={prefill} />
      </main>

      <Footer />

      {!anyOverlay ? <WhatsAppFloat /> : null}

      {quickView ? (
        <QuickView key={`${quickView.id}-${quickView.sizes.length}`} product={quickView} onClose={closeQuickView} onAddToBag={addToBag} />
      ) : null}

      {bagOpen ? (
        <BagDrawer
          items={bag}
          onClose={closeBag}
          onUpdateQty={updateQty}
          onRemove={removeItem}
          onEnquiry={handleBagEnquiry}
          onExplore={handleExplore}
        />
      ) : null}
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <Storefront />
    </ToastProvider>
  )
}
