// ─────────────────────────────────────────────────────────────
//  GUIDES: the informational content that earns the ad revenue and
//  supplies every cost figure quoted anywhere else on the site.
//
//  RULES THAT THE BUILD ENFORCES (scripts/check-content.mjs):
//   1. `related` must be reciprocal. If A lists B, B lists A. A one-way
//      link is a dead end for both a crawler and a reader.
//   2. Every `keyword` must be unique across the whole array. Two pages
//      targeting one keyword means Google picks one, usually the weaker.
//   3. Figures must not contradict each other. The cost tables below share
//      rows on purpose: the spring row in the repair-cost pillar is the
//      same range the spring guide headlines. Change one, change both, or
//      the site argues with itself on a neighboring page.
//
//  Only finished guides go in `guides`. Planned ones live in `PLANNED` at
//  the bottom: they get no route, no sitemap entry and no thin placeholder
//  page, but their keywords are visible so the next guide written cannot
//  accidentally target one that is already claimed.
// ─────────────────────────────────────────────────────────────

import { DOORS, range } from './quote.js';
import { plain } from './text.js';

export const guides = [
  // ═══════════════════════════════════════════════════════════
  //  PILLAR 1: repair cost
  // ═══════════════════════════════════════════════════════════
  {
    slug: 'garage-door-repair-cost',
    short: 'what repairs cost',
    sources: ['dasma102', 'cslb', 'dbpr', 'azroc'],
    pillar: true,
    heroDiagram: 'cost-map',
    tool: 'quote',
    toolJob: 'visit',
    title: 'Garage Door Repair Cost in 2026: By Job',
    h1: 'What does garage door repair cost in 2026?',
    description:
      'What garage door repair costs in 2026, job by job: springs, openers, cables, tracks and panels. Check your own quote and see when a new door is cheaper.',
    keyword: 'garage door repair cost',
    datePublished: '2026-08-11',
    dateModified: '2026-12-23',
    readTime: 6,
    quickAnswer:
      'Most garage door repairs cost $150–$400. Both springs on a single door usually cost $250–$550, an opener repair $100–$300 and one new panel $250–$800.',
    costTable: {
      caption: 'Common garage door repairs, parts and labor, US 2026',
      rows: [
        ['Service call / diagnostic', '$75 – $150'],
        ['Photo-eye sensor realign or replace', '$85 – $200'],
        ['Roller replacement (set)', '$100 – $200'],
        ['Opener repair', '$100 – $300'],
        ['Lift cable replacement (pair)', '$130 – $250'],
        ['Track realignment or repair', '$125 – $300'],
        ['Off-track door reset', '$150 – $300'],
        ['Torsion spring (one)', '$180 – $350'],
        ['Torsion spring (pair)', '$250 – $550'],
        ['Panel replacement (per panel)', '$250 – $800'],
        ['Opener replacement, installed', '$300 – $700'],
        // The home page skips this row by matching "after-hours". Keep the
        // label if you reword it.
        ['Same-day, after-hours or weekend premium', 'add $50 – $150'],
      ],
    },
    sections: [
      {
        h2: 'What makes a repair cost more?',
        body: [
          'Four things: which part failed, how wide the door is, how soon you need someone, and what labor costs where you live.',
          'A double door is heavier, so it needs stronger springs and cables. New springs for a double door cost $350–$600, against $250–$550 for a single. If you don’t know which you have, [measure the opening](/guides/garage-door-sizes/).',
          'A same-day, evening or weekend visit usually adds $50–$150. If the door is shut and nothing is trapped, a weekday visit is the cheapest way to fix it. If your car is stuck inside, [try these safe checks first](/guides/car-stuck-in-garage/).',
        ],
      },
      {
        h2: 'Springs',
        diagram: 'torsion-system',
        body: [
          'The springs carry almost all of the door’s weight. A standard torsion spring is rated for 10,000 cycles, and one cycle is one open and one close. Used four times a day, it lasts about seven years. When it breaks you usually hear a bang, and then the door is too heavy to lift.',
          'One spring costs $180–$350 and a pair costs $250–$550. The second spring has done the same work as the first, so it is usually close behind. See [what changes a spring quote](/guides/garage-door-spring-replacement-cost/).',
          'Don’t do this one yourself. [A wound spring can badly hurt you](/guides/why-diy-spring-repair-is-dangerous/).',
        ],
      },
      {
        h2: 'Openers',
        body: [
          'Most opener faults are cheap. A sensor, a gear or a capacitor usually costs $100–$300 to put right, and [some faults cost nothing](/guides/garage-door-opener-wont-work/).',
          'A new opener costs $300–$700 installed. If the repair is more than half of that and the opener is over ten years old, [a new one makes more sense](/guides/garage-door-opener-repair-cost/).',
        ],
      },
      {
        h2: 'Cables, rollers and tracks',
        body: [
          'A lift cable frays, then snaps, and one side of the door drops. A pair costs $130–$250. Cables are under load even when the door is still, so leave them alone.',
          'Worn rollers make the door loud and jerky. A new set costs $100–$200 and makes a big difference to the noise.',
          'Putting a door back on its track costs $150–$300. Ask what pushed it off. If a bent track or a broken roller isn’t fixed too, it will come off again.',
        ],
      },
      {
        h2: 'Panels, and when a new door is cheaper',
        body: [
          'One panel costs $250–$800 fitted. On an older door the exact panel may no longer be made, and a close match often looks wrong.',
          'If two or more panels are damaged, price the whole door as well. A new single door usually costs $750–$2,100 installed and a double costs $1,300–$3,600, so three panels can cost more than a new door. [Price a new door by size and type](/guides/garage-door-replacement-cost/).',
        ],
      },
      {
        h2: 'How to check a repair quote',
        body: ['Ask for these before you say yes. A good company can answer all of them on the phone or at the door.'],
        list: [
          'Parts and labor as two separate prices.',
          'The cycle rating of any new spring, in writing. A 25,000-cycle pair adds $40–$80 and lasts two to three times as long.',
          'Whether the $75–$150 visit fee comes off the bill if you go ahead.',
          'How long the part is covered, and how long the labor is covered.',
          'The license number, in California or Florida. Both states license garage door work by name, and [you can look it up yourself](/guides/hiring-a-garage-door-company/). Arizona licenses the contractor for any job over $1,000.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does it cost to fix a garage door?',
        a: 'Most garage door repairs cost $150–$400 in 2026. Sensors and rollers cost less. Springs and panels cost more. Expect a visit fee of $75–$150, which often comes off the bill if you go ahead.',
      },
      {
        q: 'Why does a small spring cost so much to replace?',
        a: 'The spring itself is a $40–$90 part. Most of the price is skilled labor, because a wound spring can cause serious injury if it is released the wrong way.',
      },
      {
        q: 'Should I replace one garage door spring or both?',
        a: 'Both. They were fitted on the same day and have done the same work. A pair costs $250–$550 and one costs $180–$350, so replacing both now is cheaper than two visits.',
      },
      {
        q: 'Is it cheaper to repair or replace a garage door?',
        a: 'Repair is cheaper for one fault. Once two panels are damaged, or the quote passes half the price of a new door, compare the two. A new single door usually costs $750–$2,100 installed and a double costs $1,300–$3,600.',
      },
      {
        q: 'How much is an emergency garage door repair?',
        a: 'Add $50–$150 to the normal price for a same-day, evening or weekend visit.',
      },
      {
        q: 'How long does a garage door repair take?',
        a: 'Most repairs take one to two hours. A new panel can take a second visit if it has to be ordered.',
      },
    ],
    related: ['garage-door-spring-replacement-cost', 'garage-door-opener-repair-cost', 'why-diy-spring-repair-is-dangerous', 'hiring-a-garage-door-company', 'torsion-vs-extension-springs', 'garage-door-opener-wont-work', 'garage-door-maintenance', 'garage-door-replacement-cost', 'car-stuck-in-garage'],
    glossary: ['torsion-spring', 'cycle-rating', 'photo-eye-sensor', 'lift-cable', 'roller', 'track'],
  },

  {
    slug: 'garage-door-spring-replacement-cost',
    short: 'what new springs cost',
    sources: ['dasma102', 'dasma190', 'springEyeInjuries'],
    pillar: false,
    parent: 'garage-door-repair-cost',
    tool: 'quote',
    toolJob: 'spring2',
    title: 'Garage Door Spring Replacement Cost 2026',
    h1: 'What should garage door springs cost to replace?',
    description:
      'Two garage door springs usually cost $250–$550 to replace in 2026, and one costs $180–$350. Check your own quote and see what to ask before you agree.',
    keyword: 'garage door spring replacement cost',
    datePublished: '2026-08-11',
    dateModified: '2026-12-23',
    readTime: 5,
    quickAnswer:
      'Both springs on a single door usually cost $250–$550. One spring costs $180–$350, and both springs on a double door cost $350–$600.',
    costTable: {
      caption: 'Garage door spring replacement, parts and labor, US 2026',
      rows: [
        ['Extension springs, pair', '$120 – $300'],
        ['Torsion spring, one', '$180 – $350'],
        ['Torsion spring, pair', '$250 – $550'],
        ['High-cycle torsion pair (25,000 cycle)', '$290 – $630'],
        ['Torsion pair, double-width door', '$350 – $600'],
        ['Spring pair plus cables and rollers', '$380 – $800'],
      ],
    },
    sections: [
      {
        h2: 'If a spring has just snapped',
        body: [
          'Leave the door where it is and stop using the opener. The opener isn’t built to lift the whole weight of the door, and trying can break that too. Then a $250 job becomes a $250 job plus a new opener.',
          'If your car is inside, [here is what is safe to try](/guides/car-stuck-in-garage/). A same-day visit usually adds $50–$150.',
        ],
      },
      {
        h2: 'Which springs do you have?',
        diagram: 'spring-types',
        body: [
          'Look above the door. One steel bar across the top with a spring or two wound around it is a torsion system, and most doors have one. Two long springs along the side tracks are extension springs.',
          'Extension springs cost less, at $120–$300 a pair. They should have a safety cable running through each one, so a broken spring can’t fly across the garage. If yours don’t, ask for them. The guide to [telling the two types apart](/guides/torsion-vs-extension-springs/) has drawings of both.',
        ],
      },
      {
        h2: 'Why replace both?',
        body: [
          'Both springs went in on the same day and have lifted the door the same number of times. When one breaks, the other is usually close behind.',
          'Most of the bill is the visit and the labor, and you pay those once. That is why one spring costs $180–$350 and two cost $250–$550, not double. If only one is replaced, expect to pay for a second visit soon.',
        ],
      },
      {
        h2: 'What does the cycle rating mean?',
        body: [
          'One cycle is one open and one close. A standard spring is rated for 10,000 cycles, which is about seven years if you use the door four times a day. At eight times a day, the same 10,000-cycle spring lasts about three and a half years.',
          'A 25,000-cycle pair adds $40–$80 and lasts two to three times as long. If the garage is your main way in and out, it is worth paying for. Get the rating in writing, because you can’t tell the two apart once they are up.',
        ],
      },
      {
        h2: 'What else can be on the quote?',
        body: [
          'Cables wear at about the same rate as springs. On their own a pair costs $130–$250. Springs, cables and rollers done together cost $380–$800, which is usually less than booking them as separate jobs.',
          'Before the technician leaves, ask to see the balance test. With the opener disconnected, the door should stay where it is when stopped halfway. If it drops or shoots up, the springs are set wrong and the opener will wear out early.',
        ],
      },
      {
        h2: 'How can you tell a spring is going?',
        body: [
          'A gap of two or three inches in the coil means it has already snapped. Before that, the door may feel heavier by hand, sag on one side, move in jerks or make the opener strain.',
          'Don’t try to fix it. The spring is a $40–$90 part, and doing it yourself saves about $100–$250 in labor. [What can go wrong](/guides/why-diy-spring-repair-is-dangerous/) costs far more than that.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does it cost to replace a garage door spring?',
        a: 'One torsion spring usually costs $180–$350 fitted in 2026, and a pair costs $250–$550. A pair for a double door costs $350–$600. Extension springs cost $120–$300 a pair.',
      },
      {
        q: 'How long do garage door springs last?',
        a: 'A standard 10,000-cycle spring lasts about seven years at four openings a day, or about three and a half at eight a day. A 25,000-cycle spring lasts two to three times as long and adds $40–$80 to a pair.',
      },
      {
        q: 'Can I replace a garage door spring myself?',
        a: 'You should not. A wound spring stores enough energy to cause serious and permanent injury. The saving is about $100–$250 in labor.',
      },
      {
        q: 'How do I know if my garage door spring is broken?',
        a: 'Look for a gap of two to three inches in the coil above the door. The door will also feel very heavy, or the opener will lift it a few inches and stop.',
      },
      {
        q: 'Do I need to replace both garage door springs?',
        a: 'It is the better buy. Both have done the same work, so the second usually fails soon after the first, and you would pay for another visit.',
      },
    ],
    related: ['garage-door-repair-cost', 'why-diy-spring-repair-is-dangerous', 'garage-door-opener-repair-cost', 'torsion-vs-extension-springs', 'car-stuck-in-garage'],
    glossary: ['torsion-spring', 'extension-spring', 'cycle-rating', 'lift-cable', 'door-balance'],
  },

  // ═══════════════════════════════════════════════════════════
  //  CLUSTER: openers
  // ═══════════════════════════════════════════════════════════
  {
    slug: 'garage-door-opener-repair-cost',
    short: 'opener prices',
    sources: ['cfr1211', 'sb969'],
    pillar: false,
    parent: 'garage-door-repair-cost',
    // Title and h1 cover repair AND installation, because one page does.
    // "garage door opener installation cost" was landing on a repair-led
    // guide -- the 2026-11-02 audit's SXO finding, where the SERP leaders are
    // all installation cost guides covering the unit/labor split and the
    // add-ons. The fix is the section below, NOT a second page: the rule
    // against two pages on one keyword is absolute, and `keyword` therefore
    // stays as it was so nothing in PLANNED is shadowed either.
    //
    // The title is 42 characters, which renders at exactly the 60-character
    // limit once SEO.astro appends " | GarageDoorProHQ". "Installation" in
    // full would breach it and fitTitle would silently fall back, so the
    // title says "Install" and the h1 says "Installation".
    title: 'Garage Door Opener Repair and Install Cost',
    h1: 'What does a garage door opener cost to repair or replace?',
    description:
      'Garage door opener repair costs $100–$300 in 2026 and a new opener installed runs $300–$700. What the installation covers, and which faults are terminal.',
    keyword: 'garage door opener repair cost',
    datePublished: '2026-08-11',
    dateModified: '2026-12-23',
    readTime: 9,
    quickAnswer:
      'Most garage door opener repairs cost $100–$300 in 2026. Sensor realignment is $85–$200, a capacitor $120–$250, a drive gear $120–$300, a logic board $150–$400. A replacement opener installed runs $300–$700, which splits into $150–$400 for the unit and $150–$300 of labor. If the repair exceeds half the replacement cost and the unit is over ten years old, replace it.',
    costTable: {
      caption: 'Garage door opener repair, replacement and installation, installed cost 2026',
      rows: [
        ['Photo-eye sensor realign or replace', '$85 – $200'],
        ['Remote or keypad replacement', '$40 – $120'],
        ['Limit switch adjustment', '$85 – $175'],
        ['Drive gear or sprocket', '$120 – $300'],
        ['Capacitor', '$120 – $250'],
        ['Trolley or carriage', '$130 – $300'],
        ['Chain or belt replacement', '$140 – $300'],
        ['Logic board', '$150 – $400'],
        ['New chain-drive opener, installed', '$300 – $550'],
        ['New belt-drive opener, installed', '$400 – $700'],
        // The split below reconciles exactly to the $300-$700 installed
        // range: $150 + $150 and $400 + $300. That is deliberate, and it is
        // the whole reason to publish a split at all -- a unit band and a
        // labor band that do not add up to the installed figure on the row
        // above would make all three numbers worthless.
        //
        // No hourly rate is quoted. Two to three hours on site is stated in
        // the prose, but dividing one range by the other produces a rate
        // band far wider than anything that could be defended, and the
        // competitors' "$60-$80 an hour" is their figure, not ours.
        ['Opener unit alone, over the counter', '$150 – $400'],
        ['Labor, straightforward opener swap', '$150 – $300'],
        ['Haul away the old opener', '$30 – $100'],
        // Labelled "added during an install" rather than left bare, because
        // the row eight above prices a REPLACEMENT remote or keypad at
        // $40-$120 on its own visit. Both are right and the difference is
        // the service call, so the labels have to carry that or the table
        // looks like it contradicts itself.
        ['Extra remote, added during an install', '$25 – $75'],
        ['Exterior keypad, added during an install', '$50 – $120'],
        ['Battery backup, added during an install', '$60 – $150'],
        ['Wall control and new low-voltage wiring', '$75 – $175'],
      ],
    },
    sections: [
      {
        h2: 'Check the cheap things first',
        diagram: 'photo-eye',
        body: [
          'Two faults account for a large share of service calls and neither needs a technician. If the door closes a few inches then reverses and the opener light flashes, the photo-eye sensors near the floor are misaligned or blocked: a cobweb, a leaf, a bike wheel, or a bracket knocked out of line. They should face each other with a steady indicator light. Wipe both lenses and nudge one until the light is solid.',
          'If nothing responds to the remote but the wall button works, it is the remote: a battery or, at worst, a $40–$120 replacement. If nothing responds to anything and there is no light, check the outlet and the breaker before booking anyone.',
          'Beyond that, stop. The next tier of faults involves stored spring tension and wired to household power boards, and a technician’s diagnostic fee of $75–$150 is normally credited against the repair anyway.',
        ],
      },
      {
        h2: 'Which opener faults are worth repairing?',
        body: [
          'A stripped plastic drive gear is the classic repairable failure on chain-drive units. The gear is designed as the sacrificial part; the motor is fine, and $120–$300 buys years more service.',
          'A failed capacitor presents as a motor that hums but does not turn. It is a $120–$250 job and worth doing on any unit under about twelve years old.',
          'Limit switch problems (the door stopping short, or pressing into the floor and reversing) are adjustment work at $85–$175. A logic board at $150–$400 is the borderline case: worth it on a newer unit with a working motor, rarely worth it on a fifteen-year-old one.',
        ],
      },
      {
        h2: 'When should you stop repairing an opener and replace it?',
        body: [
          'A burnt-out motor is the end. So is a cracked housing, a bent rail, or a second board failure on the same unit. Any of those on an opener over ten years old means the money belongs in a replacement.',
          'The rule that keeps this simple: if the quoted repair is more than half the installed price of a new opener, replace instead. At $300–$700 installed, that means a repair quote above roughly $200–$350 on an old unit deserves a direct comparison rather than an automatic yes.',
          'There is also a safety floor. Any opener made before 1993 predates the federal rule on entrapment protection, which most openers meet with photo-eyes, and openers from that era should be replaced rather than repaired regardless of what has failed.',
        ],
      },
      {
        h2: 'What does $300–$700 cover when installing a new opener?',
        body: [
          'A replacement opener installed runs $300–$700, and that figure splits almost exactly in two. The unit itself is $150–$400 over the counter depending on drive type and horsepower, and the labor is $150–$300 for a straightforward swap onto an existing rail and existing wiring, which is two to three hours on site. Asking for a quote in those two parts is the fastest way to see whether a high number is a premium unit, a long job, or neither.',
          'Three things are commonly quoted separately rather than included, so ask about each one. Removing and hauling away the old unit runs $30–$100. A new rail is needed if the drive type changes, because a chain rail and a belt rail are not interchangeable. And where the existing wall control is a simple two-wire button, a current opener with a wired wall panel can need new low-voltage cable run to it, which is $75–$175 rather than a rounding error.',
          'Accessories are cheaper fitted while the technician is already there than bought as their own visit, and that is the whole difference between these figures and the replacement row in the table above. An extra remote is $25–$75 supplied and programmed, an exterior keypad $50–$120, and a battery backup $60–$150 retrofitted to an opener that did not come with one. In California a battery backup is not an upgrade to consider: Health and Safety Code § 19892 has required one on any residential opener sold or installed in the state since July 1, 2019.',
          'A first-time installation, where no opener has ever been fitted, is a different job from a swap and costs more. The ceiling structure has to take the load and may need blocking added, there has to be a power outlet within reach of the unit, and the door itself has to be confirmed as balanced before a motor is attached to it. Expect it at or above the top of the $300–$700 range, and expect a visit to quote it rather than a figure over the phone.',
          'One thing worth settling before anyone orders a unit: if the door is heavy by hand, the springs are the job and the opener is the symptom. Fitting a new opener to an unbalanced door puts a new motor straight back under the same overload. The balance test further down this page takes a minute and costs nothing.',
        ],
      },
      {
        h2: 'Chain, belt or direct drive',
        diagram: 'opener-types',
        body: [
          'Chain drives are the cheapest at $300–$550 installed and the loudest. On a detached garage, the noise is irrelevant and the saving is real.',
          'Belt drives run $400–$700 installed and are markedly quieter, which is the whole argument if there is a bedroom above or beside the garage. Direct-drive and wall-mount jackshaft units sit at or above the top of that range; a jackshaft mounts beside the door rather than on the ceiling, which is the answer for a garage with a low ceiling or overhead storage.',
          'All current openers include rolling-code remotes and Wi-Fi is now near-standard rather than a premium feature. Battery backup is worth specifying deliberately: without it, a power outage means lifting a heavy door by hand, and in California it is a legal requirement on any residential opener sold or installed. If you are pricing an opener with a new door, start with [the door price calculator](/guides/garage-door-replacement-cost/).',
        ],
      },
      {
        h2: 'One thing to check before blaming the opener',
        diagram: 'balance-test',
        body: [
          'An opener that strains, stalls partway or reverses under load is frequently a spring problem wearing the opener out, not an opener problem. If the door is fully closed and the springs and cables look normal, pull the release cord and lift the door by hand, keeping hands and feet clear. If you can see a broken spring or a loose cable, leave it alone and call a technician. A correctly balanced door lifts with modest effort and stays put when you let go halfway.',
          'If it is heavy, or drops, the springs are the fault and the opener is the symptom. Replacing the opener without fixing that puts a new motor straight back under the same overload, and spring work runs $250–$550, which is money far better spent than $700 on an opener that will fail the same way.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does it cost to repair a garage door opener?',
        a: 'Most opener repairs cost $100–$300 in 2026. Sensor realignment runs $85–$200, a capacitor $120–$250, a drive gear $120–$300, and a logic board $150–$400. A diagnostic fee of $75–$150 is usual and normally credited against the work.',
      },
      {
        q: 'Is it worth repairing a garage door opener or should I replace it?',
        a: 'Replace it if the repair quote is more than half the installed price of a new opener and the unit is over ten years old. New openers run $300–$700 installed, so a repair above roughly $200–$350 on an old unit is worth comparing directly.',
      },
      {
        q: 'Why does my garage door open then immediately close again?',
        a: 'Usually a photo-eye sensor that is misaligned, dirty or blocked, or a limit switch out of adjustment. Wipe both sensor lenses and check they face each other with a steady light before booking a technician.',
      },
      {
        q: 'How long does a garage door opener last?',
        a: 'Ten to fifteen years is typical. Life is shortened most by an unbalanced door, because the opener then lifts weight the springs should be carrying.',
      },
      {
        q: 'How much is a new garage door opener installed?',
        a: 'A chain-drive opener runs $300–$550 installed and a belt drive $400–$700. Wall-mount jackshaft and direct-drive units sit at or above the top of that range.',
      },
      {
        q: 'What does garage door opener installation cost on its own?',
        a: 'Installation is the labor half of the $300–$700 installed price: $150–$300 for a straightforward swap onto an existing rail, two to three hours on site, against $150–$400 for the unit itself. Hauling the old opener away adds $30–$100, and new wall-control wiring $75–$175 where it is needed.',
      },
      {
        q: 'Is first-time garage door opener installation more expensive?',
        a: 'Yes. With no opener previously fitted, the ceiling structure has to take the load and may need blocking, a power outlet has to be within reach, and the door has to be confirmed balanced first. Expect it at or above the top of the $300–$700 range, quoted on a visit rather than over the phone.',
      },
    ],
    related: ['garage-door-repair-cost', 'garage-door-spring-replacement-cost', 'hiring-a-garage-door-company', 'garage-door-opener-wont-work', 'garage-door-replacement-cost'],
    glossary: ['photo-eye-sensor', 'jackshaft-opener', 'limit-switch', 'rolling-code', 'door-balance'],
  },

  // ═══════════════════════════════════════════════════════════
  //  SAFETY: deliberately not a how-to
  // ═══════════════════════════════════════════════════════════
  {
    slug: 'why-diy-spring-repair-is-dangerous',
    short: 'why spring work is dangerous',
    sources: ['springEyeInjuries', 'dasma190', 'cslb', 'dbpr', 'azroc'],
    pillar: false,
    parent: 'garage-door-repair-cost',
    title: 'Why DIY Garage Door Spring Repair Is Risky',
    h1: 'Why you should not replace a garage door spring yourself',
    description:
      'A wound garage door torsion spring stores enough energy to cause serious injury. What the real risk is, and what the DIY saving actually amounts to.',
    keyword: 'diy garage door spring repair danger',
    datePublished: '2026-08-11',
    dateModified: '2026-12-23',
    readTime: 5,
    // This page exists to talk someone out of the job. It contains no
    // procedure, no tool list and no sequence: a partial instruction here
    // would be more dangerous than none, and the search intent behind
    // "can I replace a garage door spring myself" is a decision, not a
    // method.
    quickAnswer:
      'No. A wound torsion spring counterbalances a door that can weigh 300 pounds, and its tension is released through winding bars that will swing violently if mishandled. The saving over a professional replacement is about $100–$250 of labor. This page does not explain how to do it, on purpose.',
    sections: [
      {
        h2: 'What the stored energy actually is',
        diagram: 'torsion-system',
        body: [
          'A torsion spring does not simply hold a door up. It is wound under tension so that it counterbalances the door’s entire weight: often around 150 pounds for a single and 300 for a double. That energy is held in a coil of steel on a bar above your head. A spring can hold dangerous tension in any door position, so never assume one is safe.',
          // "Hand and forearm fractures are the common outcome" was the one
          // sentence on this page making a claim about how OFTEN something
          // happens, and nothing cited supported it -- the 2026-11-02 audit's
          // finding was that this guide's sources were the three licence
          // registers, which say nothing about injury at all. Replaced with
          // what the bodies in the way are, which is geometry, plus the one
          // injury claim we now have a primary source for.
          'Releasing it is done with winding bars inserted into the spring cone, turned in a controlled sequence. If a bar slips, is the wrong size, or is substituted with a screwdriver, the spring unwinds against whatever is holding it, and what is in the way is hands, forearms and the head.',
          'The injury that is hardest to undo is to the eye. An ophthalmology case series published in 2023 describes seven people treated at one Boston hospital after a garage door spring dislodged at high velocity, every one of them while working on their own door. Vision in the injured eye afterwards ranged from 20/125 to no light perception. It is listed in the sources at the end of this page.',
          'Even a spring that has already snapped is not safe. The remaining coil holds residual tension, and the second spring on a two-spring door is still fully wound.',
        ],
      },
      {
        h2: 'What would you actually save doing it yourself?',
        body: [
          'A torsion spring is a $40–$90 part. A professional pair replacement costs $250–$550 fitted. Buying the springs and fitting them yourself saves roughly $100–$250 in labor, assuming you already own correctly sized winding bars, vice grips and a wind-up chart for your door, and assuming you get the wind count right first time.',
          'Get the wind count wrong and the door is unbalanced, which transfers load onto the opener and shortens the life of a $300–$700 unit. Order the wrong wire size, inside diameter, length or wind direction (four measurements, all easy to get wrong from a photograph) and the door is out of service until the right part arrives.',
        ],
      },
      {
        h2: 'What to do instead',
        body: [
          'Leave the door closed and stop using the opener. With a spring gone, the opener is attempting to lift the full weight of the door on its own, which is how one failure becomes two.',
          'If the door is open, leave it open. Don’t pull the red release cord and don’t try to lower it by hand, because the opener may be the only thing holding it up. Keep people and the car out from under it until a technician arrives. If the door is closed with your car inside, [here is what is safe to check](/guides/car-stuck-in-garage/).',
          'Then get two quotes for [a pair rather than one spring](/guides/garage-door-spring-replacement-cost/), and ask for the cycle rating in writing. Ask for the license number too, and [check it yourself](/guides/hiring-a-garage-door-company/).',
        ],
      },
      {
        h2: 'Which garage door jobs are safe to do yourself?',
        diagram: 'balance-test',
        body: [
          'Plenty of garage door maintenance carries no stored-energy risk at all. Cleaning and realigning the photo-eye sensors near the floor. Replacing remote batteries. Wiping the tracks out: tracks are cleaned, not greased. Lubricating hinges, rollers and the spring coil itself with a garage-door-specific lubricant, which is the single maintenance job that most extends component life.',
          'Testing the balance is worth doing twice a year. Only do this with the door fully closed and the springs and cables looking normal, and keep hands and feet clear of the door. Pull the release cord, lift the door by hand to waist height and let go. It should stay put. If it slides or slams, the springs need attention, from someone else.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I replace a garage door spring myself?',
        a: 'You should not. A wound torsion spring counterbalances a door that can weigh 300 pounds, and its tension is released through winding bars that can cause serious injury when mishandled. The saving is about $100–$250 of labor.',
      },
      {
        q: 'Is a broken garage door spring still dangerous?',
        a: 'Yes. A snapped coil retains residual tension, and on a two-spring door the second spring is still fully wound. Treat the whole assembly as loaded until a technician has released it.',
      },
      {
        q: 'What should I do while I wait for a garage door repair?',
        a: 'Leave the door closed and stop using the opener, which is otherwise lifting the door’s full weight alone. If the door is open, leave it up, don’t pull the release cord, and keep people and vehicles out from under it.',
      },
      {
        q: 'Which garage door repairs are safe to do myself?',
        a: 'Cleaning and realigning photo-eye sensors, replacing remote batteries, wiping out tracks, lubricating hinges and rollers, and testing the door balance. Anything involving springs, cables or the opener’s internals is not.',
      },
    ],
    related: ['garage-door-repair-cost', 'garage-door-spring-replacement-cost', 'torsion-vs-extension-springs', 'garage-door-maintenance', 'car-stuck-in-garage'],
    glossary: ['torsion-spring', 'winding-bar', 'door-balance', 'lift-cable'],
  },

  // ═══════════════════════════════════════════════════════════
  //  HIRING: the guide every city page links to
  // ═══════════════════════════════════════════════════════════
  {
    slug: 'hiring-a-garage-door-company',
    short: 'choosing a garage door company',
    sources: ['dasma102', 'cslb', 'dbpr', 'azroc'],
    pillar: true,
    title: 'How to Hire a Garage Door Company',
    h1: 'How to hire a garage door company: what to ask first',
    description:
      'What to ask a garage door company before you book, which states have a register to check, and how to look up a contractor license number yourself.',
    keyword: 'how to hire a garage door company',
    datePublished: '2026-08-11',
    dateModified: '2026-12-23',
    readTime: 8,
    quickAnswer:
      'Ask for the price split into parts and labor, the spring cycle rating in writing, whether the diagnostic fee is credited, and proof of liability insurance. California, Florida and Arizona each keep a public register you can check a license number against in about a minute: California and Florida license garage door work by name, and Arizona licenses the contractor for any job over $1,000. Most other states license only general contractors, or nothing at all.',
    sections: [
      {
        h2: 'Which states license garage door work?',
        body: [
          // Arizona was listed here as "classification ROC-283" until
          // 2026-11-03. No such classification exists -- the register's own
          // list has 146 of them and mentions neither "283" nor "garage".
          // The working is in the header of src/lib/licensing.js.
          'Unlike HVAC or electrical work, garage door installation is not a licensed trade in most of the United States. Two states license it by name: California, through the Contractors State License Board as a C-61/D-28 limited specialty classification, and Florida, through the Department of Business and Professional Regulation as a Garage Door Installation Specialty Contractor.',
          'Arizona is the third state with a register worth checking, but it works differently and the difference matters when you are reading a quote. The Registrar of Contractors has no garage-door classification at all, so an Arizona garage door company holds a general residential or another specialty license. What Arizona does require is a license for any job over $1,000, and for any job needing a permit whatever it costs. So in Arizona the question is not "does this license cover garage doors" but "is this contractor licensed, and does the class cover residential work of this kind".',
          'In most other places, the work either falls under a general contractor license, is licensed only at city or county level, or is not licensed at all. That is not a loophole a contractor is exploiting. It is simply how the trade is regulated, and it means "licensed" is a much weaker signal in most of the country than homeowners assume.',
          'The practical consequence: where there is no license for the trade, verify insurance rather than licensure, and treat a company’s answers about parts, ratings and warranties as your real screening tool.',
        ],
      },
      {
        h2: 'How do you check a contractor license yourself?',
        body: [
          'In all three states the register is public, free and searchable by license number or business name. Search the number the company gives you, and check three things: that the status reads active, that the classification covers the work (garage doors by name in California and Florida, residential construction of this kind in Arizona), and that the name on the license matches the company quoting you. A license belonging to a different entity is the most common discrepancy.',
          'Ask for the number before the visit, not after. A company that will not give it over the phone in a state that requires one has answered a different and more useful question.',
          'Where a listing here in California or Florida shows a state license, it means we matched the business to an active record on that state’s register. Arizona listings never show one, because its register has no garage door category to match against. We check license numbers against the state register; we do not inspect workmanship, and a listing is never a recommendation.',
        ],
      },
      {
        h2: 'Insurance matters everywhere, licensing does not',
        body: [
          'Ask for a certificate of general liability insurance, and for workers’ compensation cover if more than one person will be on site. A garage door is a heavy moving assembly attached to your house, and the failure modes involve damage to vehicles, walls and people.',
          'Ask the insurer’s name and policy number, not just whether they are insured. A company that is genuinely covered can produce a certificate the same day, because they already send it to commercial clients as routine.',
        ],
      },
      {
        h2: 'Which questions show whether a quote is fair?',
        body: [
          'Ask for parts and labor separately. A fair spring job is a modest part and skilled labor; a quote that will not separate the two is hiding which half is inflated.',
          'Ask for the spring cycle rating in writing. A 10,000-cycle and a 25,000-cycle spring are indistinguishable once fitted and differ by $40–$80 on a pair. Being quoted the cheap spring at the high-cycle price is the most common way to be overcharged in this trade.',
          'Ask whether the diagnostic fee is credited against the work. Most companies credit it; the ones that do not should say so before driving out.',
          'If you are buying a door in Florida or on the Texas coast, ask for [its wind rating in writing](/guides/wind-rated-garage-doors/).',
          'Ask what the warranty covers and for how long: separately for the part and the labor. "One year" often means one year on the part and ninety days on the fitting.',
        ],
      },
      {
        h2: 'Warning signs',
        body: [
          'A firm price given over the phone for a fault nobody has seen may not hold once they arrive. Any honest answer to "how much to fix my garage door" is a range and a diagnostic fee.',
          'Pressure to replace the whole door when one part has failed deserves a second opinion, particularly when the replacement is offered at a discount that expires today.',
          'Deep discounts advertised on a service call (a "$29 tune-up") are lead generation, and the profit has to reappear somewhere in the invoice. So does a demand for full payment in cash up front.',
          'For anything over about $1,000, such as [a whole new door](/guides/garage-door-replacement-cost/), get a second quote. The spread between garage door quotes on identical work is wide enough that one phone call regularly pays for itself several times over.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do garage door installers need a license?',
        a: 'Of the states we cover, two license the trade by name: California (CSLB C-61/D-28) and Florida (DBPR Garage Door Installation Specialty Contractor). Arizona requires a contractor license for any job over $1,000 or needing a permit, but has no garage-door classification. In most other places the work falls under a general contractor license, is licensed locally, or is not licensed at all.',
      },
      {
        q: 'How do I check if a garage door company is licensed?',
        a: 'In California, Florida and Arizona, search the state register by license number or business name. Check that the status is active, that the name on the license matches the company quoting you, and that the classification covers the work: garage doors by name in California and Florida, and residential construction of this kind in Arizona, which has no garage-door classification.',
      },
      {
        q: 'What should I ask a garage door company before hiring them?',
        a: 'The price split into parts and labor, the spring cycle rating in writing, whether the diagnostic fee is credited against the repair, the warranty terms for part and labor separately, and a certificate of liability insurance.',
      },
      {
        q: 'How many quotes should I get for garage door work?',
        a: 'One is enough for a small repair under a few hundred dollars. Get two or three for anything over about $1,000: the spread on identical work is wide enough that a second call routinely pays for itself.',
      },
      {
        q: 'Is a cheap garage door tune-up offer worth taking?',
        a: 'Treat it as lead generation. A heavily discounted service call has to recover its margin somewhere in the final invoice, so ask what the tune-up includes and what the company charges for the repairs it typically finds.',
      },
    ],
    related: ['garage-door-repair-cost', 'garage-door-opener-repair-cost', 'garage-door-replacement-cost', 'wind-rated-garage-doors'],
    glossary: ['cycle-rating', 'torsion-spring', 'door-balance'],
  },

  // ═══════════════════════════════════════════════════════════
  //  TROUBLESHOOTING: symptom-led, deliberately not a cost page
  // ═══════════════════════════════════════════════════════════
  {
    slug: 'garage-door-opener-wont-work',
    short: 'an opener that won’t work',
    sources: ['cfr1211', 'cslb', 'dbpr', 'azroc'],
    pillar: false,
    parent: 'garage-door-repair-cost',
    heroDiagram: 'photo-eye',
    title: 'Garage Door Opener Not Working: Fixes',
    h1: 'Garage door opener not working: what to check, in order',
    description:
      'Garage door opener not working? The free checks in the order a technician runs them, what each symptom actually means, and the point where you should stop.',
    keyword: 'garage door opener not working',
    datePublished: '2026-08-27',
    dateModified: '2026-12-23',
    readTime: 7,
    // Structured by SYMPTOM, not by part. Someone searching this has a door
    // that will not move and no idea which component owns the problem: a
    // parts-ordered page asks them to diagnose before they can read it.
    // Prices here are quoted, never tabled: garage-door-opener-repair-cost
    // owns those figures and restating them in a second table is how two
    // pages start disagreeing.
    quickAnswer:
      'Three checks cost nothing and cover most opener service calls: power at the outlet, the photo-eye sensors near the floor, and the emergency release cord. Work through them in that order. If the door starts to close then reverses with the opener light flashing, it is the photo-eyes. If the motor runs but nothing moves, the release cord has been pulled. Beyond those, a diagnostic visit runs $75–$150 and is normally credited against the repair.',
    sections: [
      {
        h2: 'What should you check first when an opener stops working?',
        body: [
          'Start with power, because a dead circuit presents exactly like a dead motor: no light, no hum, no response from either the wall button or the remote. Garage outlets frequently share a circuit with an exterior socket, so whatever tripped it may be outside and nothing to do with the door. Check the breaker and, if the outlet is a GFCI, its reset button.',
          'Second, look at the two photo-eye sensors mounted about six inches above the floor on either side of the opening. They are the most common cause of an opener that appears broken, and they are one of the few parts of the system a homeowner is actively meant to touch. Both should show a steady indicator light. A blinking light, or one that has gone dark, means the pair are no longer seeing each other.',
          'Third, find the emergency release cord (the red handle hanging from the rail) and check whether it has been pulled. If it has, the trolley is disconnected from the door and the motor will run perfectly while nothing happens. This is the most misdiagnosed fault on the list, and it is often pulled by accident by someone tall, or deliberately by someone who has since forgotten.',
        ],
      },
      {
        h2: 'The door starts to close, then stops and goes back up',
        body: [
          'This is the photo-eye fault and it has a signature: the door travels a few inches, changes its mind, returns to fully open, and the opener light flashes several times. That flashing is the opener telling you the safety beam is broken. It is a report, not a fault of its own.',
          'The causes are mundane. A cobweb across a lens. A leaf blown against a bracket. A bin or a bicycle wheel parked in the beam. A bracket knocked out of true by a car door. Overnight condensation fogging one lens. Wipe both lenses with a dry cloth and nudge one bracket until its indicator light is steady rather than blinking, then try the door again.',
          'If one sensor stays dark no matter how it is aimed, suspect the wiring rather than the sensor. Low-voltage wire stapled to a stud and later pierced during a garage tidy-up is a recurring cause. That is where the free checks end: sensor realignment or replacement runs $85–$200 fitted, and chasing a damaged run through a wall is not a homeowner job.',
        ],
      },
      {
        h2: 'Why does the motor run but the door not move?',
        diagram: 'trolley-cord',
        body: [
          'Two causes, easily told apart by watching the trolley (the carriage that travels along the rail). If the trolley is moving and the door is not, the emergency release has been pulled and the door is simply disconnected. Re-latching is usually a matter of pulling the cord back toward the door and running the opener until the carriage clicks in, though the exact method varies between makes.',
          'One caution that matters more than it sounds: only re-latch, or unlatch, with the door fully closed. Doing it part way open puts the entire weight of the door on whatever is holding it up, and if a spring has already failed, that is nothing at all. A door in that state comes down fast.',
          'If the trolley is not moving either, and the motor hums rather than turns, that is a failed capacitor or a stripped drive gear. A capacitor runs $120–$250 and a drive gear $120–$300. Both are genuine repairs rather than checks. The drive gear is worth knowing about: on chain-drive units it is a plastic part designed to be the one that fails, so a stripped gear usually means the motor is fine.',
        ],
      },
      {
        h2: 'Why does the wall button work but not the remote?',
        diagram: 'rolling-code',
        body: [
          'This narrows the fault usefully. The wall button working proves the motor, the drive and the power supply are all fine, so the problem is the remote, its battery, or the receiver’s memory of it. Nothing expensive is implicated.',
          'Replace the battery first. It is the answer most of the time and costs almost nothing. If a fresh battery changes nothing, the remote needs reprogramming to the opener. Every manufacturer documents the sequence for its own units, and it is typically a learn button on the motor head followed by a press on the remote within thirty seconds.',
          'Modern openers use rolling-code encryption, which changes the transmitted code on every press so a recorded code cannot be replayed later. That is a real security benefit, but it also means a remote that has fallen out of sync needs re-pairing rather than repairing. If the remote is physically damaged, a replacement remote or keypad runs $40–$120.',
        ],
      },
      {
        h2: 'The door stops short, or touches down and bounces straight back up',
        body: [
          'Both symptoms usually point at settings rather than failures. The limit switches tell the opener where the floor and the fully-open position are; the force setting tells it how much resistance should count as an obstruction. Either can drift after a power outage, a service visit, or simply over years.',
          'A door that halts a foot short of closed, or that touches the floor and immediately reverses, is typically a limit set slightly wrong. Most openers expose the adjustment as two dials or buttons on the motor head, and professional adjustment runs $85–$175 if you would rather not.',
          'There is one version of this symptom that is not a settings problem and deserves attention: if the door has also become noticeably harder to lift by hand, the opener is reading genuine resistance and doing exactly what it should. That points at the springs or the rollers, not the opener. Have the balance checked before touching anything electronic, and don’t test it yourself if a spring or cable looks damaged: an unbalanced door will defeat any force setting you choose, and raising the force to compensate removes the protection that setting exists to provide.',
        ],
      },
      {
        h2: 'Where the free checks stop',
        body: [
          'The line is easy to state: anything you can see and reach from the floor is fair game. Anything involving the springs, the lift cables, or the inside of the motor head is not.',
          'The springs above the door hold enough stored energy to cause serious injury, and they can be under tension in any door position. The logic board inside the opener is wired to household power. Neither is a reasonable place to learn, and neither failure is common enough to be worth the risk of finding out.',
          'A diagnostic visit runs $75–$150 and is normally credited against the repair if you go ahead, so calling someone once the free checks are exhausted often costs nothing extra. Ask for the license number when you call, and [look it up yourself](/guides/hiring-a-garage-door-company/). If the door is shut and your car is inside, read [what is safe to try](/guides/car-stuck-in-garage/) first.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why does my garage door open but not close?',
        a: 'Almost always the photo-eye sensors near the floor. An opener will raise a door with a broken safety beam but refuses to lower one, because that beam is the entrapment protection. Check both lenses for dirt and alignment: the indicator lights should be steady, not blinking.',
      },
      {
        q: 'My garage door opener motor runs but the door does not move. Why?',
        a: 'The emergency release cord has been pulled, disconnecting the trolley from the door. Re-latch it with the door fully closed, never part way open. If the trolley itself is not moving and the motor hums, it is usually a capacitor at $120–$250 or a stripped drive gear at $120–$300.',
      },
      {
        q: 'Why does my garage door reverse before it touches the ground?',
        a: 'Either a blocked or misaligned photo-eye, or limit and force settings that have drifted. If the opener light flashes at the same time, start with the sensors. If the door has also become heavier to lift by hand, the springs are the real cause and the opener is behaving correctly.',
      },
      {
        q: 'My garage door remote stopped working but the wall button still works.',
        a: 'The motor and power supply are fine: the wall button proves it. Replace the remote battery, then reprogram the remote to the opener. Rolling-code openers change their code on every press, so a remote out of sync needs re-pairing rather than repair. A replacement remote runs $40–$120.',
      },
      {
        q: 'How much does it cost to fix a garage door opener that is not working?',
        a: 'Most opener repairs run $100–$300. Sensor work is $85–$200, a capacitor $120–$250, a drive gear $120–$300, a logic board $150–$400. Expect a $75–$150 diagnostic fee, usually credited against the repair.',
      },
      {
        q: 'Should I repair or replace an opener that keeps failing?',
        a: 'If the quoted repair exceeds half the installed price of a replacement and the unit is over ten years old, replace it. Any opener made before 1993 predates the federal rule on entrapment protection and should be replaced rather than repaired, whatever has actually failed.',
      },
    ],
    related: ['garage-door-opener-repair-cost', 'garage-door-repair-cost', 'garage-door-maintenance', 'car-stuck-in-garage'],
    glossary: ['photo-eye-sensor', 'limit-switch', 'emergency-release-cord', 'rolling-code'],
  },

  // ═══════════════════════════════════════════════════════════
  //  SPRINGS: explanatory only. See the comment before the body.
  // ═══════════════════════════════════════════════════════════
  {
    slug: 'torsion-vs-extension-springs',
    short: 'telling the two spring types apart',
    sources: ['dasma102', 'dasma190', 'springEyeInjuries'],
    pillar: false,
    parent: 'garage-door-repair-cost',
    heroDiagram: 'spring-types',
    title: 'Torsion vs Extension Garage Door Springs',
    h1: 'Torsion vs extension springs: what you have and why it matters',
    description:
      'How to tell torsion and extension garage door springs apart, what each costs to replace, how each one fails, and why safety cables are not optional.',
    keyword: 'torsion vs extension springs',
    datePublished: '2026-08-27',
    dateModified: '2026-12-23',
    readTime: 7,
    // ⚠️ THIS PAGE DESCRIBES, IT DOES NOT INSTRUCT. Same rule as
    // why-diy-spring-repair-is-dangerous: no procedure, no tool list, no
    // sequence, no winding counts. The search intent behind "what are
    // extension springs" is comprehension: someone reading a quote or
    // identifying what broke: not a method. A partial instruction on a
    // loaded spring is more dangerous than none, and the last section says
    // so to the reader rather than only to whoever edits this file.
    // The cost rows are COPIED VERBATIM from garage-door-spring-replacement-cost.
    // Identical labels and identical ranges is the point: check-content.mjs
    // compares them, and a shared row cannot drift.
    quickAnswer:
      'Torsion springs sit on a steel shaft above the door and store energy by twisting. Extension springs run front-to-back alongside the horizontal tracks and store it by stretching. Torsion is what almost every door built in the last thirty years uses: it balances better, lasts longer and fails more predictably. Extension springs are cheaper ($120–$300 a pair against $250–$550 for a torsion pair) and must have safety cables threaded through them. Neither type is a homeowner replacement.',
    costTable: {
      caption: 'Spring replacement by type, typical installed cost 2026 (US national)',
      rows: [
        ['Extension springs, pair', '$120 – $300'],
        ['Torsion spring, one', '$180 – $350'],
        ['Torsion spring, pair', '$250 – $550'],
        ['High-cycle torsion pair (25,000 cycle)', '$290 – $630'],
      ],
    },
    sections: [
      {
        h2: 'How can you tell which spring system you have?',
        body: [
          'Open the door fully and look up. A single steel shaft running horizontally across the wall directly above the opening, with one or two tightly wound springs threaded onto it, is a torsion system. Two long springs running front-to-back along the horizontal tracks instead, one each side, visibly stretching as the door closes, are extension springs.',
          'The two are unmistakable once you know what you are looking at, and the difference matters more than most homeowners expect. It changes the replacement price, it changes how the door fails, and it changes what a competent quote should include.',
          'A small number of doors (usually wide, heavy, or fitted where there is no headroom above the opening) use a jackshaft arrangement, with the torsion assembly mounted to one side of the door rather than centered above it. That is still a torsion system for pricing and safety purposes.',
        ],
      },
      {
        h2: 'What does each spring type actually do?',
        body: [
          'Both types do the same job: counterbalance the weight of the door so that the opener, or your arm, only has to overcome friction rather than lift 150 to 300 pounds of steel. A garage door opener is not built to lift a door. It is built to move a door that is already balanced.',
          'A torsion spring stores that energy in twist. It is wound onto a shaft that spans the opening, and as the door lowers the spring winds tighter; as the door rises it unwinds and gives the energy back. Because that one shaft drives both lift cables from a drum at each end, the pull on the two sides is mechanically linked and therefore even. This is why torsion doors track straighter, sit level, and are generally quieter.',
          'An extension spring stores energy in stretch. Each is anchored at the rear of a horizontal track and pulls through a pulley as the door closes. Crucially, the two sides are independent. Nothing forces them to pull equally. That single fact explains most of the differences that follow, including why a door on extension springs is more prone to drifting out of level as the two age at slightly different rates.',
        ],
      },
      {
        h2: 'How each one fails, and why that difference is the important one',
        body: [
          'A torsion spring fails by snapping, usually with a bang loud enough to hear from inside the house, and the broken coil stays on the shaft where it was. The door then becomes extremely heavy, and an opener asked to lift it will try, which is how one failure becomes two. It is an alarming failure, but a contained one.',
          'An extension spring under tension is a stretched steel line with nothing restraining it along its length. When one breaks, it can whip. This is precisely what safety cables exist to prevent: a steel cable threaded through the middle of each extension spring so that a failed spring is captured rather than released across the garage. If your door has extension springs with no cable running through them, that is the cheapest safety improvement available to you, any technician can add them, and it should be on the next invoice regardless of what else is being done.',
          'Both failure modes leave the door in the same condition: unbalanced and unsafe to operate. In both cases the response is the same: leave the door closed and stop using the opener until someone has looked at it.',
        ],
      },
      {
        h2: 'Cycle life is the number that decides the real cost',
        diagram: 'spring-life',
        body: [
          'Springs of both types are rated in cycles, where one cycle is a single open and close. A standard spring is rated at 10,000 cycles, which on a door used four times a day works out at roughly seven years. Use the door eight times a day and the identical spring becomes a three-and-a-half year part. The rating is a count, not a promise in years, and this is the single most misread number in the trade.',
          'High-cycle torsion springs rated at 25,000 cycles or more use thicker wire on a larger diameter and add roughly $40–$80 to a fitted pair. On a door that serves as the household’s main entrance, that is the best-value upgrade available here: two to three times the service life for well under a third more money. Ask for the rating in writing, because a 10,000 and a 25,000-cycle spring are indistinguishable to a homeowner once they are mounted.',
          'Extension springs are cheaper to buy and cheaper to fit, at $120–$300 the pair against $250–$550 for a torsion pair. That gap is the main reason extension systems persist on older single doors. It narrows considerably once you count service calls rather than parts: shorter service life and independent, uneven wear mean more visits across the same span of years.',
        ],
      },
      {
        h2: 'Can you convert extension springs to torsion?',
        diagram: 'winding-cone',
        body: [
          'Yes, and it is a common upgrade on older single doors. A conversion means fitting a torsion shaft, drums, new lift cables and the springs themselves, plus a mounting plate above the opening. Expect it to price above a straight torsion pair replacement, because of the extra hardware and the extra time.',
          'It is worth considering when the door is heavy enough that even, linked pull genuinely matters, when the existing extension springs have no safety cables and the pulleys are worn anyway, or when you are already replacing cables and rollers so much of the labor is shared. It is not worth doing for its own sake on a light, lightly used single door whose hardware is sound.',
          'Headroom is the constraint that usually decides it. A standard torsion assembly needs roughly twelve inches of [clear space above the opening](/guides/garage-door-sizes/). Low-headroom kits exist and cost more, and this is a measurement a technician should take before quoting rather than a question you can settle from the ground.',
        ],
      },
      {
        h2: 'Why this page describes and does not instruct',
        body: [
          'Everything above exists so you can identify what you have, read a quote, and ask a question that gets a straight answer. None of it is a procedure, and that is deliberate rather than an oversight.',
          'A wound torsion spring counterbalances a door that can weigh 300 pounds, and a technician releases that tension through winding bars in a controlled sequence. An extension spring at rest in a closed door is a loaded line. On a two-spring door, the second spring can still be fully wound after the first has gone. Against that, the labor saved by doing it yourself is around $100–$250. A 2023 ophthalmology case series of seven eye injuries from dislodged springs, every one during an attempted home repair, is in the sources at the end of this page.',
          'The genuinely useful homeowner skill here is detection, not replacement. Twice a year, with the door fully closed and the springs and cables looking normal, pull the release cord, lift the door by hand to waist height and let go. A balanced door stays where you put it. One that slides down or drifts up has a spring losing its rating, and that is the moment to call someone, not the moment to buy tools.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I know if I have torsion or extension springs?',
        a: 'Look above the door. A single horizontal steel shaft above the opening with springs wound around it is torsion. Two long springs running front-to-back along the horizontal tracks, one on each side, that visibly stretch as the door closes, are extension springs.',
      },
      {
        q: 'Are extension springs dangerous?',
        a: 'A stretched extension spring can whip when it breaks, because nothing restrains it along its length. Safety cables threaded through each spring capture a failed one. If your extension springs have no cables through them, have them added. They cost very little and any technician can fit them.',
      },
      {
        q: 'Which lasts longer, torsion or extension springs?',
        a: 'Torsion, in practice. Both are rated in cycles and a standard rating is 10,000, but torsion springs are mechanically linked through one shaft so they wear evenly, while independent extension springs age at slightly different rates and pull the door out of level as they do.',
      },
      {
        q: 'Why do torsion springs cost more than extension springs?',
        a: 'Heavier materials and more involved fitting. An extension pair runs $120–$300 installed against $250–$550 for a torsion pair. Torsion buys better balance, quieter operation and a more contained failure, which is why nearly every door built in the last thirty years uses it.',
      },
      {
        q: 'Can I replace extension springs myself since they are not wound?',
        a: 'No. An extension spring in a closed door is under full tension and stores energy in stretch rather than twist: different mechanism, same hazard. It is also anchored to a pulley and cable system that has to be reassembled correctly for the door to stay level.',
      },
      {
        q: 'Should both springs be replaced at the same time?',
        a: 'Yes, for either type. Both were fitted on the same day and have done the same number of cycles, so when one goes the other is usually close behind. Replacing the pair costs far less than paying a second service call within the year.',
      },
    ],
    related: ['garage-door-spring-replacement-cost', 'why-diy-spring-repair-is-dangerous', 'garage-door-repair-cost', 'garage-door-sizes'],
    glossary: ['torsion-spring', 'extension-spring', 'cycle-rating', 'winding-bar', 'lift-cable', 'door-balance'],
  },

  // ═══════════════════════════════════════════════════════════
  //  PILLAR 2: maintenance
  // ═══════════════════════════════════════════════════════════
  {
    slug: 'garage-door-maintenance',
    short: 'looking after your door',
    sources: ['cfr1211', 'dasma102', 'dasma190'],
    pillar: true,
    heroDiagram: 'balance-test',
    title: 'Garage Door Maintenance: What and When',
    h1: 'Garage door maintenance: what to do, and how often',
    description:
      'Garage door maintenance is four small jobs, about an hour a year. What to lubricate, what to leave dry, what to test monthly, and what to pay someone for.',
    keyword: 'garage door maintenance',
    datePublished: '2026-08-27',
    dateModified: '2026-12-23',
    readTime: 8,
    quickAnswer:
      'Garage door maintenance is four small jobs that take about an hour a year. Test the balance twice a year. Lubricate hinges, rollers and the spring coil twice a year with a garage-door lubricant. Check the photo-eyes and the auto-reverse monthly. Keep the tracks clean: tracks are wiped, never greased. Everything past that involves stored spring tension and belongs to a technician. A professional tune-up runs $75–$150.',
    costTable: {
      caption: 'Maintenance jobs and common wear parts, installed cost 2026',
      rows: [
        ['Garage-door lubricant, per can', '$8 – $15'],
        ['Bottom seal or weatherstrip replacement', '$50 – $150'],
        ['Professional tune-up visit', '$75 – $150'],
        ['Roller replacement (set)', '$100 – $200'],
        ['Track realignment or repair', '$125 – $300'],
        ['Lift cable replacement (pair)', '$130 – $250'],
      ],
    },
    sections: [
      {
        h2: 'The balance test, which predicts almost everything else',
        body: [
          'Twice a year, with the door fully closed and the springs and cables looking normal, pull the emergency release cord to disconnect the opener. Keep hands and feet clear. Lift the door by hand to about waist height and let go. A correctly balanced door stays exactly where you left it. If it slides down, or pulls itself upward, the springs are no longer carrying the door’s weight properly.',
          'This one test tells you more than any other thing you can do. An unbalanced door transfers its weight onto the opener (a $300–$700 unit designed to overcome friction, not to lift a door) so a spring problem left alone reliably becomes [an opener problem](/guides/garage-door-opener-wont-work/) within months. It is also the earliest warning you will get that a spring is reaching the end of its cycle rating, well before it snaps.',
          'While the door is disconnected, move it through its full travel by hand. It should run smoothly, without grinding, catching, or needing a shove at one particular point. A door that binds in one spot has a track, roller or hinge problem, and finding that while the door still works is far cheaper than finding it when the door jams half open.',
        ],
      },
      {
        h2: 'What should you lubricate, and what should stay dry?',
        body: [
          'Twice a year, apply a garage-door-specific lubricant to the hinges, the roller stems and bearings, the torsion spring coil, and the end bearing plates. A lithium or silicone-based product sold for the purpose is what you want. The whole job takes about ten minutes and it is the single maintenance task that most extends the life of the moving parts.',
          'Do not use WD-40 as the lubricant. It is a solvent and water displacer, not a lubricant. It will free a seized part beautifully and then leave it dry, which is worse than where you started. It has a legitimate place in cleaning a gummed-up roller, but something has to go on afterwards.',
          'And do not grease the tracks. This is the mistake that sounds most like maintenance and does the most quiet harm. The tracks are a guide surface, not a bearing surface: the rollers are meant to roll along them, not slide through grease. Grease in a track collects grit and becomes a lapping compound that grinds the rollers away. Wipe the tracks out with a dry cloth. That is the entire job.',
        ],
      },
      {
        h2: 'The monthly two-minute safety check',
        body: [
          'Once a month, two tests take about a minute each. First, the photo-eyes: with the door closing, wave a broom handle through the beam near the floor. The door should stop and reverse immediately. Then confirm both lenses are clean and both indicator lights are steady rather than blinking.',
          'Second, the auto-reverse on contact. Lay a flat length of timber, or a roll of kitchen towel, on the floor in the door’s path and close the door onto it. The door should touch, sense the resistance and reverse. If it presses down and keeps pressing, the force setting is too high, and raising force to solve a closing problem is exactly how this protection gets defeated.',
          'Both of these protect people from being trapped. Federal rules have required entrapment protection on openers made from 1993 onward, and photo-eyes are the usual way to meet them. If your opener predates that and has no photo-eyes at all, it should be replaced rather than maintained, no matter how well the motor still runs.',
        ],
      },
      {
        h2: 'What wears out on a garage door, and when?',
        diagram: 'spring-life',
        body: [
          'Springs are the shortest-lived major component. A standard 10,000-cycle spring lasts roughly seven years at four openings a day and about half that at eight. Lift cables are steel under constant load and tend to reach the end of their life at a similar age, which is why they are usually replaced alongside springs: the labor overlaps almost entirely, and a cable pair costs $130–$250 on its own visit.',
          'Rollers are the cheapest wear part and the one that most changes how a door sounds. Steel rollers with exposed bearings are noisy when new and get worse; nylon rollers are quieter and last longer. A set runs $100–$200 fitted, and having them done at the same visit as springs saves a separate service call.',
          'Hinges, brackets and the bottom fixture last a long time if they are lubricated, and they are the parts most likely to be quietly bent rather than obviously broken. Once a year, look for elongated screw holes and hairline cracks around the hinge knuckles, particularly the center hinges on a double-width door where the load is highest.',
        ],
      },
      {
        h2: 'Seals, rust and the bottom of the door',
        diagram: 'door-layers',
        body: [
          'The bottom seal fails soonest and matters most day to day. It keeps out water, leaves, drafts and rodents, and it perishes from ultraviolet light and repeated compression. Replacement runs $50–$150, and it is one of the few wear parts a capable homeowner can genuinely change, because it slides into a retainer with no stored energy involved anywhere in the job.',
          'Check the perimeter weatherstripping on the jambs and header at the same time. On an insulated door with a decent R-value, a gap around the frame gives back a good part of what the insulation is doing. This is usually the cheapest energy fix available on the whole building envelope.',
          'Rust is the slow one, and the one people notice too late. Look at the bottom two feet of a steel door, the bottom fixture, and anywhere water sits after rain. Touching up a chip before it spreads is a five-minute job. A rusted-through bottom section is a panel replacement at $250–$800, on the most visible elevation of most houses.',
        ],
      },
      {
        h2: 'What should a paid garage door tune-up include?',
        body: [
          'A professional tune-up runs $75–$150 and should cover: a balance check with the opener disconnected, spring tension adjustment, lubrication of every moving part, tightening of track fixings and hinge fasteners, roller inspection, cable inspection along their whole length, photo-eye alignment, and force and limit checks on the opener.',
          'Ask what the visit includes before booking, and be a little wary of a tune-up priced well below that range. A heavily discounted service call has to recover its margin somewhere, and it usually does so in whatever the visit discovers. That is not automatically dishonest, but it is worth knowing which of the two things you have bought.',
          'On frequency, the honest answer is that annually is plenty for a normally used residential door. Twice a year is right for a door that serves as the main entrance to the house, or one on a coastal, dusty or very cold site. A door opened twice a week does not need what a door opened eight times a day needs, and paying for the same schedule regardless is how maintenance stops being good value.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How often should a garage door be serviced?',
        a: 'Annually for a normally used residential door, and twice a year if it is the main entrance to the house or sits on a coastal, dusty or very cold site. The balance test and lubrication are twice-yearly jobs either way; the photo-eye and auto-reverse checks are monthly.',
      },
      {
        q: 'What lubricant should I use on a garage door?',
        a: 'A garage-door-specific lithium or silicone lubricant, on hinges, roller stems and bearings, the spring coil and the end bearing plates. Not WD-40. That is a solvent and water displacer, so it frees a seized part and then leaves it dry.',
      },
      {
        q: 'Should I grease the garage door tracks?',
        a: 'No. Tracks are a guide surface, not a bearing surface: the rollers roll along them rather than sliding. Grease collects grit and turns into a lapping compound that wears the rollers out. Wipe the tracks with a dry cloth instead.',
      },
      {
        q: 'How do I test if my garage door is balanced?',
        a: 'With the door fully closed and the springs and cables looking normal, pull the emergency release cord, lift the door by hand to waist height and let go. A balanced door stays put. If it slides down or drifts up, the springs need attention from a technician. That is not a homeowner adjustment.',
      },
      {
        q: 'How much does a garage door tune-up cost?',
        a: 'A professional tune-up runs $75–$150 and should include a balance check, spring tension adjustment, full lubrication, fixing and fastener tightening, roller and cable inspection, photo-eye alignment, and opener force and limit checks.',
      },
      {
        q: 'What garage door maintenance can I safely do myself?',
        a: 'Lubrication, wiping the tracks, cleaning and aligning the photo-eyes, replacing remote batteries, testing the balance, testing the auto-reverse, and replacing the bottom seal. Anything involving springs, lift cables or the inside of the opener is not homeowner work.',
      },
    ],
    related: ['garage-door-repair-cost', 'why-diy-spring-repair-is-dangerous', 'garage-door-opener-wont-work'],
    glossary: ['door-balance', 'cycle-rating', 'roller', 'track', 'weatherstrip', 'photo-eye-sensor'],
  },

  // ═══════════════════════════════════════════════════════════
  //  A NEW DOOR: price, size, wind
  // ═══════════════════════════════════════════════════════════
  {
    slug: 'garage-door-replacement-cost',
    short: 'what a new door costs',
    sources: ['jlc2025', 'tdiWho', 'floridaCode', 'sb969'],
    pillar: true,
    tool: 'calc',
    title: 'Garage Door Replacement Cost Calculator',
    h1: 'What will a new garage door cost?',
    description:
      'Pick a size and type to see what a new garage door costs installed in 2026, what changes the price, and what to get in writing before you agree.',
    keyword: 'garage door replacement cost',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    readTime: 6,
    quickAnswer:
      'An insulated steel double door usually costs $1,400–$3,600 installed, and a single costs $950–$2,100. Choose yours to see the price change.',
    // Read from DOORS in quote.js, so the table and the calculator cannot
    // disagree.
    costTable: {
      caption: 'New garage door, installed, US 2026',
      cols: ['Door type', 'Single, 9 by 7 ft', 'Double, 16 by 7 ft'],
      rows: Object.values(DOORS).map((d) => [d.n, range(...d.s), range(...d.d)]),
      note: 'Each price covers the door, tracks, springs and labor. We found fewer store prices for carriage, glass and wood doors, so treat those three as a rough guide.',
    },
    sections: [
      {
        h2: 'What does the price include?',
        body: [
          'A normal quote covers the door, new tracks, new springs and the labor to fit them. Two things are often left off: taking the old door away, which adds $50–$200, and a new opener, which adds $300–$700.',
          'A well-equipped door costs more than a basic one. An insulated steel double with glass windows averaged $4,672 across the US, according to the [JLC (Journal of Light Construction) 2025 Cost vs. Value Report](https://www.jlconline.com/cost-vs-value/garage-door-replacement/). © 2025 526 Media Group, Inc. Complete data from the report is available at jlconline.com/cost-vs-value.',
        ],
      },
      {
        h2: 'Which size do you need?',
        body: [
          'The two sizes above are the ones most homes have. A taller or wider door costs more, and an odd size may have to be made to order. Measure the opening, not the old door. The guide to [garage door sizes](/guides/garage-door-sizes/) shows the five measurements to take.',
          'If a two-car garage could take one wide door or two single ones, price both. Two insulated singles come to $1,900–$4,200, against $1,400–$3,600 for one double, and each single needs its own tracks, springs and opener.',
        ],
      },
      {
        h2: 'Is insulation worth paying for?',
        body: [
          'It is worth it if the garage is attached, if there is a room above it, or if you spend time in there. An insulated door is also stiffer and quieter. On a detached garage used for storage, plain steel does the job for less.',
          'Ask for the R-value of the whole door. Some figures cover only the middle of a panel, which makes the door look better than it is.',
        ],
      },
      {
        h2: 'What else changes the price?',
        body: [
          'Wind. Near the Texas coast and across Florida, the door has to stand up to a set wind pressure. A stronger door costs more, and how much depends on your address. Read [what to ask about a wind-rated door](/guides/wind-rated-garage-doors/) first.',
          'The opener. A heavier door can need a stronger one. In California a new opener [must have a battery backup](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=201720180SB969). Here is [what each kind of opener costs](/guides/garage-door-opener-repair-cost/).',
          'The opening. Rotten framing, a low ceiling or an odd size adds work. Ask for these to be checked and priced before the old door comes down.',
        ],
      },
      {
        h2: 'Repair it or replace it?',
        body: [
          'One broken part is nearly always worth fixing. A pair of springs costs $250–$550, a long way below a new door.',
          'Panels are different. One costs $250–$800, so two or three can cost as much as a whole door, and the new ones may not match. Compare your quote with [what each repair usually costs](/guides/garage-door-repair-cost/) before you decide.',
          'Be careful if someone came to fix one part and now says you need a whole new door today. Get a second written quote.',
        ],
      },
      {
        h2: 'What should be in writing?',
        body: ['Ask two or three companies for the same list. Then you are comparing the same job.'],
        list: [
          'The make, model and R-value of the door.',
          'New springs and tracks, or the old ones reused.',
          'The cycle rating of the springs.',
          'The wind pressure rating, if you live near the coast.',
          'Who gets the permit, if your city needs one.',
          'What it costs to take the old door away.',
          'How long the door, the parts and the labor are each covered.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How much does it cost to replace a garage door?',
        a: 'In 2026 a new single garage door usually costs $750–$2,100 installed in plain or insulated steel, and a double costs $1,300–$3,600. Carriage, glass and wood doors cost more.',
      },
      {
        q: 'How much is a new 16 by 7 garage door installed?',
        a: 'A plain steel 16 by 7 foot door usually costs $1,300–$2,200 installed. An insulated steel one costs $1,400–$3,600.',
      },
      {
        q: 'Does a new garage door include a new opener?',
        a: 'Usually not. A new opener adds $300–$700 installed. If yours works and suits the weight of the new door, it can often stay.',
      },
      {
        q: 'Do I need a permit to replace a garage door?',
        a: 'It depends on your city. Ask the building department before work starts, and get it in writing who is responsible for the permit.',
      },
    ],
    related: ['garage-door-repair-cost', 'garage-door-sizes', 'wind-rated-garage-doors', 'hiring-a-garage-door-company', 'garage-door-opener-repair-cost'],
    glossary: ['r-value', 'torsion-spring', 'cycle-rating', 'track'],
  },

  {
    slug: 'garage-door-sizes',
    short: 'garage door sizes',
    sources: ['chiSizes', 'garagaSizes', 'wayneDalton'],
    pillar: false,
    parent: 'garage-door-replacement-cost',
    title: 'Standard Garage Door Sizes and Clearance',
    h1: 'Standard garage door sizes, and how to measure yours',
    description:
      'Standard garage door sizes for single and double garages, the space a door needs above and beside it, and the five measurements to take before you buy.',
    keyword: 'standard garage door sizes',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    readTime: 5,
    quickAnswer:
      'Most double garage doors are 16 feet wide and 7 feet high. Most single doors are 8 or 9 feet wide and 7 feet high. Measure the opening, not the old door, and check the space above it before you order.',
    costTable: {
      caption: 'Common garage door sizes',
      cols: ['Garage', 'Usual widths', 'Usual heights'],
      rows: [
        ['One car', '8, 9 or 10 ft', '7 or 8 ft'],
        ['Two cars, one wide door', '16 ft', '7 or 8 ft'],
        ['Two cars, two doors', '8 or 9 ft each', '7 or 8 ft'],
        ['In-between openings', '12 or 14 ft', '7 or 8 ft'],
      ],
    },
    sections: [
      {
        h2: 'Which size is yours?',
        diagram: 'door-sizes',
        body: [
          'There is no single standard size, but a few sizes cover most homes. One US maker, C.H.I., says most single doors it sees are 8 feet wide by 7 feet high and most doubles are 16 by 7. Garaga, another maker, lists widths of 8, 9, 10, 12, 14 and 16 feet as the most common, in heights of 7 and 8 feet.',
          'Sizes are always written width first. A 16 by 7 door is 16 feet wide and 7 feet high. You may also see it written as 16x7.',
          'If you are building, 9 feet is easier to live with than 8 for one car, and an 8 foot height gives a tall truck or a roof rack more room. Measure your own vehicle with the mirrors out, then leave space on both sides.',
        ],
      },
      {
        h2: 'How do you measure for a new door?',
        body: ['Do it from inside, with the door closed. You need a tape measure and five numbers. Leave the springs and cables alone while you are up there.'],
        list: [
          'Width: across the opening at its widest point, frame to frame.',
          'Height: from the floor to the top of the opening. Check both sides, because floors slope.',
          'Side room: the wall space on each side of the opening.',
          'Headroom: from the top of the opening to the ceiling, or to the lowest pipe or beam.',
          'Depth: from the opening back into the garage, to the first thing in the way.',
        ],
      },
      {
        h2: 'How much space does the door need?',
        diagram: 'door-clearance',
        body: [
          'The door has to turn and run back under the ceiling, so the space around the opening matters as much as the opening. Each maker sets its own figures. These come from Wayne Dalton’s installation manuals, and they are typical.',
          'Above the opening, a standard track needs 11 inches, or 13.5 inches for the gentler 15 inch curve. An opener needs another 2.5 inches. Each side needs 3.5 inches.',
          'A door up to 7 feet high needs about 8.5 feet of depth if you lift it by hand and 125 inches, just under 10.5 feet, with an opener. A door up to 8 feet high needs 137 inches with an opener.',
          'If the ceiling is low, a low headroom track needs only 6 inches above the opening. It costs more, so ask for the space to be measured before anyone quotes. A tight ceiling can also decide [which kind of spring fits](/guides/torsion-vs-extension-springs/).',
        ],
      },
      {
        h2: 'Can you change to a different size?',
        body: [
          'A smaller door means filling in the gap. A wider or taller one means cutting into the wall and replacing the beam above the opening, which holds up the house. That is building work with its own permit, not a garage door job, so price it separately.',
          'Turning two single doors into one double is the same kind of job. The post between them is usually holding something up.',
        ],
      },
      {
        h2: 'What does each size cost?',
        body: [
          'In plain or insulated steel, a 9 by 7 foot door usually costs $750–$2,100 installed and a 16 by 7 costs $1,300–$3,600. You can [price your size and type](/guides/garage-door-replacement-cost/) in a few seconds.',
          'A wide door also catches more wind. If you live in Florida or near the Texas coast, [check the wind rating](/guides/wind-rated-garage-doors/) before you choose a size.',
          'Width matters for repairs too. New springs cost $250–$550 for a single door and $350–$600 for a double, because a double is heavier.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is the standard size of a two car garage door?',
        a: 'Most two car garage doors are 16 feet wide and 7 feet high. Some homes have two single doors instead, usually 8 or 9 feet wide each.',
      },
      {
        q: 'What is the standard size of a one car garage door?',
        a: 'Most one car doors are 8 or 9 feet wide and 7 feet high. Ten foot wide and 8 foot high doors are also common.',
      },
      {
        q: 'How much headroom does a garage door need?',
        a: 'Wayne Dalton’s manuals ask for 11 inches above the opening with a standard track, plus 2.5 inches for an opener. A low headroom track needs 6 inches. Check the manual for the door you are buying.',
      },
      {
        q: 'Do I measure the door or the opening?',
        a: 'Measure the opening. The old door may overlap the frame, or may have been the wrong size in the first place.',
      },
    ],
    related: ['garage-door-replacement-cost', 'wind-rated-garage-doors', 'torsion-vs-extension-springs'],
    glossary: ['track', 'jackshaft-opener'],
  },

  {
    slug: 'wind-rated-garage-doors',
    short: 'wind-rated doors',
    sources: ['ibhsDoors', 'fortifiedDoors', 'tdiWho', 'tdiWind', 'tdiMaterials', 'floridaCode', 'flHb803'],
    pillar: false,
    parent: 'garage-door-replacement-cost',
    title: 'Wind-Rated Garage Doors: Florida and Texas',
    h1: 'Wind-rated garage doors: how to check yours, and what Florida and Texas ask for',
    description:
      'What a wind-rated garage door is, how to read the label on yours, and what Florida and the Texas coast ask for when you replace one.',
    keyword: 'wind rated garage door',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    readTime: 6,
    quickAnswer:
      'A wind-rated garage door has been tested to hold a set wind pressure, pushing in and pulling out. Look for a label on the inside with two numbers in psf, pounds per square foot. If there is no label, it may not be rated. In Florida and on the Texas coast, ask for the rating in writing before you buy.',
    sections: [
      {
        h2: 'Why does the garage door matter in a storm?',
        body: [
          'It is usually the biggest opening in the house. If the door gives way, wind rushes in and pushes up on the roof and out on the walls while the storm is already pulling at them from outside. The Insurance Institute for Business & Home Safety (IBHS), which tests houses against wind, says this is how a lot of serious damage starts.',
          'A wind-rated door isn’t only a thicker door. The tracks, hinges, rollers and brackets are part of the rating, along with steel struts across the back. A strong door on weak tracks is not a rated door.',
        ],
      },
      {
        h2: 'How do you check the door you have?',
        body: [
          'Look on the inside of the door for a label. A rated door shows two pressures in psf. The plus number is wind pushing the door in, and the minus number is wind pulling it out. A label that says +23/−29 psf means the door was tested to hold 23 pounds on every square foot pushing in, and 29 pulling out.',
          'The label should also name a test. IBHS says to look for ASTM E330, ANSI/DASMA 108 or Florida’s TAS 202.',
          'No label doesn’t prove the door is weak, but you can’t assume it is strong. IBHS says an older home with its original door probably doesn’t have a rated one, because there were no such requirements before 2006.',
        ],
      },
      {
        h2: 'What does Florida ask for?',
        body: [
          'A new garage door in Florida has to suit the wind pressure at your address, and the state keeps a list of approved products. Each has a number that starts with FL. Ask the installer for it, then [look it up on the state’s product search](https://floridabuilding.org/pr/pr_app_srch.aspx). The approval says which sizes and pressures it covers, so check that yours is one of them.',
          'Permits changed in July 2026. [A new state law](https://www.flsenate.gov/Session/Bill/2026/803) lets the owner of a single-family home skip the permit for some work under $7,500. It doesn’t cover structural work, or homes in a flood hazard area. The law doesn’t say whether a garage door counts as structural, so ask your city or county building department before anyone starts.',
          'Florida also licenses garage door installers by name. Get the license number and [check it yourself](/guides/hiring-a-garage-door-company/). We list companies in [Orlando](/garage-door-repair/florida/orlando/), with a count of who gets permits there.',
        ],
      },
      {
        h2: 'What does the Texas coast ask for?',
        body: [
          'If you want windstorm insurance from the Texas Windstorm Insurance Association, most homes need a certificate showing the building work meets the wind code. It is called a WPI-8, and the Texas Department of Insurance issues it. It is easiest to arrange before the work starts. Once a door is up, only a Texas-licensed engineer can inspect it for one.',
          'It applies in 14 counties: Aransas, Brazoria, Calhoun, Cameron, Chambers, Galveston, Jefferson, Kenedy, Kleberg, Matagorda, Nueces, Refugio, San Patricio and Willacy. In Harris County it applies only east of Highway 146, in La Porte, Morgan’s Point, Pasadena, Seabrook and Shoreacres. Most of Houston is outside the line.',
          'Not every repair needs an inspection. The state’s advice is to [ask your local windstorm office before work starts](https://tdi.texas.gov/tips/need-windstorm-inspection.html), on 800-248-6032. An inspector can be a state one, which is free, or an engineer you pay.',
          'Texas says garage doors must be tested to ASTM E330. If you live near the line, start with the companies in [Pearland](/garage-door-repair/texas/pearland/) or [Pasadena](/garage-door-repair/texas/pasadena/) and ask each one how it handles the certificate.',
        ],
      },
      {
        h2: 'Can you make your old door stronger?',
        body: [
          'Texas gives two choices: replace the door and track with a system built for high wind, or put up a tested and approved impact-resistant cover. Adding a brace to an unrated door doesn’t turn it into a rated one, and it won’t come with a certificate.',
          'Fitting a rated door is a job for an installer. The rating only counts if the door goes in the way the maker’s drawings show.',
        ],
      },
      {
        h2: 'What should you ask before you buy?',
        body: ['We don’t print a price for wind rating, because it changes too much from one address to the next. Ask for it as its own line, on top of [the usual price of the door](/guides/garage-door-replacement-cost/).'],
        list: [
          'What wind pressure does my address need, and who worked it out?',
          'What is this door rated for, in psf, at my size?',
          'What is its FL number, in Florida, or its Texas product evaluation?',
          'Are the tracks and brackets part of the rated system?',
          'Who gets the permit, and who books the inspection?',
          'Will the label stay on the door?',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I know if my garage door is wind rated?',
        a: 'Look for a label on the inside of the door with a plus and a minus pressure in psf. If there is no label, or it doesn’t show those numbers, the door may not be rated. A garage door company can check the make and model.',
      },
      {
        q: 'Do I need a wind-rated garage door in Texas?',
        a: 'On the coast, usually yes if you want cover from the Texas Windstorm Insurance Association. That means 14 coastal counties and the part of Harris County east of Highway 146. Elsewhere, ask your city’s building department.',
      },
      {
        q: 'Do I need a permit to replace a garage door in Florida?',
        a: 'Ask your city or county first. Since July 2026 owners can skip the permit for some work under $7,500, but not for structural work, and the law doesn’t say which one a garage door is.',
      },
      {
        q: 'Does a bigger door need a different rating?',
        a: 'Yes. A rating belongs to a door of a certain size. The same model can hold one pressure at 9 feet wide and a different one at 16, so check the figure for your size.',
      },
    ],
    related: ['garage-door-replacement-cost', 'garage-door-sizes', 'hiring-a-garage-door-company'],
    glossary: ['track', 'roller'],
  },

  // ═══════════════════════════════════════════════════════════
  //  THE CAR IS STUCK. No spring or cable instructions here, ever.
  // ═══════════════════════════════════════════════════════════
  {
    slug: 'car-stuck-in-garage',
    short: 'getting a stuck car out',
    sources: ['cfr1211', 'springEyeInjuries', 'sb969'],
    pillar: false,
    parent: 'garage-door-repair-cost',
    title: 'Car Stuck in the Garage? What to Do',
    h1: 'Car stuck in the garage? Check these before you touch the door',
    description:
      'Garage door won’t open and your car is inside. How to tell a power outage from a broken spring, when the red cord is safe to pull, and when to call.',
    keyword: 'car stuck in garage',
    datePublished: '2026-12-23',
    dateModified: '2026-12-23',
    readTime: 5,
    quickAnswer:
      'Look at the springs first. If one has a gap in it, or a cable is hanging loose, stop: don’t press the opener, don’t pull the red cord and don’t lift the door. If the springs look whole and the door is fully closed, you can pull the red cord and try to lift the door by hand. If it feels heavy, let it down and call a company.',
    costTable: {
      caption: 'What it usually costs to get the door working, US 2026',
      rows: [
        ['Service call / diagnostic', '$75 – $150'],
        ['Lift cable replacement (pair)', '$130 – $250'],
        ['Off-track door reset', '$150 – $300'],
        ['Torsion spring, pair', '$250 – $550'],
        ['Same-day, after-hours or weekend premium', 'add $50 – $150'],
      ],
    },
    sections: [
      {
        h2: 'Look before you touch anything',
        body: [
          'Stand inside with the light on, a few feet back from the door. Look at the springs on the bar above it, or along the side tracks. Look at the cables down each side, and at the rollers in the tracks.',
        ],
        list: [
          'A gap of two or three inches in a spring means it has snapped.',
          'A loose or hanging cable means the door has nothing holding up that side.',
          'A door that sits crooked, or a roller outside its track, can fall.',
          'If all of that looks normal, the opener or the power is the more likely problem.',
        ],
      },
      {
        h2: 'If a spring, cable or track looks wrong',
        body: [
          'Leave the door exactly where it is. Unplug the opener so nobody presses the button. If it has a battery backup it can still run, so tell everyone to leave it alone. The springs carry nearly all the weight, and without them the door can weigh 150 pounds or more.',
          'Don’t get friends to lift it. If someone slips, the door comes down on whoever is under it. Don’t try to unwind or replace the spring either. [People have lost their sight doing that](/guides/why-diy-spring-repair-is-dangerous/).',
          'Call a company and say the car is trapped. Ask for the service call fee and a likely price range before they set off. It is usually the normal repair plus $50–$150.',
        ],
      },
      {
        h2: 'If the power is out',
        body: [
          'Check the outlet and the breaker first. Garage outlets often share a circuit with one outside, so a tripped switch somewhere else can stop the opener.',
          'If the whole street is dark, some openers have a battery backup and will still run. In California, any opener installed since July 2019 has to have one. If yours doesn’t, you can open the door by hand, as long as the springs are good.',
        ],
      },
      {
        h2: 'How to open the door by hand',
        body: [
          'Only do this if the door is fully closed and the springs, cables and tracks look normal. Federal safety rules make opener makers print the same warning: use the emergency release only when the door is closed if you can, because weak or broken springs can let an open door fall fast.',
        ],
        steps: [
          'Unplug the opener. If it has a battery backup it can still run, so make sure nobody presses the button.',
          'Pull the red cord that hangs from the rail. That unhooks the door from the opener.',
          'Lift with both hands from the middle. A healthy door moves with little effort.',
          'If it feels heavy or stops, lower it and leave it. A spring has probably failed.',
          'If it lifts easily, open it all the way and check that it stays up by itself. Then have someone watch the door while you drive out.',
          'Lower it by hand, and lock it from the inside. Without the opener, nothing else is holding it shut.',
        ],
      },
      {
        h2: 'If the door is stuck open',
        body: [
          'Don’t pull the red cord. If a spring has failed, the opener may be the only thing holding the door up. Keep people, pets and the car out from under it, and call a company.',
        ],
      },
      {
        h2: 'If the opener runs but the door stays put',
        body: [
          'Someone has probably pulled the red cord already, so the opener is moving without the door. If the opener does nothing at all, or the door starts down and goes back up, work through [the opener checks that cost nothing](/guides/garage-door-opener-wont-work/).',
        ],
      },
      {
        h2: 'What to ask when you call',
        body: ['You are in a hurry, and that is when people overpay. Four questions take a minute.'],
        list: [
          'What will you charge to come out today, and does it come off the bill?',
          'If it is the springs, what is the price for both, parts and labor?',
          'Will you give me the price in writing before you start?',
          'What is your license number, or can you send proof of insurance?',
        ],
      },
      {
        h2: 'Is the price fair?',
        body: [
          'A pair of springs on a single door usually costs $250–$550, and a double costs $350–$600. [Check a spring quote](/guides/garage-door-spring-replacement-cost/) while you wait, or see [what other repairs cost](/guides/garage-door-repair-cost/). You can say no to the repair and still pay only for the visit.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I open my garage door by hand if the spring is broken?',
        a: 'Don’t. The spring carries nearly all of the door’s weight, so the door can weigh 150 pounds or more and can drop without warning. Call a garage door company.',
      },
      {
        q: 'How do I get my car out of the garage when the power is out?',
        a: 'With the door fully closed and the springs whole, unplug the opener, pull the red cord and lift the door by hand. If it feels heavy, stop. If your opener has a battery backup, it should still open the door a few times.',
      },
      {
        q: 'Is it safe to pull the red cord on a garage door?',
        a: 'Only when the door is fully closed. If the door is open and a spring is weak or broken, pulling the cord can let it fall.',
      },
      {
        q: 'How much does it cost to get a car out of a stuck garage?',
        a: 'Expect $75–$150 for the visit, plus the repair. Same-day, evening and weekend visits usually add $50–$150. New springs for a single door cost $250–$550.',
      },
    ],
    related: ['garage-door-repair-cost', 'garage-door-spring-replacement-cost', 'why-diy-spring-repair-is-dangerous', 'garage-door-opener-wont-work'],
    glossary: ['emergency-release-cord', 'lift-cable', 'roller'],
  },
];

// ── Lookups ─────────────────────────────────────────────────
export function getGuide(slug) {
  return guides.find((g) => g.slug === slug);
}

export function getPillars() {
  return guides.filter((g) => g.pillar);
}

export function getClusters(pillarSlug) {
  return guides.filter((g) => g.parent === pillarSlug);
}

// Word count of the article body only. Measuring a whole rendered page
// includes the shared nav and footer, which makes every page look similar
// to every other page and makes the number useless: the same mistake that
// produced a meaningless ~17% overlap reading on AirProHQ.
export function bodyWordCount(g) {
  const parts = [
    g.h1, g.quickAnswer,
    ...(g.sections || []).flatMap((s) => [s.h2, ...s.body, ...(s.list || []), ...(s.steps || [])]),
    ...(g.faqs || []).flatMap((f) => [f.q, f.a]),
    ...(g.costTable?.rows || []).flat(),
  ];
  return plain(parts.filter(Boolean).join(' ')).split(/\s+/).length;
}

// ─────────────────────────────────────────────────────────────
//  PLANNED: written but not yet published, or not yet written.
//
//  These get NO route and NO sitemap entry. A stub page would be a thin
//  page, and thin pages are the most likely drag on indexing for a new
//  domain. They are listed here so the keyword column stays visible: the
//  next guide written must not target one of these, and none of these may
//  target a keyword already claimed in `guides` above.
//
//  ⚠️ Two entries in BUILD-PLAN.md were merged or renamed here because as
//  planned they competed with each other for one keyword:
//    · /guides/garage-door-installation/ + /guides/garage-door-installation-cost/
//      → the cost page is published as /guides/garage-door-replacement-cost/
//        (2026-12-23). What stays planned is a separate *process* guide
//        ("what to expect on installation day"), which is a different
//        query and a different intent.
//    · /guides/garage-door-openers/ + /guides/best-garage-door-opener-types/
//      → kept as one buyer's guide. Two pages both answering "which opener
//        should I buy" is the cannibalisation CLAUDE.md warns about.
//    · /guides/garage-door-springs/ (pillar, "garage door springs") was
//      dropped on 2026-12-02. Springs are already covered three ways:
//      /glossary/torsion-spring/ ranks for "torsion spring",
//      /guides/torsion-vs-extension-springs/ covers the types and
//      /guides/garage-door-spring-replacement-cost/ the cost. A fourth page
//      on the broad term would split those signals, not add to them. The
//      lifespan guide moved under the repair-cost pillar.
// ─────────────────────────────────────────────────────────────
export const PLANNED = [
  { slug: 'garage-door-installation-what-to-expect', keyword: 'garage door installation process', parent: 'garage-door-replacement-cost', batch: 3 },
  { slug: 'insulated-vs-non-insulated-garage-doors', keyword: 'insulated vs non insulated garage door', parent: 'garage-door-replacement-cost', batch: 3 },
  { slug: 'garage-door-openers', keyword: 'best garage door opener', pillar: true, batch: 2 },
  { slug: 'smart-garage-door-openers', keyword: 'smart garage door opener', parent: 'garage-door-openers', batch: 3 },
  { slug: 'garage-door-materials-types', keyword: 'garage door materials', pillar: true, batch: 3 },
  { slug: 'steel-vs-wood-garage-doors', keyword: 'steel vs wood garage door', parent: 'garage-door-materials-types', batch: 3 },
  { slug: 'vinyl-vs-aluminum-garage-doors', keyword: 'vinyl vs aluminum garage door', parent: 'garage-door-materials-types', batch: 3 },
  { slug: 'garage-door-spring-lifespan', keyword: 'how long do garage door springs last', parent: 'garage-door-repair-cost', batch: 3 },
  { slug: 'garage-door-maintenance-checklist', keyword: 'garage door maintenance checklist', parent: 'garage-door-maintenance', batch: 3 },
  { slug: 'garage-door-wont-open-troubleshooting', keyword: 'garage door wont open', parent: 'garage-door-maintenance', batch: 3 },
  { slug: 'garage-door-off-track-repair-cost', keyword: 'garage door off track repair cost', parent: 'garage-door-repair-cost', batch: 2 },
  { slug: 'garage-door-panel-replacement-cost', keyword: 'garage door panel replacement cost', parent: 'garage-door-repair-cost', batch: 2 },
];
