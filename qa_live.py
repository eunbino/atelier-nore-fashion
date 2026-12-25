#!/usr/bin/env python3
"""Live-site verification for the deployed Atelier Nore demo (GitHub Pages).

    python qa_live.py

Checks HTTP status of the page and every asset the page requests, runs the main
interactions at desktop and mobile sizes, and saves screenshots to shots/live-*.png.
"""
import json, os, time, urllib.request
from pathlib import Path
from playwright.sync_api import sync_playwright

URL = os.environ.get('LIVE_URL', 'https://eunbino.github.io/atelier-nore-fashion/')
ROOT = Path(__file__).resolve().parent
OUT = ROOT / 'shots'
OUT.mkdir(exist_ok=True)
CHROME = os.environ.get('CHROME_PATH') or None

report = {'url': URL, 'errors': [], 'failed': [], 'responses': {}, 'checks': {}}

# Static assets that should all answer 200
for path in ['', 'og-image.jpg', 'favicon.svg', 'robots.txt', 'sitemap.xml',
             'images/hero.webp', 'images/p-draped-wool-coat.webp', 'images/lookbook.webp']:
    try:
        req = urllib.request.Request(URL + path, method='GET')
        with urllib.request.urlopen(req, timeout=30) as r:
            report['responses'][path or '(page)'] = r.status
    except Exception as exc:  # noqa
        report['responses'][path or '(page)'] = str(exc)

with sync_playwright() as p:
    launch = {'executable_path': CHROME} if CHROME else {}
    browser = p.chromium.launch(**launch)

    # ── Desktop
    ctx = browser.new_context(viewport={'width': 1440, 'height': 900})
    pg = ctx.new_page()
    pg.on('pageerror', lambda e: report['errors'].append('pageerror: ' + str(e)))
    pg.on('console', lambda m: report['errors'].append('console: ' + m.text) if m.type == 'error' else None)
    pg.on('requestfailed', lambda r: report['failed'].append(r.url + ' :: ' + str(r.failure)))
    pg.on('response', lambda r: report['failed'].append(f'{r.status} {r.url}') if r.status >= 400 else None)

    resp = pg.goto(URL, wait_until='networkidle')
    report['checks']['main_status'] = resp.status
    pg.wait_for_timeout(1500)
    report['checks']['title'] = pg.title()
    report['checks']['h1'] = pg.inner_text('h1').replace('\n', ' ')
    report['checks']['fonts'] = pg.evaluate("() => [document.fonts.check(\"300 40px 'Cormorant Garamond'\"), document.fonts.check(\"400 15px 'Inter Variable'\")]")
    report['checks']['hero_img_ok'] = pg.eval_on_selector('#top img', 'el => el.complete && el.naturalWidth > 0')
    pg.screenshot(path=str(OUT / 'live-desktop-hero.png'))

    # scroll through to load lazy images
    h = pg.evaluate('document.documentElement.scrollHeight'); y = 0
    while y < h:
        pg.evaluate('(y) => window.scrollTo(0, y)', y); pg.wait_for_timeout(180); y += 650
        h = pg.evaluate('document.documentElement.scrollHeight')
    pg.wait_for_timeout(600)
    report['checks']['images_total'] = pg.evaluate('document.images.length')
    report['checks']['images_broken'] = pg.evaluate("[...document.images].filter(i => !i.complete || i.naturalWidth === 0).map(i => i.src)")

    # collection filter → women → quick view → add to bag → bag → enquiry prefill → submit
    pg.evaluate("document.getElementById('collection').scrollIntoView()"); pg.wait_for_timeout(900)
    pg.click('#tab-women'); pg.wait_for_timeout(700)
    report['checks']['women_cards'] = pg.eval_on_selector_all('#collection-grid article', 'els => els.length')
    pg.screenshot(path=str(OUT / 'live-desktop-collection.png'))
    pg.click('#collection-grid article:first-child button'); pg.wait_for_timeout(900)
    report['checks']['modal_title'] = pg.inner_text('#quickview-title')
    pg.click('[role=dialog] button[aria-label="Size M"]')
    pg.click('[aria-labelledby=quickview-title] button:has-text("Add to bag")'); pg.wait_for_timeout(600)
    pg.screenshot(path=str(OUT / 'live-desktop-modal.png'))
    pg.click('[role=status] button:has-text("View bag")'); pg.wait_for_timeout(900)
    report['checks']['bag_title'] = pg.inner_text('#bag-title')
    pg.click('aside button:has-text("Send bag as an enquiry")'); pg.wait_for_timeout(1700)
    report['checks']['prefill_topic'] = pg.eval_on_selector('#contact-topic', 'el => el.value')
    report['checks']['prefill_has_item'] = 'The Draped Wool Coat' in pg.eval_on_selector('#contact-message', 'el => el.value')
    pg.fill('#contact-name', 'Live Check'); pg.fill('#contact-email', 'live@example.com')
    pg.click('#contact button[type=submit]'); pg.wait_for_timeout(1200)
    report['checks']['contact_sent'] = bool(pg.query_selector('#contact [role=status]'))
    report['checks']['wa_links'] = pg.eval_on_selector_all('a[href*="wa.me"]', 'els => els.length')
    pg.screenshot(path=str(OUT / 'live-desktop-contact.png'))
    ctx.close()

    # ── Mobile
    ctx2 = browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, is_mobile=True, has_touch=True)
    pg2 = ctx2.new_page()
    pg2.on('pageerror', lambda e: report['errors'].append('mobile pageerror: ' + str(e)))
    pg2.goto(URL, wait_until='networkidle'); pg2.wait_for_timeout(1500)
    report['checks']['mobile_overflow'] = pg2.evaluate('({sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth})')
    pg2.screenshot(path=str(OUT / 'live-mobile-hero.png'))
    pg2.click('button[aria-label="Open menu"]'); pg2.wait_for_timeout(700)
    pg2.screenshot(path=str(OUT / 'live-mobile-menu.png'))
    pg2.click('#mobile-menu a[href="#collection"]'); pg2.wait_for_timeout(1400)
    pg2.wait_for_timeout(700)
    pg2.screenshot(path=str(OUT / 'live-mobile-collection.png'))
    pg2.click('#collection-grid article:first-child button'); pg2.wait_for_timeout(900)
    pg2.screenshot(path=str(OUT / 'live-mobile-modal.png'))
    ctx2.close()
    browser.close()

print(json.dumps(report, indent=2, ensure_ascii=False))
