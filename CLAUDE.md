# Working on GarageDoorProHQ

Rules for this repo. Most were carried over from AirProHQ and RigFloorHQ,
where ignoring them caused a real shipped bug; the ones marked **new here**
were learned building this site.

## The domain and the config

`src/lib/site.js` is the single source of truth for identity. `astro.config.mjs`,
`sitemap.xml`, `llms.txt`, `robots.txt` and every canonical and OG tag read from
it. Change the domain there and nowhere else.

Three values are **deliberately empty** and must be filled with values
belonging to *this* site, not copied from AirProHQ:

- `GA_ID`: a new GA4 property. Pasting AirProHQ's `G-TFRNDW8TK5` merges two
  sites' traffic into one property and neither set of numbers is usable
  afterwards.
- `SITE.web3FormsKey`: a key registered to `contact@garagedoorprohq.com`.
  AirProHQ's key would post GarageDoorProHQ enquiries into the AirProHQ inbox.
  `/get-listed/` shows a mailto fallback until this is set.
- `GSC_VERIFICATION`: only needed if verifying by meta tag. Domain-level DNS
  TXT verification is preferred and needs nothing here.

## Deploying

**The live site is Cloudflare Workers static assets** (worker `garagedoorprohq`,
config in `wrangler.jsonc`), deployed by Workers Builds from `main` on GitHub
(`Coops110/garagedoorprohq-repo`). Checked 2026-12-02: every response carries
`server: cloudflare` and a `cf-ray`, none an `x-vercel-id`, and the CSP added
to `public/_headers` on 11-18 is what the live site sends. `git push origin
main` is the deploy.

What Cloudflare reads, and Vercel did not:

- `public/_headers`: the security and cache headers. `vercel.json` carries a
  copy for rollback; keep the two in step (the CSP had drifted until 12-02).
- `public/_redirects`: **generated** from `vercel.json` by
  `scripts/write-cloudflare-redirects.mjs` in `prebuild`. Edit
  `build-redirects.py`, never `_redirects`. Cloudflare caps static redirects
  at 2,000 and the script fails the build past that; trimmed to the rules
  with a real reason on 12-02.
- Trailing slashes: `"html_handling": "auto-trailing-slash"` redirects
  `/about` to `/about/` with a **307**, which Cloudflare does not let you
  change. Canonicals and every internal link already use the slash, so only
  a typed or external slash-less URL ever sees it.
- `www` to apex is a **Cloudflare dashboard rule**, not anything in this repo
  (the `/(.*)` rule in `vercel.json` only ever applied on Vercel). It works:
  `www.garagedoorprohq.com/about/` 308s to the apex.
- Workers Builds clones shallow, so `prebuild` runs `scripts/unshallow.mjs`
  first; without full history `src/lib/git-dates.js` would date every static
  page to the latest push. If the fetch fails, those pages get no lastmod.

The Vercel project and the `vercel --prod --archive=tgz` route are the
fallback only. If you ever deploy there again, the archive flag still matters:
without it the CLI uploads one request per file and about ten deploys exhaust
the free tier's 5,000-file daily allowance.

**Do not poll the live site in a loop after pushing.** On AirProHQ, repeated
`curl` in an `until` loop tripped Vercel's bot mitigation and got every
scripted request 403'd for hours. Wait once, check once, or use a browser.

## Licence badges are the highest-risk output on the site

A badge is the only claim here a reader cannot check at a glance, and it is the
stated differentiator: so a wrong one is worse than none at all.

**There is no shared identifier between Overture and any state register.**
Matching is on name, which is exactly the operation that put a Lubbock firm in
Wharton on AirProHQ. `match-licences.py` therefore requires all four of:

1. **Corroboration**: a phone, ZIP or city must agree too, in that order of
   strength. Phone is very nearly unique and the CSLB export carries one for
   2,780 of 2,786 records, so in practice phone does the work.
2. **Unambiguity**: two register records matching one business with different
   licence numbers means neither is used. Texas has eight licensed "Mendoza"
   HVAC firms; the same holds here.
3. **Active status only**: the badge says "active record", so expired,
   suspended and inactive earn nothing.
