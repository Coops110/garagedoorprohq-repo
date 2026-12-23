// ─────────────────────────────────────────────────────────────
//  THE QUOTE CHECKER AND THE DOOR PRICE CALCULATOR
//
//  Runs in two places: at build time, so the default answer is in the HTML
//  with scripts off, and in the browser. Keep it free of imports that only
//  work in one of them.
//
//  Repair ranges here are copies of cost-table rows in guides.js, because the
//  browser should not download every guide to price one job. `row` names the
//  row each one copies and scripts/check-content.mjs fails the build if the
//  two disagree.
//
//  DOORS is the source for new-door prices. The replacement cost guide reads
//  it. Method: a real store price for the door plus typical fitting (single
//  $300 to $600, double $400 to $900), rounded. See /how-we-price/.
// ─────────────────────────────────────────────────────────────

const SPRING_ASK = [
  'Does the written quote say both springs?',
  'What cycle rating are the springs? 10,000 is standard, and 25,000 lasts longer.',
  'Is the service call credited to the bill?',
];

export const JOBS = {
  spring2: { n: 'Both springs, single door', row: 'Torsion spring, pair', sp: 1, lo: 250, hi: 550, ask: SPRING_ASK },
  springw: { n: 'Both springs, double door', row: 'Torsion pair, double-width door', sp: 1, lo: 350, hi: 600, ask: SPRING_ASK },
  spring1: {
    n: 'One spring', row: 'Torsion spring, one', sp: 1, lo: 180, hi: 350,
    ask: [
      'What would the second spring add?',
      'What cycle rating is it? 10,000 is standard, and 25,000 lasts longer.',
      'Is the service call credited to the bill?',
    ],
  },
  opener: {
    n: 'New opener, installed', row: 'Opener replacement, installed', op: 1, lo: 300, hi: 700,
    ask: ['Which make and model is it?', 'Does it include taking the old one away?', 'Is there a battery backup?'],
  },
  openfix: {
    n: 'Opener repair', row: 'Opener repair', op: 1, lo: 100, hi: 300,
    note: 'A new logic board, the opener’s main circuit, can cost up to $400.',
    ask: ['Which part failed?', 'What would a new opener cost instead?', 'How long is the part covered?'],
  },
  cable: {
    n: 'Lift cables, pair', row: 'Lift cable replacement (pair)', lo: 130, hi: 250,
    ask: ['Are both cables being replaced?', 'What made the cable fail?', 'Will the door balance be checked after?'],
  },
  track: {
    n: 'Door back on its track', row: 'Off-track door reset', lo: 150, hi: 300,
    ask: ['What pushed it off the track?', 'Are any rollers or cables damaged?', 'Will the door balance be checked after?'],
  },
  panel: {
    n: 'One door panel', row: 'Panel replacement (per panel)', lo: 250, hi: 800,
    ask: ['Is this panel still made for my door?', 'Will the color match?', 'What would a whole new door cost?'],
  },
  visit: {
    n: 'Not sure yet', row: 'Service call / diagnostic', lo: 75, hi: 150,
    ask: [
      'What failed, and can you show me?',
      'What would each repair option cost, in writing?',
      'Does the visit fee come off the bill if I go ahead?',
    ],
  },
};

export const DOORS = {
  plain: { n: 'Plain steel', s: [750, 1400], d: [1300, 2200] },
  ins: { n: 'Insulated steel', s: [950, 2100], d: [1400, 3600] },
  carr: { n: 'Carriage style', s: [2000, 3500], d: [3900, 7100], rough: 1 },
  glass: { n: 'Aluminum and glass', s: [4000, 6000], d: [5900, 7500], rough: 1 },
  wood: { n: 'Wood', s: [2900, 5400], d: [6300, 8100], rough: 1 },
};
export const EXTRAS = { haul: [50, 200], opener: [300, 700] };

// The two ranges quoted in prose: the cheapest plain door to the dearest
// insulated one, rounded to the figures the guides print.
export const NEW_DOOR = { single: '$750–$2,100', double: '$1,300–$3,600' };

export const usd = (n) => '$' + Math.round(n).toLocaleString('en-US');
export const range = (a, b) => usd(a) + '–' + usd(b);

const li = (a) => a.map((x) => `<li>${x}</li>`).join('');

