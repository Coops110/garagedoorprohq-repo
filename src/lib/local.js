// Local rules for a city page. Each fact was read at its source on
// 2026-12-23; the entries are in sources.js (tdiWind, tdiWho, flHb803, sb969).
//
// Texas: the state windstorm area is 14 whole coastal counties, plus the
// parts of five Harris County cities east of Highway 146. A city here that
// crosses a county line gets the county named, because the line is what
// decides it.
const TDI = '[need a state windstorm inspection](https://tdi.texas.gov/tips/need-windstorm-inspection.html)';
const cert = 'to qualify for coverage from the Texas Windstorm Insurance Association';
const inCounty = (county, where = '') => `${where || 'This city is in'} ${county} County, inside the state’s coastal windstorm area. A new garage door there can ${TDI} ${cert}. Ask who books it before work starts.`;
const east146 = (city) => `East of Highway 146, homes in ${city} are inside the state’s coastal windstorm area. A new garage door there can ${TDI} ${cert}. Ask who books it before work starts.`;

const TX_WIND = {
  pearland: inCounty('Brazoria', 'Much of Pearland is in'),
  alvin: inCounty('Brazoria', 'Alvin is in'),
  manvel: inCounty('Brazoria', 'Manvel is in'),
  'league-city': inCounty('Galveston', 'Most of League City is in'),
  kemah: inCounty('Galveston', 'Kemah is in'),
  dickinson: inCounty('Galveston', 'Dickinson is in'),
  friendswood: inCounty('Galveston', 'Part of Friendswood is in'),
  baytown: inCounty('Chambers', 'The eastern edge of Baytown is in'),
  pasadena: east146('Pasadena'),
  'la-porte': east146('La Porte'),
  seabrook: east146('Seabrook'),
};

export function localRules(c) {
  if (c.stateCode === 'TX') {
    return [
      TX_WIND[c.citySlug] || null,
      'Texas has no state license for garage door work, so ask for proof of liability insurance and a written price.',
      `Permit rules are set by each city. Ask the ${c.city} building department before you replace a whole door.`,
    ].filter(Boolean);
  }
  if (c.stateCode === 'FL') {
    return [
      'Florida licenses garage door installers by name. Ask for the license number before work starts.',
      'Since July 2026 [a state law](https://www.flsenate.gov/Session/Bill/2026/803) lets owners skip the permit for some work under $7,500, but not for structural work. The law doesn’t say which one a garage door is, so ask the city first.',
      'A new door has to be rated for the wind pressure at your address. [Ask for the rating in writing](/guides/wind-rated-garage-doors/).',
    ];
  }
  if (c.stateCode === 'AZ') {
    return [
      'Arizona licenses the contractor, not the trade. A license is required for any job over $1,000, and for any job that needs a permit.',
      'The state register has no garage door category, so we show no license badge on Arizona companies. Any of them may hold a license.',
      `Ask the ${c.city} building department whether a full door replacement needs a permit.`,
    ];
  }
  if (c.stateCode === 'CA') {
    return [
      'California licenses garage door work as C-61/D-28. Ask for the license number before work starts.',
      'A new opener sold or installed in California [must have a battery backup](https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=201720180SB969), so check that it is in the quote.',
      `Ask the ${c.city} building department whether a full door replacement needs a permit.`,
    ];
  }
  return [`Ask the ${c.city} building department whether a full door replacement needs a permit.`];
}
