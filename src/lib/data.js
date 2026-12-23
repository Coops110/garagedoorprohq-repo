import businesses from '../data/businesses.json';
import cities from '../data/cities.json';
import siteFacts from '../data/site-facts.json';

// ─────────────────────────────────────────────────────────────
//  WHAT IS DELIBERATELY ABSENT HERE
//
//  There is no rating, review count, star average or opening-hours
//  accessor in this file, and there must never be one. Overture / Foursquare
//  Open Source Places: the only source of business data on this site that
//  is licensed for redistribution: carries neither ratings nor hours.
//  Google Places carries both and forbids storing or republishing them.
//
//  So a rating field on this site could only come from somewhere we are not
//  allowed to take it from. That is a structural property of the legal
//  sourcing decision, not a gap waiting to be filled. AirProHQ's data.js
//  has a `sortByQuality` that multiplies rating by review count; that
//  function cannot be ported, and ranking here uses source-data confidence
//  instead: see sortForDisplay.
// ─────────────────────────────────────────────────────────────

// ── BUSINESSES ──────────────────────────────────────────────
export function getAllBusinesses() {
  return businesses;
}

export function getBusinessesByCity(stateSlug, citySlug) {
  return businesses
    .filter((b) => b.stateSlug === stateSlug && b.citySlug === citySlug)
    .sort(sortForDisplay);
}

// Other companies in the same city, as a ROTATING WINDOW rather than the
// top of the list.
//
// The listing pages used to take .slice(0, 3) off getBusinessesByCity(),
// which returns a deterministic sortForDisplay order: so every one of
// Houston's 139 listing pages showed the same three businesses. Those three
// collected 138 inbound links each and the other 135 collected none, which
// is most of why 482 of 780 listings sat on exactly one inbound link, from
// their city page alone.
//
// Taking the n entries that FOLLOW this listing in that same order, wrapping
// at the end, gives every listing exactly n inbound links from its siblings
// and leaves none stranded. Deterministic, so builds stay reproducible:
// no randomness, no build-time drift.
export function nearbyInCity(business, n = 3) {
  const all = getBusinessesByCity(business.stateSlug, business.citySlug);
  const i = all.findIndex((x) => x.slug === business.slug);
  if (i < 0 || all.length < 2) return [];
  const out = [];
  for (let k = 1; k <= Math.min(n, all.length - 1); k += 1) {
    out.push(all[(i + k) % all.length]);
  }
  return out;
}

export function getBusinessesByState(stateSlug) {
  return businesses.filter((b) => b.stateSlug === stateSlug).sort(sortForDisplay);
}

// Self-declared claims from a business's own website, kept in their own file
// and reached through their own accessor. Deliberately NOT merged onto the
// business record: a template that can write `b.services` without thinking
// cannot tell a sourced fact from a company's own marketing, and the whole
// value of the license badge rests on that line staying visible. Returns null
// rather than an empty object so a caller must handle "nothing claimed".
export function siteFactsFor(business) {
  const f = business && siteFacts[business.id];
  return f && Object.keys(f).length > 1 ? f : null;
}

// The exact string staged by stage-site-facts.mjs for a business whose own
// website advertises round-the-clock or emergency callout.
const EMERGENCY_TAG = 'emergency / 24-7';

// Businesses whose OWN WEBSITE advertises 24/7 or emergency service.
//
// This is a self-declared claim and nothing more. It is NOT opening hours,
// which this site may not publish from any source: see the note at the top
// of this file and CLAIMS.hoursMeaning, which is rendered verbatim anywhere
// this accessor's output is shown.
//
// Worth knowing how much of the directory this covers, because the 2026-11-02
// audit undercounted it badly: it reported 13 emergency-tagged cards in
// Houston against 43 in the data, and 4 in Phoenix against 18. The cards
// render only the first three service tags, so counting what was visible on
// the page missed roughly two thirds of them. 273 listings site-wide carry
// the tag, and 22 of the 84 cities carry none: hence every caller below
// checking for an empty list rather than assuming one.
export function advertisesEmergency(business) {
  return Boolean(siteFactsFor(business)?.services?.includes(EMERGENCY_TAG));
}

