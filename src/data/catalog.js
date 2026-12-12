// Fake data for the Aurelle Atelier design portfolio.
// Nothing here is for sale — every piece is a design study.

export const METALS = {
  gold: { name: '18k Yellow Gold', base: '#D4AF6A', light: '#F6E3B0', dark: '#94733A' },
  rose: { name: 'Rose Gold', base: '#D9A08B', light: '#F5D3C5', dark: '#9E6552' },
  silver: { name: 'Sterling Silver', base: '#C3C8CE', light: '#F2F4F6', dark: '#7D848C' },
  black: { name: 'Blackened Steel', base: '#3A3735', light: '#7A7571', dark: '#1A1817' },
}

export const STONES = {
  emerald: { name: 'Emerald', base: '#2F7D62', light: '#8BD9B9' },
  sapphire: { name: 'Sapphire', base: '#2D4E8C', light: '#8DB0EA' },
  ruby: { name: 'Ruby', base: '#A3283A', light: '#EE8A98' },
  pearl: { name: 'Pearl', base: '#E8DFCC', light: '#FFFFFF' },
  onyx: { name: 'Onyx', base: '#232124', light: '#6B666D' },
  amber: { name: 'Amber', base: '#C9822A', light: '#F4C47C' },
  opal: { name: 'Sea Opal', base: '#9CC7BF', light: '#EAF7F3' },
}

export const CATEGORIES = ['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Watches', 'Bags', 'Eyewear']

export const STATUSES = ['Concept', 'Prototype', 'Final']

export const COLLECTIONS = [
  {
    slug: 'tidal',
    name: 'Tidal',
    season: 'Spring / Summer 2027',
    tone: '#DDE8E5',
    accent: '#3F7F75',
    tagline: 'Shaped by the retreating wave.',
    description:
      'Fluid gold, sea-glass stones and edges that are never quite symmetrical. Tidal studies how water softens everything it touches.',
  },
  {
    slug: 'nocturne',
    name: 'Nocturne',
    season: 'Autumn / Winter 2026',
    tone: '#E3DEE8',
    accent: '#4B3F63',
    tagline: 'Jewelry for the hour after midnight.',
    description:
      'Deep stones set in blackened steel and warm gold. A collection drawn entirely by candlelight, built around contrast and shadow.',
  },
  {
    slug: 'desert-bloom',
    name: 'Desert Bloom',
    season: 'Resort 2027',
    tone: '#F2E3D2',
    accent: '#B0632E',
    tagline: 'Color that survives the heat.',
    description:
      'Sun-faded rose gold, amber and ruby. Inspired by the brief, violent color of desert flowers after a single rainfall.',
  },
  {
    slug: 'meridian',
    name: 'Meridian',
    season: 'Permanent Line',
    tone: '#E5E4DE',
    accent: '#3B4B5C',
    tagline: 'Instruments for everyday travel.',
    description:
      'Precise, quiet and engineered to last. Meridian borrows from navigation tools — compasses, sextants and pilot watches.',
  },
]

export const DESIGNERS = [
  {
    id: 'lina-haddad',
    name: 'Lina Haddad',
    role: 'Creative Director',
    city: 'Cairo',
    initials: 'LH',
    color: '#B08D57',
    bio: 'Founded Aurelle in 2019 after a decade carving wax models for heritage jewelers. Lina draws every collection by hand before a single CAD file is opened.',
  },
  {
    id: 'marco-velasco',
    name: 'Marco Velasco',
    role: 'Lead Jewelry Designer',
    city: 'Lisbon',
    initials: 'MV',
    color: '#3F7F75',
    bio: 'A trained goldsmith obsessed with stone settings. Marco is responsible for the studio’s signature floating-prong technique.',
  },
  {
    id: 'yuki-tanabe',
    name: 'Yuki Tanabe',
    role: 'Leather & Objects',
    city: 'Kyoto',
    initials: 'YT',
    color: '#B0632E',
    bio: 'Yuki brings traditional Japanese leather folding to every bag and case — minimal seams, maximum structure.',
  },
  {
    id: 'noor-elsayed',
    name: 'Noor El-Sayed',
    role: 'Eyewear & Timepieces',
    city: 'Alexandria',
    initials: 'NE',
    color: '#4B3F63',
    bio: 'An industrial designer by training, Noor treats watches and frames as small machines that should feel good to wear for twelve hours.',
  },
]

const DIMENSIONS = {
  Rings: 'Band 2.4 mm · Setting height 7 mm',
  Necklaces: 'Chain 45 cm · Pendant 22 × 14 mm',
  Earrings: 'Drop length 38 mm · Weight 4.2 g (pair)',
  Bracelets: 'Inner diameter 60 mm · Width 9 mm',
  Watches: 'Case 38 mm · Thickness 9.4 mm · 5 ATM',
  Bags: '24 × 18 × 8 cm · Strap drop 55 cm',
  Eyewear: 'Lens 50 mm · Bridge 20 mm · Temple 145 mm',
}

