// ─────────────────────────────────────────────────────────────
//  DIAGRAM REGISTRY: captions and legends, kept out of the drawings.
//
//  A guide or glossary term references a diagram by name; this file supplies
//  the words. Two reasons it is separated from the .astro components:
//
//  1. Legend text must be HTML, not SVG text. A 640-unit viewBox scaled into a
//     350px phone halves every font size with it, so labels drawn inside a
//     responsive SVG are illegible on the device most of this audience uses.
//     Body-level HTML also honours the reader's font-size setting and is picked
//     up as page text.
//  2. Most callouts have a glossary page, so the legend doubles as internal
//     linking: and every href here is checked by scripts/check-links.py
//     against the built output, the same as any other link on the site.
//
//  Legend numbers MUST match the markers in the drawing. There is no way to
//  enforce that automatically, so when a drawing's callouts change, change them
//  here in the same edit.
// ─────────────────────────────────────────────────────────────

export const diagrams = {
  'torsion-system': {
    component: 'TorsionSystem',
    caption:
      'Where the load actually travels: the springs carry the door’s weight, the drums convert that into cable pull, and the cables lift from the bottom bracket. Every expensive failure on this page happens somewhere on this drawing.',
    legend: [
      { n: 1, label: 'Torsion spring', href: '/glossary/torsion-spring/' },
      { n: 2, label: 'Torsion shaft and center bearing plate' },
      { n: 3, label: 'Cable drum' },
      { n: 4, label: 'Lift cable', href: '/glossary/lift-cable/' },
      { n: 5, label: 'Vertical track', href: '/glossary/track/' },
      { n: 6, label: 'Roller', href: '/glossary/roller/' },
      { n: 7, label: 'Bottom bracket: under full spring tension' },
    ],
  },

  'spring-types': {
    component: 'SpringTypes',
    caption:
      'Look above your door. A single shaft with springs coiled around it is a torsion system; long springs running back along the horizontal tracks are extension springs. Which you have sets the price.',
    legend: [
      { n: 1, label: 'Torsion springs on a shaft above the opening', href: '/glossary/torsion-spring/' },
      { n: 2, label: 'Extension springs alongside the horizontal tracks', href: '/glossary/extension-spring/' },
      { n: 3, label: 'Safety cable threaded through the spring: ask for these if yours lack them' },
    ],
  },

  'photo-eye': {
    component: 'PhotoEye',
    caption:
      'The fault that most often needs no technician. If the door starts down and reverses, something is breaking this beam: a cobweb, a leaf, a bike wheel, or a bracket knocked out of line.',
    legend: [
      { n: 1, label: 'Photo-eye sensor, one each side', href: '/glossary/photo-eye-sensor/' },
      { n: 2, label: 'Infrared beam between them' },
      { n: 3, label: 'Anything breaking the beam reverses the door' },
      { n: 4, label: 'About six inches above the floor' },
    ],
  },

  'balance-test': {
    component: 'BalanceTest',
    caption:
      'The free diagnostic, and the one that tells a spring fault from an opener fault. With the door fully closed and the springs and cables looking normal, pull the release cord, lift the door to waist height by hand, and let go. Keep hands and feet clear.',
    legend: [
      { n: 1, label: 'Balanced: stays where you left it', href: '/glossary/door-balance/' },
      { n: 2, label: 'Too little tension: slides shut. Springs are the fault.' },
      { n: 3, label: 'Too much tension: pulls upward. Also springs.' },
    ],
  },

  'opener-types': {
    component: 'OpenerTypes',
    caption:
      'The jackshaft argument is entirely about the ceiling. A rail opener runs down the middle of it; a jackshaft mounts beside the door and leaves it clear.',
    legend: [
      { n: 1, label: 'Motor unit, hung from the ceiling' },
      { n: 2, label: 'Trolley traveling along the rail' },
      { n: 3, label: 'Headroom the rail consumes' },
      { n: 4, label: 'Jackshaft motor, wall-mounted beside the opening', href: '/glossary/jackshaft-opener/' },
      { n: 5, label: 'Ceiling left clear for storage or a car lift' },
    ],
  },

  // Legend is generated from the guide's own costTable: see src/lib/costmap.js.
  'cost-map': {
    component: 'CostMap',
    dataDriven: true,
    caption:
      'Where the parts are, with the same prices as the table. These are US estimates for 2026, not quotes.',
  },


  'spring-life': {
    component: 'SpringLife',
    caption:
      'Cycle life divided by real use. The dashed line is the seven-year figure usually quoted for a standard spring. It only holds at about four openings a day.',
    legend: [
      { n: 1, label: 'Standard spring, 10,000 cycles' },
      { n: 2, label: 'High-cycle spring, 25,000 cycles' },
    ],
  },

  'door-layers': {
    component: 'DoorLayers',
    caption:
      'What "insulated" physically means, and where the bottom seal sits. A thicker foam core is also a heavier door, which is why the springs have to be sized for it.',
    legend: [
      { n: 1, label: 'Outer steel skin, facing the street' },
      { n: 2, label: 'Insulating foam core: this is what R-value measures', href: '/glossary/r-value/' },
      { n: 3, label: 'Inner steel skin, facing the garage' },
      { n: 4, label: 'Aluminum retainer holding the seal' },
      { n: 5, label: 'Bottom seal, compressed against the floor', href: '/glossary/weatherstrip/' },
    ],
  },

  'winding-cone': {
    component: 'WindingCone',
    caption:
      'Parts only. There is no turn count, sequence or order of operations here on purpose: a partial instruction for spring work is more dangerous than none. It is here so you can tell a properly equipped technician from an improvised one.',
    legend: [
      { n: 1, label: 'Torsion spring coils', href: '/glossary/torsion-spring/' },
      { n: 2, label: 'Winding cone, cast onto the spring end' },
      { n: 3, label: 'Set screws clamping the cone to the shaft' },
      { n: 4, label: 'Solid steel winding bar, correctly sized to the hole', href: '/glossary/winding-bar/' },
    ],
  },

  'trolley-cord': {
    component: 'TrolleyCord',
    caption:
      'The two things on an opener a homeowner actually interacts with: the red cord that disconnects the door, and the stored positions that decide where it stops.',
    legend: [
      { n: 1, label: 'Trolley, traveling along the rail' },
      { n: 2, label: 'Emergency release cord: red, always', href: '/glossary/emergency-release-cord/' },
      { n: 3, label: 'Stored open and closed limits', href: '/glossary/limit-switch/' },
      { n: 4, label: 'Arm connecting the trolley to the door' },
    ],
  },

  'rolling-code': {
    component: 'RollingCode',
    caption:
      'The whole difference in one picture. A fixed-code remote sends the same number every press, so a captured signal still works later; a rolling-code remote has already moved on.',
    legend: [
      { n: 1, label: 'Fixed code: note the DIP switch bank inside older remotes' },
      { n: 2, label: 'Rolling code, on every current opener', href: '/glossary/rolling-code/' },
    ],
  },

  'door-sizes': {
    component: 'DoorSizes',
    caption: 'The two sizes most homes have, drawn to the same scale. The dashed line is an 8 foot high door.',
    legend: [
      { n: 1, label: 'Single, 9 by 7 ft' },
      { n: 2, label: 'Double, 16 by 7 ft' },
      { n: 3, label: 'The extra foot on an 8 ft high door' },
    ],
  },

  'door-clearance': {
    component: 'DoorClearance',
    caption: 'The five measurements, from the side and from the front. The figures in the list are for a door up to 7 feet high with a standard track and an opener.',
    legend: [
      { n: 1, label: 'Headroom, above the opening', value: '13.5 in' },
      { n: 2, label: 'Depth, back into the garage', value: '125 in' },
      { n: 3, label: 'Height of the opening' },
      { n: 4, label: 'Width of the opening' },
      { n: 5, label: 'Side room, on each side', value: '3.5 in' },
    ],
  },
};

export function getDiagram(name) {
  return diagrams[name] || null;
}