// What the companies in one state say about themselves, in aggregate. The
// state hubs were 121-194 words of prose each and said nothing that was not
// true of every other state; this is the part that genuinely differs:
// LiftMaster leads in Arizona and California, Overhead Door in Florida and
// Texas, and the median founding year spans 1998 to 2006.
//
// Returns null below a floor, because an "aggregate" over four companies is
// an anecdote wearing a percentage. Nothing is rendered rather than
// something misleading.
//
// `since` deliberately reports a median and never the oldest year. The oldest
// values in the data are 1921 and 1937, and 1921 is when Overhead Door
// Corporation was founded: a dealer writing "since 1921" is very likely
// quoting the brand's history, not its own. A median absorbs that; a
// headline "trading since 1921" would repeat someone else's marketing as a
// fact about a local business.
export function stateFactsSummary(stateCode, { min = 12 } = {}) {
  const inState = businesses.filter((b) => b.stateCode === stateCode);
  const rows = inState.map((b) => siteFacts[b.id]).filter(Boolean);
  if (rows.length < min) return null;

  const tally = (key) => {
    const c = new Map();
    for (const r of rows) for (const v of r[key] || []) c.set(v, (c.get(v) || 0) + 1);
    return [...c.entries()].sort((a, b) => b[1] - a[1]);
  };
  const years = rows.map((r) => r.since).filter(Boolean).sort((a, b) => a - b);

  return {
    sampled: rows.length,
    ofTotal: inState.length,
    services: tally('services').slice(0, 4),
    brands: tally('brands').slice(0, 3),
    medianSince: years.length >= 8 ? years[Math.floor(years.length / 2)] : null,
    sinceCount: years.length,
    familyOwned: rows.filter((r) => r.familyOwned).length,
  };
}

export function getBusiness(stateSlug, citySlug, slug) {
  return businesses.find(
    (b) => b.stateSlug === stateSlug && b.citySlug === citySlug && b.slug === slug
  );
}

// ── WHICH LISTING PAGES GOOGLE IS OFFERED ───────────────────
//  Chris, 2026-12-23 ("Yes, hide them"): index a listing only when it holds
//  two or more kinds of fact from the company's own website, or a license
//  matched to a state register. The rest are `noindex, follow`: still live,
//  still linked, still in search on the site. 317 in, 380 out on that day.
//  A listing comes back by itself once it reaches the line.
const FACT_KINDS = ['services', 'brands', 'since', 'familyOwned'];
export function factKinds(b) {
  const f = siteFacts[b.id] || {};
  return FACT_KINDS.filter((k) => (Array.isArray(f[k]) ? f[k].length : f[k])).length;
}
export function isIndexedListing(b) {
  return factKinds(b) >= 2 || Boolean(b.licenceNumber);
}

// ── WHAT A COMPANY SAYS ABOUT ITSELF, IN PLAIN WORDS ────────
export const SERVICE_WORDS = {
  'spring repair': 'springs',
  'opener repair': 'openers',
  'cable repair': 'cables',
  'off-track': 'doors off their track',
  'new installation': 'new doors',
  commercial: 'commercial doors',
  gates: 'gates',
  'emergency / 24-7': '24/7 or emergency calls',
};
const cap = (t) => t[0].toUpperCase() + t.slice(1);
export const serviceWords = (list) => listSentence((list || []).map((s) => SERVICE_WORDS[s] || s));

// Rows for a city list: label, value. Every label says who is speaking.
export function claimRows(b) {
  const f = siteFactsFor(b);
  if (!f) return [];
  return [
    f.services?.length && ['Says it does', cap(serviceWords(f.services))],
    f.brands?.length && ['Brands it names', listSentence(f.brands)],
    f.since && ['Says it began', String(f.since)],
    f.familyOwned && ['Says it is', 'Family owned'],
  ].filter(Boolean);
}

