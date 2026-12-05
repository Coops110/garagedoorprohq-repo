// ---------------------------------------------------------------
//  REMOVE OFF-TRADE LISTINGS, 2026-12-05
//
//  Three Arizona listings that are not garage door companies, flagged in
//  the 2026-11-20 copy rules sweep and removed on Chris's yes, 2026-12-05
//  ("Yes, all 5"). Two more from that flag were checked on their own
//  websites first and KEPT, because both do garage door repair:
//    - Security Door Gate and Fence, Scottsdale (securitygarageandgate.com,
//      "Garage Door Services in Scottsdale, AZ | Installation and Repair")
//    - OT Gates and Fence Repair, Los Angeles (otgatesandfence.com,
//      "Gate, Fence & Garage Door Repair in Los Angeles")
//
//  Same safety as remove-garage-cabinet-listings.mjs: removal by id from the
//  fixed table below, refuses if an id now carries a different name, skips
//  ids already gone, never acts on anything not listed.
//
//  Usage: node scripts/remove-offtrade-2026-12-05.mjs [--write]
import { readFileSync, writeFileSync } from 'node:fs';

const WRITE = process.argv.includes('--write');
const url = (p) => new URL(`../${p}`, import.meta.url);
const read = (p) => JSON.parse(readFileSync(url(p), 'utf8'));

const WHY = "Removed on Chris's yes, 2026-12-05, after the 2026-11-20 copy rules sweep flagged it.";
const APPROVED = [
  {
    id: 'f05c2105-596d-4165-96e5-2fe0a083502b',
    name: 'Pocket Door Frames by Christner Woodworkers',
    removedOn: '2026-12-05',
    reason: `Not a garage door company: it makes heavy-duty pocket door frames (woodworking). ${WHY}`,
  },
  {
    id: '5c1ee6eb-fa94-4202-b5a0-5499d7c9b751',
    name: 'Desert Star Pet Doors',
    removedOn: '2026-12-05',
    reason: `Not a garage door company: it installs pet doors. Its source category "garage_door_service" was wrong. ${WHY}`,
  },
  {
    id: '0a051086-88d8-41c6-bd17-786d5d389102',
    name: 'Affordable Pet Doors',
    removedOn: '2026-12-05',
    reason: `Not a garage door company: it installs pet doors. ${WHY}`,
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
