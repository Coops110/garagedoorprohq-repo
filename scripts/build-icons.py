# ─────────────────────────────────────────────────────────────
#  BUILD ICONS: favicon.ico, apple-touch-icon.png, logo.png
#
#  The 2026-10-21 audit found /favicon.ico, /apple-touch-icon.png and
#  /logo.svg all returning 404. Only public/favicon.svg existed, and an
#  SVG favicon alone leaves out every consumer that asks for the legacy
#  paths by convention rather than by reading the <head>: Safari and iOS
#  home-screen icons, Windows pinned tiles, feed readers, link unfurlers,
#  and the bare /favicon.ico fetch most crawlers still make. Each of those
#  was logging a 404 against the domain.
#
#  Also feeds Organization.logo in schema.js. Google wants a raster there
#  and a reasonable minimum size, so logo.png is rendered at 512x512
#  rather than pointing the markup at the SVG.
#
#  Geometry is redrawn here rather than rasterised from favicon.svg so
#  there is no cairosvg/rsvg dependency: Pillow is already a local dev
#  dependency for build-og-images.py and nothing here runs on Vercel.
#  Keep this in step with public/favicon.svg by hand if that changes;
#  they are the same white ticket and pink copy on green.
#
#  Usage: python scripts/build-icons.py
from pathlib import Path
from PIL import Image, ImageDraw

OUT = Path('public')
INK = (11, 70, 54)       # --ink
PINK = (251, 199, 210)   # --pink
WHITE = (255, 255, 255)


def draw(size):
    """The favicon mark at any size, drawn in a 64-unit space and scaled."""
    k = 8                      # draw large, then shrink, so edges stay clean
    s = size * k / 64
    img = Image.new('RGBA', (size * k, size * k), INK + (255,))
    d = ImageDraw.Draw(img)
    for x0, y0, x1, y1, c in [
        (12, 10, 52, 34, WHITE), (12, 38, 52, 54, PINK),
        (18, 16, 46, 20, INK), (18, 24, 36, 28, INK), (18, 43.5, 46, 48.5, INK),
    ]:
        d.rectangle([x0 * s, y0 * s, x1 * s - 1, y1 * s - 1], fill=c)
    return img.resize((size, size), Image.LANCZOS)


written = []

# apple-touch-icon: 180x180, and flattened: iOS ignores transparency and
# composites onto black, which turns a rounded transparent corner into a
# black notch on the home screen.
apple = Image.new('RGB', (180, 180), (255, 255, 255))
apple.paste(draw(180), (0, 0), draw(180))
apple.save(OUT / 'apple-touch-icon.png')
written.append(('apple-touch-icon.png', apple.size))

# favicon.ico: several sizes in one file so browsers pick rather than scale.
ico_sizes = [16, 32, 48, 64]
draw(64).save(OUT / 'favicon.ico', sizes=[(n, n) for n in ico_sizes])
written.append(('favicon.ico', f'{ico_sizes} multi-size'))

# logo.png: Organization.logo. 512 square.
logo = draw(512)
logo.save(OUT / 'logo.png')
written.append(('logo.png', logo.size))

for name, size in written:
    p = OUT / name
    print(f'  public/{name:<22} {str(size):<22} {p.stat().st_size // 1024} KB')
print(f'\n  {len(written)} icons written')