// The order on a city page. Not a quality ranking, and the page says so:
// companies that mention spring or opener repair first, because that is what
// most visitors came for, then by the start year each one gives.
export function sortForCity(a, b) {
  const tier = (x) => (siteFacts[x.id]?.services || []).some((s) => s === 'spring repair' || s === 'opener repair') ? 0 : 1;
  const since = (x) => siteFacts[x.id]?.since || 9999;
  const size = (x) => {
    const f = siteFacts[x.id] || {};
    return (f.services?.length || 0) + (f.brands?.length || 0) + (f.since ? 1 : 0) + (f.familyOwned ? 1 : 0);
  };
  return tier(a) - tier(b) || since(a) - since(b) || size(b) - size(a)
    || a.name.localeCompare(b.name) || a.slug.localeCompare(b.slug);
}

// The nearest other cities we list, by the middle of each city's own
// listings. Skips cities that are not offered to Google unless there is
// nothing else, so the links point somewhere useful.
export function nearestCities(stateSlug, citySlug, n = 3, minCount = 4) {
  const mid = (c) => {
    const l = businesses.filter((b) => b.stateSlug === c.stateSlug && b.citySlug === c.citySlug && b.lat != null);
    return l.length ? [l.reduce((t, b) => t + b.lat, 0) / l.length, l.reduce((t, b) => t + b.lng, 0) / l.length] : null;
  };
  const here = mid({ stateSlug, citySlug });
  if (!here) return [];
  return cities
    .filter((c) => c.stateSlug === stateSlug && c.citySlug !== citySlug && c.count >= minCount)
    .map((c) => ({ c, m: mid(c) }))
    .filter((x) => x.m)
    .map(({ c, m }) => ({ c, d: (m[0] - here[0]) ** 2 + ((m[1] - here[1]) * Math.cos((here[0] * Math.PI) / 180)) ** 2 }))
    .sort((a, b) => a.d - b.d)
    .slice(0, n)
    .map((x) => x.c);
}

// What the companies on one city page say about themselves, counted. Null
// below eight, where a count is an anecdote.
export function cityFactsSummary(list) {
  const rows = list.map((b) => siteFactsFor(b)).filter(Boolean);
  if (rows.length < 8) return null;
  const count = (s) => rows.filter((r) => r.services?.includes(s)).length;
  const brands = new Map();
  for (const r of rows) for (const b of r.brands || []) brands.set(b, (brands.get(b) || 0) + 1);
  const top = [...brands].sort((a, b) => b[1] - a[1])[0];
  return {
    sampled: rows.length,
    springs: count('spring repair'),
    openers: count('opener repair'),
    emergency: count(EMERGENCY_TAG),
    topBrand: top && top[1] >= 3 ? { name: top[0], n: top[1] } : null,
  };
}

// Display order, NOT a quality ranking. Precedence:
//   1. a verified state license (CA/FL/AZ only: a real external check)
//   2. completeness of the listing: a street address and website make the
//      page more useful to the visitor than a name and phone alone
//   3. Overture's record confidence
//   4. name, so the order is stable between builds
//
// Confidence is Overture's measure of how sure it is the *record* is
// accurate: it says nothing about the contractor. It is used for ordering
// and is never shown to visitors as a score, which would read as a rating
// the site has no basis to publish.
export function sortForDisplay(a, b) {
  const completeness = (x) => (x.licenceNumber ? 4 : 0) + (x.street ? 2 : 0) + (x.website ? 1 : 0);
  const d = completeness(b) - completeness(a);
  if (d) return d;
  const c = (b.confidence || 0) - (a.confidence || 0);
  if (c) return c;
  return a.name.localeCompare(b.name);
}

// ── CITIES / STATES ─────────────────────────────────────────
export function getAllCities() {
  return cities;
}

export function getCitiesByState(stateSlug) {
  return cities.filter((c) => c.stateSlug === stateSlug).sort((a, b) => b.count - a.count);
}

export function getCity(stateSlug, citySlug) {
  return cities.find((c) => c.stateSlug === stateSlug && c.citySlug === citySlug);
}