4. **Right classification**: a California B general licence is not a C-61/D-28.
5. **A contradicted stronger signal beats an agreeing weaker one.** If both
   sides carry a phone and the numbers differ, that is evidence *against* the
   match. This check must run **before** the ZIP and city fallbacks: ordering
   it after the ZIP check let an agreeing ZIP override a contradicting phone,
   which is how "Mesa Garage Door Services" got badged from "MESA GARAGE DOORS".
6. **One licence, one listing.** A licence number may badge at most one
   business, kept only for a single phone-corroborated claimant and otherwise
   dropped. Licence #1015910 was badging two different "Garage Door Hero"
   listings in Anaheim; at least one was wrong and nothing said which.

Guards 5 and 6 both came out of spot-checking real output, not from review: the
first pass produced 47 badges that all four original guards accepted. **Always
eyeball the matches against the register before staging them.** The current
result is 28, all phone-corroborated, all licence numbers distinct.

That strictness rejects some true matches: a firm whose Overture number is a
call-tracking line and whose register number is the office line reads as a
conflict. That is the intended trade: a missing badge costs a reader nothing,
a false one tells them a business is licensed when we have not established it.

`python scripts/match-licences.py --self-test` runs the real matcher over a
fixture built to trip each guard, needs no network and no data, and must stay at
21/21. Run it after touching that file: a silent regression in a guard ships a
false badge, which is the worst thing this codebase can emit.

Note the name normaliser strips `garage`, `door` and `doors` as noise. On a site
where every business is a garage door company those words carry no
distinguishing information, and leaving them in makes "A1 Garage Door" and "A1
Garage Doors Inc" look different.

**Getting the registers: CA works via a real browser, FL and AZ do not.**

- **CA**: `web.cslb.ca.gov` rejects a *scripted* POST at an F5 web application
  firewall ("Request Rejected" plus a support ID), and there is no static file
  URL. Do **not** try to defeat that by spoofing headers on an HTTP client;
  that is bot-detection evasion. Driving an actual browser through the form is
  a different thing and works fine: the control is satisfied because it
  genuinely is a browser. Open
  `/onlineservices/Dataportal/ListByClassification`, select `C-61/D-28`, click
  Download, and the xlsx lands in Downloads. 2,786 statewide records.

  Two details in the real export would otherwise silently yield zero badges:
  CSLB's word for good standing is **CLEAR**, not ACTIVE; and Classification is
  pipe-separated and abbreviated (`" D21 | D28"`), not `"C-61/D-28"`. Both are
  handled, and `ACTIVE_WORDS` is where to add another state's vocabulary.
- **FL**: `myfloridalicense.com` returns 403 to scripted requests.
- **AZ**: the ROC search is a Salesforce Experience Cloud app backed by an
  internal Aura endpoint, not a stable public interface.

So `fetch-licences.py` does not fetch. It normalises a downloaded export into the
matcher's schema, sniffs the delimiter (CSLB and DBPR files have appeared comma,
tab and pipe delimited: the wrong one yields a single giant column, which looks
exactly like an empty register), and prints the status and classification
distributions so a wrong column mapping is visible immediately rather than as a
mysteriously empty badge count two steps later. Where to click for each file is
in the script header.

Do not substitute a third-party scraper. The official registers are free and
authoritative; buying the same rows from a middleman inherits their terms while
adding nothing: the reasoning that keeps Google Places off this site.

## www redirects to the apex, and that rule is fragile

`garagedoorprohq.com` is canonical; `www` 308s to it. The rule is generated at
the top of `vercel.json` by `build-redirects.py` and its source is the regex
`/(.*)`, **not** `/:path*`.

That distinction matters and cost a deploy to find. `:path*` does not match a
path ending in a slash, and `trailingSlash: 'always'` means every real page URL
here ends in one: so the `:path*` version redirected `/privacy-policy` and
`/og/default.png` correctly while serving `/about/` and every guide with a 200 on
both hosts. It fired on exactly the URLs that did not matter.

It is also the one legitimate wildcard on the site. The rule against wildcards is
about data-driven *destinations*; this is a 1:1 host swap with the path
preserved, so it cannot manufacture a 301-into-404.

## What this site is allowed to claim

The differentiator is honesty about a weak evidence base, not a strong one.