const raw = [
  // ---------- Tidal ----------
  ['tide-solitaire', 'Tide Solitaire', 'Rings', 'tidal', 'marco-velasco', 'Final', 2027,
    'A single sea opal held by four uneven prongs, as if the setting is still being pulled by the tide.',
    [['Gold · Opal', 'gold', 'opal'], ['Silver · Opal', 'silver', 'opal'], ['Rose · Pearl', 'rose', 'pearl']], true],
  ['undertow-cuff', 'Undertow Cuff', 'Bracelets', 'tidal', 'lina-haddad', 'Prototype', 2027,
    'An open cuff dotted with stones that grow larger toward the front of the wrist, like foam gathering on sand.',
    [['Gold · Emerald', 'gold', 'emerald'], ['Silver · Sapphire', 'silver', 'sapphire']], false],
  ['sea-glass-drops', 'Sea Glass Drops', 'Earrings', 'tidal', 'marco-velasco', 'Final', 2027,
    'Long teardrops in matte-polished opal that catch light the way frosted glass does after years in the ocean.',
    [['Silver · Opal', 'silver', 'opal'], ['Gold · Emerald', 'gold', 'emerald']], true],
  ['shoreline-pendant', 'Shoreline Pendant', 'Necklaces', 'tidal', 'lina-haddad', 'Final', 2027,
    'A fine box chain carrying one weighty drop. Designed to sit exactly at the collarbone.',
    [['Gold · Opal', 'gold', 'opal'], ['Rose · Pearl', 'rose', 'pearl']], false],
  ['current-watch', 'Current', 'Watches', 'tidal', 'noor-elsayed', 'Concept', 2027,
    'A slim dress watch with a dial printed in a gradient of ocean depths and a strap of washed canvas.',
    [['Silver · Deep Blue', 'silver', 'sapphire'], ['Gold · Lagoon', 'gold', 'emerald']], false],
  ['drift-tote', 'Drift Tote', 'Bags', 'tidal', 'yuki-tanabe', 'Prototype', 2027,
    'Unlined vegetable-tanned leather that softens and darkens over a summer, closed with a single brass clasp.',
    [['Sand', 'gold', 'amber'], ['Sea Mist', 'silver', 'opal']], true],

  // ---------- Nocturne ----------
  ['nocturne-signet', 'Nocturne Signet', 'Rings', 'nocturne', 'marco-velasco', 'Final', 2026,
    'A heavy signet with a deep-cut stone. Built to be worn on the little finger and noticed at a distance.',
    [['Steel · Ruby', 'black', 'ruby'], ['Gold · Onyx', 'gold', 'onyx']], true],
  ['midnight-choker', 'Midnight Choker', 'Necklaces', 'nocturne', 'lina-haddad', 'Final', 2026,
    'A short, close-fitting chain with a sapphire drop that rests in the hollow of the throat.',
    [['Gold · Sapphire', 'gold', 'sapphire'], ['Steel · Ruby', 'black', 'ruby']], false],
  ['eclipse-hoops', 'Eclipse Hoops', 'Earrings', 'nocturne', 'marco-velasco', 'Prototype', 2026,
    'Studs that cast a dark crescent: a polished onyx drop half hidden behind a gold disc.',
    [['Gold · Onyx', 'gold', 'onyx'], ['Silver · Sapphire', 'silver', 'sapphire']], false],
  ['velvet-hour', 'Velvet Hour', 'Watches', 'nocturne', 'noor-elsayed', 'Final', 2026,
    'A black lacquer dial with no numerals — only gold markers that glow faintly in a dim room.',
    [['Gold · Onyx', 'gold', 'onyx'], ['Rose · Bordeaux', 'rose', 'ruby']], true],
  ['moonlit-frames', 'Moonlit Frames', 'Eyewear', 'nocturne', 'noor-elsayed', 'Prototype', 2026,
    'Perfectly round frames with smoke lenses and temples thin enough to disappear under hair.',
    [['Steel · Smoke', 'black', 'onyx'], ['Gold · Midnight', 'gold', 'sapphire']], false],
  ['after-dark-clutch', 'After Dark Clutch', 'Bags', 'nocturne', 'yuki-tanabe', 'Final', 2026,
    'A folded clutch made from a single piece of leather, with no visible stitching on the front face.',
    [['Onyx', 'gold', 'onyx'], ['Oxblood', 'silver', 'ruby']], false],

  // ---------- Desert Bloom ----------
  ['saguaro-band', 'Saguaro Band', 'Rings', 'desert-bloom', 'marco-velasco', 'Concept', 2027,
    'A ribbed band with a warm amber center, inspired by the vertical folds of a cactus trunk.',
    [['Rose · Amber', 'rose', 'amber'], ['Gold · Emerald', 'gold', 'emerald']], false],
  ['dune-chain', 'Dune Chain', 'Necklaces', 'desert-bloom', 'lina-haddad', 'Final', 2027,
    'A long, low chain ending in an amber drop that swings slightly when you walk.',
    [['Gold · Amber', 'gold', 'amber'], ['Rose · Ruby', 'rose', 'ruby']], true],
  ['bloom-studs', 'Bloom Studs', 'Earrings', 'desert-bloom', 'marco-velasco', 'Final', 2027,
    'Small rose-gold drops with a ruby petal, intentionally a little uneven from left ear to right.',
    [['Rose · Ruby', 'rose', 'ruby'], ['Gold · Amber', 'gold', 'amber']], false],
  ['mirage-bangle', 'Mirage Bangle', 'Bracelets', 'desert-bloom', 'lina-haddad', 'Prototype', 2027,
    'A beaded bangle where every bead is polished to a slightly different finish, like heat shimmer.',
    [['Gold · Amber', 'gold', 'amber'], ['Rose · Opal', 'rose', 'opal']], false],
  ['sunstone-aviators', 'Sunstone Aviators', 'Eyewear', 'desert-bloom', 'noor-elsayed', 'Final', 2027,
    'Light titanium frames with honey-gradient lenses designed for the harshest midday sun.',
    [['Gold · Honey', 'gold', 'amber'], ['Rose · Garnet', 'rose', 'ruby']], true],
  ['caravan-saddle', 'Caravan Saddle', 'Bags', 'desert-bloom', 'yuki-tanabe', 'Prototype', 2027,
    'A saddle bag with a deep curved flap and hand-burnished edges in desert tones.',
    [['Tan', 'gold', 'amber'], ['Terracotta', 'rose', 'ruby']], false],

  // ---------- Meridian ----------
  ['meridian-chrono', 'Meridian Chrono', 'Watches', 'meridian', 'noor-elsayed', 'Final', 2026,
    'A pilot-inspired chronograph with an oversized crown that is easy to use while wearing gloves.',
    [['Silver · Navy', 'silver', 'sapphire'], ['Gold · Black', 'gold', 'onyx']], true],
  ['compass-ring', 'Compass Ring', 'Rings', 'meridian', 'marco-velasco', 'Prototype', 2026,
    'A clean band topped by a kite-cut stone that points, quite literally, north.',
    [['Silver · Sapphire', 'silver', 'sapphire'], ['Gold · Emerald', 'gold', 'emerald']], false],
  ['latitude-links', 'Latitude Links', 'Bracelets', 'meridian', 'lina-haddad', 'Final', 2026,
    'Evenly spaced stones on a rigid oval, each one marking a line of latitude.',
    [['Silver · Onyx', 'silver', 'onyx'], ['Gold · Sapphire', 'gold', 'sapphire']], false],
  ['horizon-rounds', 'Horizon Rounds', 'Eyewear', 'meridian', 'noor-elsayed', 'Concept', 2027,
    'Everyday reading frames with a keyhole bridge and pale tinted lenses.',
    [['Silver · Clear', 'silver', 'opal'], ['Steel · Navy', 'black', 'sapphire']], false],
  ['atlas-crossbody', 'Atlas Crossbody', 'Bags', 'meridian', 'yuki-tanabe', 'Final', 2026,
    'A compact crossbody with a map pocket, a passport slot and nothing you do not need.',
    [['Graphite', 'silver', 'onyx'], ['Cognac', 'gold', 'amber']], true],
  ['equinox-pendant', 'Equinox Pendant', 'Necklaces', 'meridian', 'lina-haddad', 'Concept', 2027,
    'A balanced drop of equal length and width, cut from a single sapphire.',
    [['Silver · Sapphire', 'silver', 'sapphire'], ['Gold · Emerald', 'gold', 'emerald']], false],
]