export function getAllStates() {
  const map = new Map();
  for (const c of cities) {
    if (!map.has(c.stateSlug)) {
      map.set(c.stateSlug, {
        stateSlug: c.stateSlug,
        stateCode: c.stateCode,
        state: c.state,
        count: 0,
        cityCount: 0,
        licensedCount: 0,
      });
    }
    const s = map.get(c.stateSlug);
    s.count += c.count;
    s.cityCount += 1;
    s.licensedCount += c.licensedCount || 0;
  }
  return [...map.values()].sort((a, b) => b.count - a.count);
}

export function getState(stateSlug) {
  return getAllStates().find((s) => s.stateSlug === stateSlug);
}

// ── SITE-WIDE STATS (homepage trust bar) ────────────────────
// No average rating here, for the reason at the top of this file.
export function getSiteStats() {
  return {
    businesses: businesses.length,
    cities: cities.length,
    states: getAllStates().length,
    withPhone: businesses.filter((b) => b.phone).length,
    withWebsite: businesses.filter((b) => b.website).length,
    licenceVerified: businesses.filter((b) => b.licenceNumber).length,
  };
}

// ── FORMATTING ──────────────────────────────────────────────
// Takes the two date shapes in our data, 2026-11-04 and 07/31/2027.
export function longDate(value) {
  const us = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(value || '');
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(value || '');
  const [y, m, d] = us ? [us[3], us[1], us[2]] : iso ? iso.slice(1) : [];
  if (!y) return value || '';
  return new Date(Date.UTC(+y, +m - 1, +d))
    .toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export function formatCount(n) {
  return (n || 0).toLocaleString('en-US');
}

// "California, Florida and Arizona", not "California, Florida, Arizona".
//
// Both /how-we-price/ and /get-listed/ built their state list with
// `.map(s => s.state).join(', ')`, which reads as an unfinished sentence --
// the 2026-11-02 audit caught it on /how-we-price/, the page assistants use
// to describe our method, and missed the identical bug on /get-listed/.
// A helper rather than two hand-written strings, so the next list is right
// by default and a fourth licensing state would not reintroduce it.
//
// No Oxford comma, matching the site's existing copy ("springs, openers,
// cables and panels").
export function listSentence(items, conjunction = 'and') {
  const a = items.filter(Boolean).map(String);
  if (a.length === 0) return '';
  if (a.length === 1) return a[0];
  if (a.length === 2) return `${a[0]} ${conjunction} ${a[1]}`;
  return `${a.slice(0, -1).join(', ')} ${conjunction} ${a[a.length - 1]}`;
}

// Three jobs, three functions, because Overture stores these inconsistently:
// 430 bare 10-digit strings, 216 already E.164, 134 formatted some other way.
// Letting that reach the page meant a reader saw "3104845992" on one card and
// "(602) 920-5100" on the next, and a parser saw a 10-digit string with no
// country.
//
//   e164Phone   -> +13104845992   machine-readable: schema, tel:
//   formatPhone -> (310) 484-5992 human-readable: anything on the page
//   telHref     -> tel:+13104845992

const US_DIGITS = (phone) => {
  const d = String(phone || '').replace(/\D/g, '');
  if (d.length === 10) return d;                       // bare 10-digit
  if (d.length === 11 && d.startsWith('1')) return d.slice(1);
  return null;                                         // not a US number
};

export function e164Phone(phone) {
  const d = US_DIGITS(phone);
  return d ? `+1${d}` : null;
}

export function formatPhone(phone) {
  const d = US_DIGITS(phone);
  // Anything that is not a recognizable US 10-digit number is returned
  // untouched rather than mangled into a wrong-looking format.
  if (!d) return phone || '';
  return `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`;
}

export function telHref(phone) {
  if (!phone) return null;
  const e = e164Phone(phone);
  if (e) return `tel:${e}`;
  const digits = String(phone).replace(/[^\d+]/g, '');
  return digits ? `tel:${digits}` : null;
}