- **There are no ratings and no opening hours, and there must never be.**
  Overture / Foursquare Open Source Places (Apache 2.0) is the only business
  dataset that may lawfully be stored and republished, and it contains neither.
  Google Places contains both and forbids rehosting: buying it from a scraper
  does not change that, because the restriction follows the data. A rating on
  this site could only come from somewhere we are not entitled to take it from.
  `src/lib/data.js` has no rating accessor and `schema.js` emits no
  `aggregateRating`; keep it that way. A fabricated `aggregateRating` is also a
  structured-data spam violation, not merely inaccurate.
- **Licence verification means exactly one thing** and the wording lives in
  `CLAIMS.licenceMeaning` in `site.js` so it cannot drift between a badge, the
  editorial guidelines, `llms.txt` and the terms: *we check licence numbers
  against the state register; we do not inspect workmanship.*
- Only **CA, FL and AZ** have a contractor register this site can check a
  licence number against (`src/lib/licensing.js`), and only **CA and FL**
  license garage door work as its own classification. **Arizona licenses the
  contractor, not the trade**: corrected 2026-11-03. In the other 47 states,
  pages must say there is no register to check rather than leaving a missing
  badge to read as a failed check.

  That three-versus-two distinction cost twelve places to fix, and it is worth
  knowing how it got there. This file and the whole site said all three states
  licensed the trade, and `licensing.js` gave Arizona's classification as
  "ROC-283 Garage Doors, Gates and Similar Devices". **There is no such
  classification.** The AZ ROC's own list carries 146 of them and contains
  neither "283" nor the word "garage"; Arizona prints licence *numbers* as
  "ROC 284792", which is almost certainly where "ROC-283" came from. What
  Arizona requires is a licence for any job over $1,000, or any job needing a
  permit (A.R.S. § 32-1121).

  The wrong claim spread because one templated sentence slotted
  `lic.classification` into shared copy, so a single wrong noun rendered on
  151 Arizona pages plus `llms.txt`, `/about/`, the home page, the editorial
  guidelines and the directory hub. **`namesTheTrade` is what templates branch
  on now, and each state carries its own `tradeScope` and `licenceRule`
  sentence.** Do not reintroduce a shared sentence with a classification
  interpolated into it: the difference between these states is a whole
  sentence, not a noun.
- Terms of service says we "do not endorse, recommend, certify, vet or
  guarantee" any listing. Never write copy that contradicts it.

**new here**: AirProHQ's terms say "We do not verify licences" while its
listing badges say "State licence verified". That contradiction is exactly what
this rule exists to prevent; GarageDoorProHQ's `/terms/` states what *is* verified
and what is not, in the same paragraph.

## Data pipeline

Order matters. Each script's header comment repeats this.

1. `python scripts/overture-pilot-pull.py` → `data-work/pilot-*.json|csv`
2. `python scripts/fetch-licences.py …` → `data-work/licences/*.json` *(optional)*
3. `python scripts/match-licences.py` → `data-work/licence-matches.json` *(optional)*
4. `python scripts/stage-listings.py [--min-city=3] [--metros=…]` → `src/data/`
5. `npm run build` (runs `check-pages` + `check-content` first)
6. `python scripts/build-redirects.py`: validates against `dist/`
7. `python scripts/check-links.py` and `python scripts/check-seo.py`

Steps 2–3 are optional and their absence is a valid state: no register data means
no badges, which is correct rather than broken. **`stage-listings.py` is the only
writer of `src/data/`**: the matcher writes `data-work/` and staging merges it,
so nothing reads and writes the same file.

**Reading and writing separate directories is deliberate.** The pull writes
`data-work/`, the staging script reads it and writes `src/data/`. On AirProHQ a
script that read and wrote one file left a rejected record holding the address
from the previous run, so a fix appeared not to work. Different directories make
that class of bug impossible rather than merely unlikely.

`--from-cache` re-runs classification against `data-work/pilot-raw.json`. The
S3 scan reads 74M rows and takes about 30 minutes; tuning a filter should cost
seconds.

### The Overture category is `garage_door_service`

Verified against release 2026-07-22.0. Not `garage_door_supplier`, which does
not exist in the taxonomy. `door_sales_service` is the adjacent category.

### **new here**: for this trade, the category field is unreliable in one direction