export function answer(key, quote) {
  const j = JOBS[key];
  const max = Math.max(j.hi * 1.7, (quote || 0) * 1.12);
  const pct = (n) => (n / max) * 100;
  let v;
  let t;
  if (key === 'visit') {
    v = `A visit to find the fault usually costs ${range(j.lo, j.hi)}.`;
    t = quote > j.hi
      ? 'Ask what else this price covers. You can say no today, but ask what you owe for the visit. Then ask:'
      : 'Ask the company:';
  } else if (!quote) {
    v = `The usual range is ${range(j.lo, j.hi)}.`;
    t = 'Type in your quote to see where it lands. Then ask the company:';
  } else if (quote > j.hi * 2) {
    v = `${usd(quote)} is more than twice the top of the usual range.`;
    t = 'You can say no today. Ask what you owe for the visit. Get a second written quote before you agree. Ask this company:';
  } else if (quote > j.hi) {
    v = `${usd(quote)} is ${usd(quote - j.hi)} above the usual range.`;
    t = `You can say no today. Ask what you owe for the visit. ${j.op ? 'Some models and parts cost more.' : 'A heavy or unusual door can cost more.'} Ask the company:`;
  } else if (quote < j.lo) {
    v = `${usd(quote)} is below the usual range.`;
    t = 'Check that it covers parts, labor and the visit. Ask the company:';
  } else {
    v = `${usd(quote)} is inside the usual range.`;
    t = 'Still ask the company:';
  }

  return `<div><p class="verdict">${v}</p>`
    + `<div class="scale" aria-hidden="true"><i class="range" style="left:${pct(j.lo)}%;width:${pct(j.hi - j.lo)}%"></i>${quote ? `<i class="mark" style="left:${pct(quote)}%"></i>` : ''}</div>`
    + `<dl class="lines"><div><dt><i class="k"></i>Usual range</dt><dd>${range(j.lo, j.hi)}</dd></div>`
    + `${quote ? `<div class="yours"><dt><i class="k q"></i>Your quote</dt><dd>${usd(quote)}</dd></div>` : ''}</dl></div>`
    + `<div><p>${t}</p><ul class="ask">${li(j.ask)}</ul>`
    + (j.sp
      ? '<p>If a spring has snapped, leave the door where it is and stop using the opener. <a href="/guides/car-stuck-in-garage/">What to do if your car is stuck inside</a>.</p>'
        + '<p>These prices are for torsion springs, on a bar above the door. A pair of extension springs, along the side tracks, usually costs $120–$300. High-cycle springs add $40–$80 a pair.</p>'
      : '')
    + (j.note ? `<p>${j.note}</p>` : '')
    + '<p>US price ranges for 2026. <a href="/how-we-price/">How we work them out</a>.</p></div>';
}

function sums(o) {
  let [lo, hi] = DOORS[o.type][o.size];
  for (const k of ['haul', 'opener']) if (o[k]) { lo += EXTRAS[k][0]; hi += EXTRAS[k][1]; }
  return [lo, hi];
}
export const totalLabel = (o) => 'Expect to pay' + (o.wind ? ', before wind rating' : '');
export const total = (o) => range(...sums(o));

export function estimate(o) {
  const d = DOORS[o.type];
  const lines = [[`${d.n} door, ${o.size === 's' ? '9 by 7 ft' : '16 by 7 ft'}, installed`, range(...d[o.size])]];
  if (o.haul) lines.push(['Old door taken away', range(...EXTRAS.haul)]);
  if (o.opener) lines.push(['New opener, installed', range(...EXTRAS.opener)]);
  if (o.wind) lines.push(['Wind-rated for your area', 'Ask for its own line']);
  return `<dl class="lines">${lines.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}`
    + `<div class="total"><dt>${totalLabel(o)}</dt><dd>${total(o)}</dd></div></dl>`
    + (d.rough ? '<p>We found fewer store prices for this type, so treat it as a rough guide.</p>' : '')
    + (o.wind ? '<p>Wind rating changes the price too much by area to guess. Ask for the <a href="/guides/wind-rated-garage-doors/">door’s design pressure</a> in writing.</p>' : '');
}

// Front view of the chosen door. A drawing, never a product photo.
export function doorSvg(o) {
  const W = o.size === 's' ? 270 : 480;
  const H = 210;
  const h = H / 4;
  const n = o.size === 's' ? 4 : 8;
  const w = W / n;
  const t = o.type;
  const face = t === 'wood' ? '#A9713F' : t === 'glass' ? '#4B5658' : '#FBFCFB';
  const ln = t === 'wood' ? '#70451F' : t === 'glass' ? '#2B3435' : '#9FB0AE';
  const gl = '#A9CBD0';
  let s = '';
  for (let r = 0; r < 4; r += 1) {
    s += `<rect x="0" y="${r * h}" width="${W}" height="${h - 2}" fill="${face}"/>`;
    for (let i = 0; i < n; i += 1) {
      const x = i * w + 7;
      const y = r * h + 8;
      const ww = w - 14;
      const hh = h - 18;
      if (t === 'glass') s += `<rect x="${i * w + 4}" y="${r * h + 5}" width="${w - 8}" height="${h - 12}" fill="${gl}"/>`;
      else if (t === 'wood') s += `<path d="M${i * w} ${r * h}v${h - 2}M${i * w + w / 2} ${r * h}v${h - 2}" stroke="${ln}" stroke-width="2"/>`;
      else if (t === 'ins') { if (i % 2 === 0) s += `<rect x="${x}" y="${y}" width="${w * 2 - 14}" height="${hh}" fill="none" stroke="${ln}" stroke-width="2"/>`; }
      else if (t === 'carr') { if (r === 0) s += `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="${gl}" stroke="${ln}" stroke-width="3"/>`; }
      else s += `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="none" stroke="${ln}" stroke-width="2"/>`;
    }
  }
  if (t === 'carr') {
    for (let i = 0; i < n / 2; i += 1) {
      const a = i * w * 2 + 7;
      const b = (i + 1) * w * 2 - 7;
      s += `<path d="M${a} ${h + 4}H${b}V${H - 8}H${a}ZM${a} ${h + 4}L${b} ${H - 8}M${b} ${h + 4}L${a} ${H - 8}" fill="none" stroke="${ln}" stroke-width="4"/>`;
    }
  }
  return `<svg viewBox="-14 -14 ${W + 28} ${H + 20}" width="${W + 28}" height="${H + 20}" style="max-width:${W + 28}px" role="img" aria-label="Drawing of a ${o.size === 's' ? 'single' : 'double'} ${DOORS[t].n.toLowerCase()} garage door"><rect x="-14" y="-14" width="${W + 28}" height="${H + 20}" fill="#0A2B22"/>${s}</svg>`;
}
