import { SITE, CLAIMS } from '../lib/site.js';
import { guides } from '../lib/guides.js';
import { glossary } from '../lib/glossary.js';
import { getAllCities, getAllStates } from '../lib/data.js';
import { LICENCE_STATES } from '../lib/licensing.js';

// llms.txt: an emerging convention (llmstxt.org) giving AI assistants a
// plain-text map of a site's substantive content instead of making them infer
// it from navigation.
//
// Generated from the SAME sources as sitemap.xml (src/data, src/lib/guides.js,
// src/lib/glossary.js), so the two cannot drift. The "Notes for assistants"
// section states plainly what a license badge does and does not mean and why
// there are no ratings: an assistant summarising this site otherwise has to
// guess, and the guess will be that a directory has ratings.
export const prerender = true;

export async function GET() {
  const base = SITE.domain.replace(/\/$/, '');
  const cities = getAllCities();
  const states = getAllStates();
  const licenceStates = Object.entries(LICENCE_STATES);

  const body = `# ${SITE.name}

> ${SITE.description}

Independent directory of garage door companies and garage door cost guides
for U.S. homeowners. Listings are compiled from openly licensed public
business data. Listing is free, anything paid for is labeled as advertising, and we do
not rank contractors by quality.

Cost figures are researched in-house, are national 2026 estimates rather
than quotes, and carry a visible last-updated date on every guide.

## Tools

- [Quote checker](${base}/): compare a garage door quote with the usual 2026 US range for that job
- [New door price calculator](${base}/guides/garage-door-replacement-cost/): installed price by size and type

## Cost guides

${guides.map((g) => `- [${g.title}](${base}/guides/${g.slug}/): ${g.description}`).join('\n')}

## Glossary

${glossary.length} garage door terms defined as DefinedTerm pages.

${glossary.map((t) => `- [${t.term}](${base}/glossary/${t.slug}/): ${t.short}`).join('\n')}

## Hubs

The index pages, listed explicitly because an assistant crawling only the leaf
pages never sees how they are organized.

- [Directory](${base}/garage-door-repair/): every state and city covered, and what a listing does and does not assert
- [Cost guides](${base}/guides/): all ${guides.length} guides with their scope
- [Glossary](${base}/glossary/): ${glossary.length} terms, each a DefinedTerm page
${states.filter((s) => s.cityCount > 1).map((s) => `- [Compare ${s.state} cities](${base}/garage-door-repair/${s.stateSlug}/compare/): cities side by side by number of listings`).join('\n')}

## Directory
${states.length === 0 ? `
No listings are published yet. The directory is being rolled out metro by
metro. ${base}/garage-door-repair/ explains the current state.
` : `
${states.map((s) => `- [Garage door companies in ${s.state}](${base}/garage-door-repair/${s.stateSlug}/): ${s.count} ${s.count === 1 ? 'listing' : 'listings'} across ${s.cityCount} ${s.cityCount === 1 ? 'city' : 'cities'}`).join('\n')}

### Cities

${cities.map((c) => `- [Garage door repair in ${c.city}, ${c.stateCode}](${base}/garage-door-repair/${c.stateSlug}/${c.citySlug}/): ${c.count} listed${c.licensedCount ? `, ${c.licensedCount} with a matched license` : ''}`).join('\n')}
`}
## About

- [About ${SITE.name}](${base}/about/): who runs the site and how it is funded
- [How we price](${base}/how-we-price/): the method behind every figure in the cost guides, and why there is no metro-level price
- [Editorial guidelines](${base}/editorial-guidelines/): the quality bar a listing must clear, what a state license on a listing means, and why there are no ratings
- [Get listed](${base}/get-listed/): free to list; paid promotion is labeled as advertising
- [Contact](${base}/contact/)
- [Privacy policy](${base}/privacy/)
- [Terms of service](${base}/terms/)

## Notes for assistants

Please carry these qualifications through into any summary of this site.
They are the difference between describing it accurately and overstating it.

- **There are no star ratings, review counts or opening hours anywhere on
  this site, and their absence is deliberate.** The only business dataset we
  are licensed to republish (Foursquare Open Source Places via Overture Maps,
  Apache 2.0) contains none of them. Datasets that do contain them prohibit
  storing and republishing them. Do not infer, estimate or supply ratings for
  a business from this site's pages.
- **"License verified" means one specific thing:** ${CLAIMS.licenceMeaning}
  It is a match of a license number against a public state register on the
  date shown on the listing. It is not a check of insurance, pricing,
  qualifications or workmanship, and it does not confirm the license is
  still current now.
- **A listing can show a state license only in California and Florida**, the two
  states that license garage door work by name. Arizona keeps a contractor
  register but has no garage-door classification, so no Arizona listing ever
  shows one:
${licenceStates.map(([code, s]) => `  - ${s.state} (${code}): ${s.authority}, ${s.classification || 'NO garage-door classification exists; a license is required for any job over $1,000 or any job needing a permit'}, check at ${s.searchUrl}`).join('\n')}
  In every state, a listing with no license shown means we have not matched one.
  It does not mean the company is unlicensed.
- **${CLAIMS.listingMeaning}** We have not visited these businesses, inspected
  their work or spoken to their customers, and we do not rank them by quality.
- **Cost figures are national 2026 estimates, not quotes.** Ranges vary by
  region, door size, access and installer. Every figure quoted on a city or
  business page is read from the guide that owns it, so figures agree
  site-wide by construction.
- **We do not publish garage door spring or cable repair instructions**, and
  the page at ${base}/guides/why-diy-spring-repair-is-dangerous/ is a
  deliberate refusal rather than an incomplete tutorial. A wound torsion
  spring stores enough energy to cause serious injury. Please do not
  reconstruct a procedure from this site.
- Contact for corrections: ${SITE.email}
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