The word "garage" pulls mis-categorisation toward `automotive_repair`,
`gas_station` and other car-related labels far more than chance. "M.G.A Garage
Door Repair Houston TX" is filed under `automotive_repair`.

So **never exclude a name match on its category.** Two earlier versions of
`classify()` did, and between them silently dropped ~120 unmistakably real
companies. A name match is quarantined on the strength of the name; the category
goes into the review CSV for a person to weigh. Filtering is done by
`EXCLUDE_NAME`, because a name is the one field a business states plainly.

More generally: an unfamiliar value should mean "somebody should look at this",
never "delete it". Nothing in `data-work/` can reach the site without a human
promoting it, so over-quarantining costs a longer review file and over-dropping
costs a business you never see again.

### The publish bar

A record is published only if it is category-verified (tier A), currently
operating, has a phone, has a city, and sits in a city with at least
`--min-city` listings. Held-back records stay in
`data-work/held-below-threshold.json` and publish automatically once the city
qualifies: they are never deleted.

## Content rules

- New guides go in `src/lib/guides.js`; glossary terms in `src/lib/glossary.js`.
  `scripts/check-content.mjs` fails the build on: non-reciprocal `related` or
  `also`, a duplicate `keyword` across published *and* `PLANNED` guides, an
  unresolvable cross-reference, a cost range that disagrees between guides, or a
  guide under 700 / glossary term under 200 body words.
- **Figures must agree site-wide.** City and business pages read cost rows from
  the guide that owns them rather than restating them, so the two cannot drift.
  A draft on AirProHQ claimed capacitors cost $150–450 while the neighbouring
  guide said $100–250.
- **Never publish two pages targeting one keyword.** `PLANNED` exists so the
  keyword map stays visible. Two entries in `BUILD-PLAN.md` were merged for this
  reason: see the note above `PLANNED`.
- Measure phrase overlap and word count on the **article body only**. A whole
  rendered page includes the shared nav and footer, which makes every page look
  like every other page and produces a number that means nothing.
- **No spring or cable repair instructions, ever**, regardless of search demand.
  `/guides/why-diy-spring-repair-is-dangerous/` is a deliberate refusal, not an
  incomplete tutorial. A partial instruction is more dangerous than none.
- Only finished guides go in `guides`. No stub pages: thin pages are the most
  likely drag on indexing for a new domain.

## Adding a page

Wrap it in `BaseLayout` and everything follows: SEO tags, canonical, OG,
analytics, consent banner, header, footer. Sitemap inclusion is automatic via
filesystem discovery, and `noindex={true}` also drops it from the sitemap.
`scripts/check-pages.mjs` fails the build if a page skips the layout, omits a
title, or is indexable without a canonical.

**Use `fitTitle` / `fitDescription` from `src/lib/seo.js` for any title built
from data.** `SEO.astro` appends `" | GarageDoorProHQ"` to any title not already
containing the site name, so a comfortable 50-character template title becomes a
65-character `<title>`. 825 pages breached the 60-character limit before this
existed, and the first version of `fitTitle` still shipped a bug by returning a
brand-less title that then got the suffix appended anyway. Every return path is
now brand-inclusive. `scripts/check-seo.py` audits the built HTML, which is the
only place the real length is visible.

## Diagrams

All imagery on this site is **authored inline SVG** in `src/components/diagrams/`.
There is no photography, and that is a content decision as much as a licensing
one: a photo of a van or a technician next to a listing would imply we have seen
that business, which directly contradicts the editorial line that we have not.

Three rules, each of which was learned by breaking it:

- **No prose labels inside a drawing.** A 640-unit viewBox renders at about
  319px in the article column on a 375px phone, so a 15px label lands at 7px.
  One "Header (wall above the opening)" label shipped like that and also
  collided with two callouts. Labels go in the HTML legend, which is real body
  text at the reader's own font size and gets picked up as page content.
  `Figure.astro` carries the full reasoning.
- **Marker geometry is sized per drawing**, so every callout renders at roughly
  21px whatever the viewBox: `r ≈ 10.5 × viewBoxWidth / 319`. Markers use
  `dominant-baseline="central"` so the digit centres itself and there is no
  offset arithmetic to get wrong when a size changes.