const TAGS = {
  Rings: ['stacking', 'hand-set', 'everyday'],
  Necklaces: ['layering', 'pendant', 'adjustable'],
  Earrings: ['pair', 'lightweight', 'hypoallergenic posts'],
  Bracelets: ['open cuff', 'stackable', 'hand-finished'],
  Watches: ['automatic', 'sapphire crystal', 'interchangeable strap'],
  Bags: ['full-grain leather', 'hand-stitched', 'unisex'],
  Eyewear: ['titanium', 'UV400', 'lightweight'],
}

export const DESIGNS = raw.map(
  ([id, name, category, collection, designer, status, year, description, variants, featured], i) => ({
    id,
    code: `AU-${String(101 + i).padStart(4, '0')}`,
    name,
    category,
    collection,
    designer,
    status,
    year,
    description,
    featured,
    dimensions: DIMENSIONS[category],
    tags: TAGS[category],
    sketches: 6 + ((i * 7) % 14),
    variants: variants.map(([label, metal, stone]) => ({ label, metal, stone })),
  }),
)

export const getDesign = (id) => DESIGNS.find((d) => d.id === id)
export const getCollection = (slug) => COLLECTIONS.find((c) => c.slug === slug)
export const getDesigner = (id) => DESIGNERS.find((d) => d.id === id)
