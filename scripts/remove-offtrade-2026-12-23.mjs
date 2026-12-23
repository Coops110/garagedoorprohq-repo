// ---------------------------------------------------------------
//  REMOVE OFF-TRADE LISTINGS, 2026-12-23
//
//  Seven listings that are not garage door companies, flagged by the
//  rebuild review, checked against their own websites, and removed on
//  Chris's yes, 2026-12-23. (Renewal by Andersen's Tempe page is dead, so
//  that one rests on the brand and its Los Angeles site.)
//
//  Same safety as remove-offtrade-2026-12-05.mjs: removal by id from the
//  fixed table below, refuses if an id now carries a different name.
//
//  Usage: node scripts/remove-offtrade-2026-12-23.mjs [--write]
import { readFileSync, writeFileSync } from 'node:fs';

const WRITE = process.argv.includes('--write');
const url = (p) => new URL(`../${p}`, import.meta.url);
const read = (p) => JSON.parse(readFileSync(url(p), 'utf8'));

const WHY = "Removed on Chris's yes, 2026-12-23, after its own website was checked.";
const APPROVED = [
  {
    id: '520749dc-5a0a-4d7f-bf89-94509e9e166b',
    name: 'Renewal by Andersen of Los Angeles',
    removedOn: '2026-12-23',
    reason: `Not a garage door company: it replaces windows and house doors. ${WHY}`,
  },
  {
    id: 'd4972728-829e-41b7-9028-71cf6ffa1959',
    name: 'Renewal By Andersen',
    removedOn: '2026-12-23',
    reason: `Not a garage door company: it replaces windows and house doors. ${WHY}`,
  },
  {
    id: '8ff5a97c-879d-4953-ab13-0d24964d5bea',
    name: 'ASSA ABLOY Entrance Systems',
    removedOn: '2026-12-23',
    reason: `Not a garage door company: it sells door access systems to businesses. ${WHY}`,
  },
  {
    id: 'c7a7b88e-14c5-45e1-a2b4-8374fe34eee9',
    name: 'LAFORCE',
    removedOn: '2026-12-23',
    reason: `Not a garage door company: it supplies commercial door frames, doors and hardware. ${WHY}`,
  },
  {
    id: 'b4a18158-5db9-46d6-a015-b53ff51058d5',
    name: 'Commercial Doorways LLC',
    removedOn: '2026-12-23',
    reason: `Not a garage door company: it supplies commercial doors, frames and hardware. ${WHY}`,
  },
  {
    id: 'af9001a4-8fba-4423-8abd-1896d2cf9653',
    name: 'Precision High Speed Doors',
    removedOn: '2026-12-23',
    reason: `Not a garage door company: it sells automatic doors to businesses. ${WHY}`,
  },
  {
    id: '1fe37844-236d-437b-a414-e77f1d770268',
    name: 'The Painters Custom Finishes',
    removedOn: '2026-12-23',
    reason: `Not a garage door company: it is a painting company. ${WHY}`,
  },
];

const businesses = read('src/data/businesses.json');
const removed = read('src/data/removed-listings.json');

const targets = [];
for (const a of APPROVED) {
  const b = businesses.find((x) => x.id === a.id);
  if (!b) {
    console.log(`  already removed, skipping: ${a.name}`);
    continue;
  }
  if (b.name !== a.name) {
    console.error(`id ${a.id} is now named "${b.name}", not "${a.name}". Refusing to remove the wrong record.`);
    process.exit(1);
  }
  targets.push([b, a]);
}

if (targets.length === 0) {
  console.log('\nNothing to do.');
  process.exit(0);
}

console.log(`Removing ${targets.length}:`);
for (const [b] of targets) console.log(`  ${b.name}: ${b.city}, ${b.stateCode} (${b.sourceCategory})`);
console.log(`  ${businesses.length} listings -> ${businesses.length - targets.length}`);

if (!WRITE) {
  console.log('\nDry run. Re-run with --write to apply.');
  process.exit(0);
}

const ids = new Set(APPROVED.map((a) => a.id));
const kept = businesses.filter((b) => !ids.has(b.id));
const rows = targets.map(([b, a]) => ({
  source: `/garage-door-repair/${b.stateSlug}/${b.citySlug}/${b.slug}/`,
  destination: `/garage-door-repair/${b.stateSlug}/${b.citySlug}/`,
  id: b.id,
  name: b.name,
  slug: b.slug,
  state: b.state,
  stateCode: b.stateCode,
  removedOn: a.removedOn,
  reason: a.reason,
}));
const alreadyLogged = new Set(removed.map((r) => r.id));
const newRows = rows.filter((r) => !alreadyLogged.has(r.id));

writeFileSync(url('src/data/businesses.json'), `${JSON.stringify(kept, null, 2)}\n`);
writeFileSync(
  url('src/data/removed-listings.json'),
  `${JSON.stringify([...removed, ...newRows].sort((a, b) => a.source.localeCompare(b.source)), null, 2)}\n`
);
console.log(`\nWritten. ${removed.length} logged removals -> ${removed.length + newRows.length}.`);
