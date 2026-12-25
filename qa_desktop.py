#!/usr/bin/env python3
"""Visual + interaction QA for the Atelier Nore showcase (local preview of dist/).

    npm run build
    pip install playwright && playwright install chromium
    python qa_desktop.py            # writes screenshots to shots/ and a JSON report to stdout

Set CHROME_PATH to use a specific Chromium binary, PORT to change the preview port.
"""
import json, os, subprocess, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent
DIST = ROOT / 'dist'
PREVIEW = ROOT / '.preview'
LINK = PREVIEW / 'atelier-nore-fashion'
OUT = ROOT / 'shots'
OUT.mkdir(exist_ok=True)
PREVIEW.mkdir(exist_ok=True)
if not LINK.exists():
    LINK.symlink_to('../dist')

CHROME = os.environ.get('CHROME_PATH') or None
PORT = int(os.environ.get('PORT', '8155'))
URL = f'http://127.0.0.1:{PORT}/atelier-nore-fashion/'

srv = subprocess.Popen([sys.executable, '-m', 'http.server', str(PORT), '--bind', '127.0.0.1'],
                       cwd=str(PREVIEW), stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1.0)

report = {'errors': [], 'failed_requests': [], 'checks': {}}

def full_scroll(pg, step=650, pause=180):
    """Scroll through the page to trigger IntersectionObserver reveals."""
    height = pg.evaluate("document.documentElement.scrollHeight")
    y = 0
    while y < height:
        pg.evaluate("(y) => window.scrollTo(0, y)", y)
        pg.wait_for_timeout(pause)
        y += step
        height = pg.evaluate("document.documentElement.scrollHeight")
    pg.wait_for_timeout(400)