- **Marker centres must sit at least `r` inside the viewBox.** Raising the
  radius from 15 to 21 for legibility pushed seven markers past the edge, where
  they render as clipped half-circles. `scripts/check-seo.py` now enforces this
  against the built HTML, along with requiring every inline `<svg>` to be either
  `role="img"` with an accessible name or explicitly `aria-hidden`.

### Share cards are the exception to inline SVG

`public/og/` holds pre-rendered 1200x630 PNGs, generated by
`scripts/build-og-images.py` and committed. No major consumer: Facebook, X,
LinkedIn, Slack, WhatsApp, Discord: renders an SVG `og:image`, so the one place
on this site that genuinely needs a raster is the share card. Pillow is a local
dev dependency only; nothing about this runs on Vercel.

`SEO.astro` falls back to `/og/default.png`, so a page cannot ship without a
card. Guides get their own; the directory and glossary share one. Per-listing
cards for 852 businesses would be ~35MB of near-identical PNGs for no gain.

`check-seo.py` requires every indexable page to have `og:image` plus
`og:image:alt`, and requires the referenced file to exist in `dist/`: a broken
card is worse than none, because the consumer caches the failure.

Re-run the generator after changing a guide's `h1` or `quickAnswer`. Two things
to know: `subprocess.run(text=True)` decodes with the Windows cp1252 default
while Node emits UTF-8, so the codec is pinned: without it every en dash
rendered as "â€“" into the image. And the fonts are system faces, because the
site's webfonts live on a CDN; a regeneration elsewhere can differ cosmetically,
which is fine since the PNGs are the committed artefact.

Captions and legends live in `src/lib/diagrams.js`, keyed by name; a guide
section references one with `diagram: '<name>'` and a guide can set
`heroDiagram`. Legend numbers must match the drawing: nothing can enforce that,
so change both in one edit.

The cost-map diagram is data-driven: `src/lib/costmap.js` matches anchors onto a
guide's own `costTable`, so a renamed row drops its callout rather than showing a
stale price. Same one-source-of-truth rule as the city and business pages.

## Mobile-first is structural

Every media query in `global.css` is `min-width`. Base styles are the 375px
phone layout; wider screens add to them. This audience is standing in a driveway
in front of a door that will not open.

Interactive elements are `var(--tap)` = 44px minimum. Inline links inside a
sentence are exempt. Wide tables scroll inside `.table-scroll`, never the page.
A linked table cell hands its padding to the link so the whole cell is tappable.

## Redirects

**Never wildcard a redirect whose destination is data-driven.**
`/cost-guides/:slug → /guides/:slug` forwards unknown slugs into 404s: a 301
into a dead page, which is worse than the original 404 because a crawler follows
the hop first.

`build-redirects.py` enumerates every rule from real slugs and city data, and
rejects any rule whose destination is missing from `dist/` **or whose source is
a real built page**. That second guard caught an alias that would have 301'd the
entire `/garage-door-repair/` directory hub into a cost guide.

Removed listings go in `src/data/removed-listings.json` and redirect to their
city page. On AirProHQ the 404 page was taking 27.7% of pageviews before this.

## Verify, don't assert

Several errors on the earlier sites came from stating something without
checking. Run the check, then say the number. Everything checkable here has a
script: `check-pages`, `check-content`, `check-seo`, `check-links`,
`build-redirects`. Use them instead of remembering.

## No em-dashes, enforced (2026-12-07)

Chris's rule: never an em-dash (U+2014) anywhere, site or repo. Three guards
enforce it; never loosen or bypass any of them:

- `scripts/check-no-emdash.mjs` runs after every build (the `check-no-emdash`
  integration in `astro.config.mjs`) and fails the build if one reaches
  `dist/`, in any form (the character, the JS escape or an HTML entity), so a
  bad push never goes live.
- `.githooks/pre-commit` refuses a commit that adds one. It needs
  `git config core.hooksPath .githooks` (set in this repo 2026-12-07).
- A global Claude Code hook (`~/.claude/hooks/no_emdash.py`) blocks any write,
  commit or post containing one.

Use a colon, comma, full stop or brackets. In code that must match the
character (scraped text, a check), build it with `String.fromCharCode(0x2014)`
in JS or `\N{EM DASH}` in a Python regex.
