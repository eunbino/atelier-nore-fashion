/**
 * Product catalogue — single source of truth for the collection grid,
 * quick-view, bag and WhatsApp product enquiries.
 *
 * To swap in a real catalogue, edit the objects below (or import them from a
 * CMS / JSON file with the same shape). Images live in /public/images.
 *
 * Fields
 *  id          unique slug
 *  name        product title
 *  category    'women' | 'men' | 'essentials'
 *  price       number, USD
 *  color       colour name shown under the card
 *  colorHex    swatch colour
 *  badge       optional label ('New', 'Signature', 'Last pieces' …)
 *  sizes       array of size labels
 *  soldOut     optional array of sizes that are unavailable
 *  description 1–2 sentence story for the quick-view
 *  fabric      composition
 *  care        care instructions
 *  fit         fit / measurements note
 *  image       path under /public
 *  alt         descriptive alt text
 */
export const categories = [
  { id: 'all', label: 'All' },
  { id: 'women', label: 'Women' },
  { id: 'men', label: 'Men' },
  { id: 'essentials', label: 'Essentials' }
]

export const categoryLabel = {
  women: 'Women',
  men: 'Men',
  essentials: 'Essentials'
}

export const products = [
  /* ───────────────────────── Women ───────────────────────── */
  {
    id: 'draped-wool-coat',
    name: 'The Draped Wool Coat',
    category: 'women',
    price: 680,
    color: 'Oat',
    colorHex: '#B9A386',
    badge: 'Signature',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    soldOut: ['XS'],
    description:
      'A softly belted wrap coat cut from double-faced wool with a relaxed shoulder and a long, sweeping line. The self-tie waist gives an unhurried silhouette that falls just below the calf.',
    fabric: '72% virgin wool, 28% alpaca — woven in Biella, Italy. Unlined double-face construction, hand-finished edges.',
    care: 'Dry clean only. Store on a padded hanger, away from direct sunlight, and brush lightly after wear.',
    fit: 'Relaxed fit — true to size. Model is 178 cm and wears a size S. Falls to mid-calf.',
    image: 'images/p-draped-wool-coat.webp',
    alt: 'Model wearing The Draped Wool Coat in oat, softly belted at the waist against a warm ivory plaster wall'
  },
  {
    id: 'silk-column-dress',
    name: 'The Silk Column Dress',
    category: 'women',
    price: 340,
    color: 'Ecru',
    colorHex: '#E9E1D2',
    badge: 'New',
    sizes: ['XS', 'S', 'M', 'L'],
    soldOut: [],
    description:
      'A sleeveless, floor-length column in heavyweight silk crêpe that skims the body without clinging. A clean boat neckline and bias-cut finish give it a quiet, elongated line.',
    fabric: '100% mulberry silk crêpe, 19 momme — woven in Suzhou, China.',
    care: 'Dry clean, or hand wash cold with silk detergent. Dry flat in shade. Warm iron on reverse.',
    fit: 'Fitted through the body — true to size. Model is 176 cm and wears a size S.',
    image: 'images/p-silk-column-dress.webp',
    alt: 'Model in a sleeveless floor-length ecru silk column dress standing beside a tall window'
  },
  {
    id: 'pleated-wide-leg-trouser',
    name: 'The Pleated Wide-Leg Trouser',
    category: 'women',
    price: 220,
    color: 'Stone',
    colorHex: '#A99D8C',
    badge: null,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    soldOut: [],
    description:
      'Tailored in a fluid wool blend with a high waist, a single deep pleat and a wide leg that breaks softly over the shoe. A quiet anchor for the season’s knits and shirts.',
    fabric: '64% wool, 34% viscose, 2% elastane — mid-weight twill with a dry hand.',
    care: 'Dry clean recommended. Gentle hand wash cold if needed; hang to dry and steam lightly.',
    fit: 'High-waisted, relaxed leg — true to size. Model is 176 cm and wears a size S.',
    image: 'images/p-pleated-wide-leg-trouser.webp',
    alt: 'Model wearing the Pleated Wide-Leg Trouser in stone with an ivory sleeveless knit and slim leather belt'
  },
  {
    id: 'ribbed-merino-knit',
    name: 'The Ribbed Merino Knit',
    category: 'women',
    price: 210,
    color: 'Taupe',
    colorHex: '#8C7F70',
    badge: null,
    sizes: ['XS', 'S', 'M', 'L'],
    soldOut: ['L'],
    description:
      'A fine-gauge ribbed crewneck knitted from extra-fine merino with a relaxed dropped shoulder and a slightly cropped body. Soft enough for bare skin, refined enough for tailoring.',
    fabric: '100% extra-fine merino wool, 18.5 micron — mulesing-free, from a family mill in Biella.',
    care: 'Hand wash cold with wool detergent. Reshape and dry flat. Do not tumble dry or wring.',
    fit: 'Relaxed fit with a slightly cropped length — true to size. Model is 176 cm and wears a size S.',
    image: 'images/p-ribbed-merino-knit.webp',
    alt: 'Model wearing the Ribbed Merino Knit in taupe, shown from the waist up in soft window light'
  },

  /* ───────────────────────── Men ───────────────────────── */
  {
    id: 'double-faced-overcoat',
    name: 'The Double-Faced Overcoat',
    category: 'men',
    price: 740,
    color: 'Charcoal',
    colorHex: '#3A3733',
    badge: 'Signature',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: ['XL'],
    description:
      'A long double-breasted overcoat in double-faced wool-cashmere, hand-finished along every edge. Cut with a generous lapel and a softly structured shoulder — equally at home over a turtleneck or a suit.',
    fabric: '85% virgin wool, 15% cashmere — double-faced, woven in Yorkshire, England.',
    care: 'Dry clean only. Rest on a broad hanger between wears and brush with a garment brush.',
    fit: 'Relaxed cut — true to size. Model is 185 cm and wears a size M. Falls below the knee.',
    image: 'images/p-double-faced-overcoat.webp',
    alt: 'Model wearing The Double-Faced Overcoat in charcoal over an ivory turtleneck and dark trousers'
  },
  {
    id: 'cotton-linen-overshirt',
    name: 'The Cotton-Linen Overshirt',
    category: 'men',
    price: 180,
    color: 'Sand',
    colorHex: '#C9B89E',
    badge: null,
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: [],
    description:
      'A softly structured overshirt in a breathable cotton-linen weave with a camp collar and concealed placket. Wears open as a light jacket or buttoned as a shirt.',
    fabric: '55% linen, 45% organic cotton — garment-washed for a soft, lived-in handle.',
    care: 'Machine wash cold on a gentle cycle. Line dry in shade. Warm iron while slightly damp.',
    fit: 'Relaxed fit — true to size. Model is 185 cm and wears a size M.',
    image: 'images/p-cotton-linen-overshirt.webp',
    alt: 'Model wearing the Cotton-Linen Overshirt in sand, open over an ivory crewneck tee with charcoal trousers'
  },
  {
    id: 'relaxed-pleated-trouser',
    name: 'The Relaxed Pleated Trouser',
    category: 'men',
    price: 230,
    color: 'Deep Taupe',
    colorHex: '#6E6257',
    badge: null,
    sizes: ['30', '32', '34', '36'],
    soldOut: ['30'],
    description:
      'Single-pleat trousers in a dry wool twill with room through the thigh and a clean, tapered break. Pressed sharp at the front, soft in the hand.',
    fabric: '70% wool, 30% recycled polyester — woven in Portugal from Italian yarn.',
    care: 'Dry clean recommended. Gentle wash cold on a wool cycle; hang to dry.',
    fit: 'Relaxed through the leg, true to waist size. Model is 185 cm and wears a 32.',
    image: 'images/p-relaxed-pleated-trouser.webp',
    alt: 'Model wearing The Relaxed Pleated Trouser in deep taupe with a crisp ivory poplin shirt'
  },
  {
    id: 'fine-gauge-merino-crewneck',
    name: 'The Fine-Gauge Merino Crewneck',
    category: 'men',
    price: 195,
    color: 'Oatmeal',
    colorHex: '#B7A892',
    badge: 'New',
    sizes: ['S', 'M', 'L', 'XL'],
    soldOut: [],
    description:
      'A featherweight crewneck knitted in extra-fine merino, with a clean set-in neckline that layers neatly under tailoring without adding bulk.',
    fabric: '100% extra-fine merino wool, 19.5 micron — fully fashioned, knitted in Portugal.',
    care: 'Hand wash cold with wool detergent. Dry flat, away from heat. Fold, do not hang.',
    fit: 'Regular fit — true to size. Model is 185 cm and wears a size M.',
    image: 'images/p-fine-gauge-merino-crewneck.webp',
    alt: 'Model wearing The Fine-Gauge Merino Crewneck in oatmeal, shown from the waist up'
  },

  /* ─────────────────────── Essentials ─────────────────────── */
  {
    id: 'heavyweight-cotton-tee',
    name: 'The Heavyweight Cotton Tee',
    category: 'essentials',
    price: 75,
    color: 'Ivory',
    colorHex: '#EFE9DC',
    badge: null,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    soldOut: [],
    description:
      'A 280 gsm organic cotton tee with a ribbed crew neck and a boxy drop-shoulder cut that holds its shape wash after wash. The first layer of every outfit.',
    fabric: '100% GOTS-certified organic cotton jersey, 280 gsm — pre-shrunk, knitted in Porto.',
    care: 'Machine wash cold with like colours. Tumble dry low or line dry. Warm iron.',
    fit: 'Relaxed, boxy fit — true to size. Model is 176 cm and wears a size M.',
    image: 'images/p-heavyweight-cotton-tee.webp',
    alt: 'Neatly folded stack of heavyweight organic cotton t-shirts in ivory and oat on a pale oak bench'
  },
  {
    id: 'cashmere-wool-scarf',
    name: 'The Cashmere-Wool Scarf',
    category: 'essentials',
    price: 140,
    color: 'Taupe',
    colorHex: '#8C7F70',
    badge: null,
    sizes: ['One size'],
    soldOut: [],
    description:
      'A generously long scarf woven from a brushed cashmere-wool blend and finished with hand-knotted fringing. Light enough for early autumn, warm enough for the depth of winter.',
    fabric: '70% wool, 30% cashmere — brushed finish, hand-finished fringe.',
    care: 'Dry clean or hand wash cold. Dry flat away from direct heat. Store folded with cedar.',
    fit: '200 × 45 cm. One size.',
    image: 'images/p-cashmere-wool-scarf.webp',
    alt: 'Cashmere-wool scarf in taupe draped over a pale oak stool beside a folded cream throw'
  },
  {
    id: 'structured-leather-tote',
    name: 'The Structured Leather Tote',
    category: 'essentials',
    price: 320,
    color: 'Taupe',
    colorHex: '#9B8B77',
    badge: 'Last pieces',
    sizes: ['One size'],
    soldOut: [],
    description:
      'A clean-lined everyday tote in vegetable-tanned Italian leather with a suede interior, hidden magnetic closure and a detachable zip pouch. Carries a 14-inch laptop and the rest of a working day.',
    fabric: 'Vegetable-tanned full-grain leather, suede-lined interior, solid brass hardware.',
    care: 'Wipe with a soft dry cloth. Condition twice a year with a neutral leather balm.',
    fit: '36 × 30 × 12 cm. Handle drop 24 cm. One size.',
    image: 'images/p-structured-leather-tote.webp',
    alt: 'Structured taupe leather tote standing on a pale concrete plinth beside a folded cashmere scarf'
  },
  {
    id: 'crisp-poplin-shirt',
    name: 'The Crisp Poplin Shirt',
    category: 'essentials',
    price: 150,
    color: 'White',
    colorHex: '#F5F2EC',
    badge: null,
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    soldOut: ['XS'],
    description:
      'An everyday shirt in compact cotton poplin with a pointed collar, corozo buttons and a gently curved hem. Cut slim enough to wear alone, easy enough to layer.',
    fabric: '100% long-staple cotton poplin, 120 gsm — woven in Portugal.',
    care: 'Machine wash cold. Hang dry. Warm iron while slightly damp for a crisp finish.',
    fit: 'Regular fit — true to size. Model is 178 cm and wears a size M.',
    image: 'images/p-crisp-poplin-shirt.webp',
    alt: 'Crisp ivory cotton poplin shirt on a slender pale oak hanger against a warm plaster wall'
  }
]

/** Quick lookup by id. */
export const productById = (id) => products.find((p) => p.id === id)