try:
    with sync_playwright() as p:
        launch = {'executable_path': CHROME} if CHROME else {}
        browser = p.chromium.launch(**launch)
        ctx = browser.new_context(viewport={'width': 1440, 'height': 900}, device_scale_factor=1)
        pg = ctx.new_page()
        pg.on('pageerror', lambda e: report['errors'].append('pageerror: ' + str(e)))
        pg.on('console', lambda m: report['errors'].append('console: ' + m.text) if m.type == 'error' else None)
        pg.on('requestfailed', lambda r: report['failed_requests'].append(r.url + ' :: ' + str(r.failure)))
        pg.on('response', lambda r: report['failed_requests'].append(f'{r.status} {r.url}') if r.status >= 400 else None)

        pg.goto(URL, wait_until='networkidle')
        pg.wait_for_timeout(1500)

        # ── Meta / SEO
        report['checks']['title'] = pg.title()
        report['checks']['meta'] = pg.evaluate("""() => ({
            desc: document.querySelector('meta[name=description]')?.content?.slice(0,80),
            ogImage: document.querySelector('meta[property="og:image"]')?.content,
            canonical: document.querySelector('link[rel=canonical]')?.href,
            jsonld: !!document.querySelector('script[type="application/ld+json"]'),
            h1: [...document.querySelectorAll('h1')].map(h => h.innerText.replace(/\\n/g,' ')),
            sections: [...document.querySelectorAll('section[id]')].map(s => s.id)
        })""")

        # ── Fonts + images
        report['checks']['fonts'] = pg.evaluate("""() => ({
            cormorant: document.fonts.check("300 40px 'Cormorant Garamond'"),
            inter: document.fonts.check("400 15px 'Inter Variable'"),
            loaded: [...document.fonts].filter(f => f.status==='loaded').map(f => f.family).filter((v,i,a)=>a.indexOf(v)===i)
        })""")
        pg.wait_for_timeout(500)
        report['checks']['images_broken'] = pg.evaluate("""() => [...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src)""")

        # ── Desktop hero screenshot
        pg.screenshot(path=str(OUT / 'desktop-hero.png'))

        # ── Scroll through to trigger reveals, then full page
        full_scroll(pg)
        pg.evaluate("window.scrollTo(0,0)")
        pg.wait_for_timeout(600)
        pg.screenshot(path=str(OUT / 'desktop-full.png'), full_page=True)

        # Overflow check desktop
        report['checks']['overflow_1440'] = pg.evaluate("() => ({sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth})")

        # ── Collection section + filter tabs
        pg.evaluate("document.getElementById('collection').scrollIntoView()")
        pg.wait_for_timeout(900)
        pg.screenshot(path=str(OUT / 'desktop-collection.png'))

        counts = {}
        for cid in ['all', 'women', 'men', 'essentials']:
            pg.click(f'#tab-{cid}')
            pg.wait_for_timeout(500)
            counts[cid] = pg.eval_on_selector_all('#collection-grid article', 'els => els.length')
        report['checks']['filter_counts'] = counts
        pg.click('#tab-women')
        pg.wait_for_timeout(700)
        pg.screenshot(path=str(OUT / 'desktop-collection-women.png'))

        # ── Quick view modal
        pg.click('#collection-grid article:first-child button')
        pg.wait_for_timeout(900)
        report['checks']['modal_open'] = pg.eval_on_selector('[role=dialog][aria-labelledby=quickview-title]', 'el => !!el')
        report['checks']['modal_title'] = pg.inner_text('#quickview-title')
        pg.screenshot(path=str(OUT / 'desktop-modal.png'))

        # add to bag without size → error
        pg.click('[aria-labelledby=quickview-title] button:has-text("Add to bag")')
        pg.wait_for_timeout(250)
        report['checks']['size_error'] = pg.inner_text('#size-error') if pg.query_selector('#size-error') else None
        pg.screenshot(path=str(OUT / 'desktop-modal-size-error.png'))

        # pick size M and add
        pg.click('[role=dialog] button[aria-label="Size M"]')
        pg.wait_for_timeout(200)
        pg.click('[aria-labelledby=quickview-title] button:has-text("Add to bag")')
        pg.wait_for_timeout(600)
        report['checks']['toast_after_add'] = pg.eval_on_selector_all('[role=status]', 'els => els.map(e => e.innerText)')
        pg.screenshot(path=str(OUT / 'desktop-modal-added.png'))

        # View bag from toast
        pg.click('[role=status] button:has-text("View bag")')
        pg.wait_for_timeout(900)
        report['checks']['bag_title'] = pg.inner_text('#bag-title')
        pg.screenshot(path=str(OUT / 'desktop-bag.png'))

        # add second item quickly? go back to grid, open another product & add
        pg.keyboard.press('Escape')
        pg.wait_for_timeout(500)
        pg.click('#tab-all')
        pg.wait_for_timeout(600)
        pg.click('#collection-grid article:nth-child(3) button')
        pg.wait_for_timeout(700)
        pg.click('[role=dialog] button[aria-label="Size S"]')
        pg.click('[aria-labelledby=quickview-title] button:has-text("Add to bag")')
        pg.wait_for_timeout(500)
        pg.keyboard.press('Escape')
        pg.wait_for_timeout(500)

        # open bag, send bag as enquiry
        pg.click('header button:has-text("Bag")')
        pg.wait_for_timeout(800)
        report['checks']['bag_after_2'] = pg.inner_text('#bag-title')
        pg.screenshot(path=str(OUT / 'desktop-bag-2.png'))
        pg.click('aside button:has-text("Send bag as an enquiry")')
        pg.wait_for_timeout(1600)
        report['checks']['prefill_topic'] = pg.eval_on_selector('#contact-topic', 'el => el.value')
        report['checks']['prefill_msg'] = pg.eval_on_selector('#contact-message', 'el => el.value')[:220]
        pg.screenshot(path=str(OUT / 'desktop-contact-prefilled.png'))

        # fill name/email and submit
        pg.fill('#contact-name', 'Ada Lovelace')
        pg.fill('#contact-email', 'ada@example.com')
        pg.click('#contact button[type=submit]')
        pg.wait_for_timeout(1300)
        report['checks']['contact_success'] = pg.eval_on_selector('#contact [role=status]', 'el => el.innerText') if pg.query_selector('#contact [role=status]') else None
        report['checks']['toast_after_contact'] = pg.eval_on_selector_all('[role=status]', 'els => els.map(e => e.innerText)')
        pg.screenshot(path=str(OUT / 'desktop-contact-sent.png'))

        # validation errors
        pg.click('#contact button[type=submit]')
        pg.wait_for_timeout(400)
        report['checks']['validation_errors'] = pg.eval_on_selector_all('#contact [role=alert]', 'els => els.map(e => e.innerText)')
        pg.screenshot(path=str(OUT / 'desktop-contact-errors.png'))

        # WhatsApp float + links
        report['checks']['whatsapp_links'] = pg.eval_on_selector_all('a[href*="wa.me"]', 'els => els.length')
        report['checks']['first_wa_href'] = pg.eval_on_selector('a[href*="wa.me"]', 'el => el.href')[:140]

        ctx.close()

        # ── Tablet 768
        ctx2 = browser.new_context(viewport={'width': 768, 'height': 1024})
        pg2 = ctx2.new_page()
        pg2.on('pageerror', lambda e: report['errors'].append('tablet pageerror: ' + str(e)))
        pg2.goto(URL, wait_until='networkidle'); pg2.wait_for_timeout(1200)
        report['checks']['overflow_768'] = pg2.evaluate("() => ({sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth})")
        full_scroll(pg2)
        pg2.evaluate("window.scrollTo(0,0)"); pg2.wait_for_timeout(500)
        pg2.screenshot(path=str(OUT / 'tablet-full.png'), full_page=True)
        ctx2.close()

        # ── Mobile 390
        ctx3 = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
        pg3 = ctx3.new_page()
        pg3.on('pageerror', lambda e: report['errors'].append('mobile pageerror: ' + str(e)))
        pg3.on('console', lambda m: report['errors'].append('mobile console: ' + m.text) if m.type == 'error' else None)
        pg3.goto(URL, wait_until='networkidle'); pg3.wait_for_timeout(1500)
        report['checks']['overflow_390'] = pg3.evaluate("() => ({sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth})")
        pg3.screenshot(path=str(OUT / 'mobile-hero.png'))

        # mobile menu
        pg3.click('button[aria-label="Open menu"]')
        pg3.wait_for_timeout(700)
        pg3.screenshot(path=str(OUT / 'mobile-menu.png'))
        pg3.click('#mobile-menu a[href="#collection"]')
        pg3.wait_for_timeout(1400)
        report['checks']['mobile_nav_scrolled'] = pg3.evaluate("() => Math.round(window.scrollY)")

        # mobile collection
        pg3.wait_for_timeout(800)
        pg3.screenshot(path=str(OUT / 'mobile-collection.png'))

        # mobile quick view
        pg3.click('#collection-grid article:first-child button')
        pg3.wait_for_timeout(900)
        pg3.screenshot(path=str(OUT / 'mobile-modal.png'))
        # scroll inside modal panel (sheets scroll as one column on mobile)
        pg3.evaluate("""() => { const el = document.querySelector('[aria-labelledby=quickview-title] > div[tabindex]'); if (el) el.scrollTop = 560; }""")
        pg3.wait_for_timeout(500)
        pg3.screenshot(path=str(OUT / 'mobile-modal-2.png'))

        # mobile bag drawer
        pg3.keyboard.press('Escape')
        pg3.wait_for_timeout(500)
        pg3.locator('button[aria-label^="Open shopping bag"]:visible').click()
        pg3.wait_for_timeout(800)
        pg3.screenshot(path=str(OUT / 'mobile-bag-empty.png'))

        ctx3.close()
        browser.close()

finally:
    srv.terminate()

print(json.dumps(report, indent=2, ensure_ascii=False))
