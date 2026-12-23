# Generates the Open Graph share cards in public/og/.
#
# WHY THIS IS A SCRIPT AND NOT AN SVG
# Every other image on this site is inline SVG, which is the right call for
# on-page diagrams. It is the wrong call here: Facebook, X, LinkedIn, Slack,
# WhatsApp and Discord all decline to render an SVG og:image. The share card has
# to be a raster, so it is generated once, committed, and served as a static
# file. Nothing about this runs on Vercel: there is no Pillow in the deploy.
#
#   pip install pillow
#   python scripts/build-og-images.py
#
# Re-run it after changing a guide's h1 or the palette. It is idempotent.
#
# FONTS
# The site's own two faces, read from public/fonts/. Pillow opens .woff2 directly.

import json
import subprocess
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

OUT = Path('public/og')
OUT.mkdir(parents=True, exist_ok=True)

# 1200x630 is the size every consumer scales from; below 600x315 some refuse to
# render a large card at all.
W, H = 1200, 630

# Palette lifted from src/styles/global.css. Kept in sync by hand: the CSS is
# the source of truth for the site, this is a copy for a non-CSS renderer.
INK = (11, 70, 54)
WHITE = (255, 255, 255)
PINK = (251, 199, 210)

DISPLAY = 'public/fonts/special-gothic-expanded-one-latin.woff2'
BODY = 'public/fonts/special-gothic-latin-var.woff2'


def font(kind, size):
    return ImageFont.truetype(DISPLAY if kind == 'display' else BODY, size)


def text_width(draw, s, f):
    return draw.textbbox((0, 0), s, font=f)[2]


def wrap(draw, text, f, max_width):
    """Greedy word wrap measured against the actual font, not a character count:
    'Illinois' and 'MMMMMMMM' are not the same width."""
    words, lines, cur = text.split(), [], ''
    for word in words:
        trial = f'{cur} {word}'.strip()
        if text_width(draw, trial, f) <= max_width or not cur:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def card(path, headline, note):
    """The site's ticket: the question on the white sheet, the short answer on
    the pink copy, a torn line between them."""
    img = Image.new('RGB', (W, H), INK)
    d = ImageDraw.Draw(img)
    x0, x1, pad, tear = 56, W - 56, 52, 404
    d.rectangle([x0, 96, x1, tear], fill=WHITE)
    d.rectangle([x0, tear, x1, H], fill=PINK)
    for x in range(x0, x1, 26):
        d.line([(x, tear), (x + 13, tear)], fill=INK, width=4)
    d.text((x0, 30), SITE['name'], font=font('display', 34), fill=WHITE)

    width = x1 - x0 - 2 * pad
    for size in range(72, 39, -4):
        f = font('display', size)
        lines = wrap(d, headline, f, width)
        if len(lines) <= 3 and len(lines) * size * 1.12 <= tear - 96 - 64:
            break
    y = 96 + (tear - 96 - len(lines) * size * 1.12) / 2
    for line in lines:
        d.text((x0 + pad, y), line, font=f, fill=INK)
        y += size * 1.12

    for size in (38, 34, 30):
        f = font('body', size)
        lines = wrap(d, note, f, width)
        if len(lines) <= 3:
            break
    y = tear + (H - tear - len(lines[:4]) * size * 1.25) / 2
    for line in lines[:4]:
        d.text((x0 + pad, y), line, font=f, fill=INK)
        y += size * 1.25

    img.save(path, 'PNG', optimize=True)
    kb = path.stat().st_size / 1024
    print(f'  {path}  {img.width}x{img.height}  {kb:.0f} KB')
    return kb


def site_from_source():
    """Read name and domain from src/lib/site.js: the same single source of
    truth the site itself uses. Hardcoding the domain here meant the rebrand to
    garagedoorprohq.com left the old one printed on every card."""
    out = subprocess.run(
        ['node', '--input-type=module', '-e',
         "import {SITE} from './src/lib/site.js';"
         "console.log(JSON.stringify({name:SITE.name,domain:SITE.domain}))"],
        capture_output=True, text=True, encoding='utf-8')
    if out.returncode != 0:
        sys.exit(f'  node failed reading site.js:\n{out.stderr}')
    return json.loads(out.stdout.strip().splitlines()[-1])


SITE = site_from_source()


def guides_from_source():
    """Read the real guide list rather than restating it, so a new guide gets a
    card and a renamed one does not keep a stale card."""
    out = subprocess.run(
        ['node', '--input-type=module', '-e',
         "import {guides} from './src/lib/guides.js';"
         "console.log(JSON.stringify(guides.map(g=>({slug:g.slug,h1:g.h1,"
         "quickAnswer:g.quickAnswer}))))"],
        capture_output=True, text=True, encoding='utf-8')
    if out.returncode != 0:
        sys.exit(f'  node failed reading guides.js:\n{out.stderr}')
    return json.loads(out.stdout.strip().splitlines()[-1])


def first_sentence(text, limit=150, floor=45):
    """Opening sentences, up to `limit` characters.

    Taking literally the first sentence produced a card whose entire subtitle was
    "No.": which is exactly right on the page (it answers "can I replace a spring
    myself?") and useless as a share subtitle. So sentences are accumulated until
    there is at least `floor` characters of actual substance.
    """
    parts = [p.strip() for p in text.split('. ') if p.strip()]
    out = ''
    for part in parts:
        # Rejoin with the '. ' that split() consumed, or "No." becomes "No".
        candidate = f'{out}. {part}' if out else part
        if len(candidate) > limit and len(out) >= floor:
            break
        out = candidate
        if len(out) >= floor and len(out) <= limit:
            # Enough to read, and stopping on a sentence boundary.
            if not out.endswith(('.', '!', '?')):
                out += '.'
            return out
    out = out.rstrip('.')
    if len(out) > limit:
        out = out[:limit].rsplit(' ', 1)[0] + '…'
        return out
    return out + '.'


def main():
    total = 0

    total += card(OUT / 'default.png', 'Is your garage door quote fair?',
                  'Type in the price you were given and see the usual 2026 range for that job.')
    total += card(OUT / 'directory.png', 'Find a garage door company',
                  'Phone numbers and what each company says it does, city by city. A listing is not a recommendation.')
    total += card(OUT / 'glossary.png', 'What does that word on my quote mean?',
                  'Torsion springs, cycle ratings, photo-eyes and more, in plain English.')

    gdir = OUT / 'guides'
    gdir.mkdir(exist_ok=True)
    guides = guides_from_source()
    live = set()
    for g in guides:
        total += card(gdir / f"{g['slug']}.png", g['h1'].split(':')[0].strip(),
                      first_sentence(g['quickAnswer']))
        live.add(f"{g['slug']}.png")

    # A guide that was renamed or unpublished leaves an orphan card behind, which
    # would then be referenced by nothing and served forever. Remove it.
    for stale in gdir.glob('*.png'):
        if stale.name not in live:
            stale.unlink()
            print(f'  removed orphan card {stale.name}')

    print(f'\n  {3 + len(guides)} cards, {total:.0f} KB total')


if __name__ == '__main__':
    main()
