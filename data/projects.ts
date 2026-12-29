// All portfolio projects in one place. The order of this list is the order on the website.
// To add a project: copy one block, give it a unique slug (used in its share link: /#/project/<slug>),
// put its pictures in public/images/projects and list them below.

export interface ProjectFact {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  title: string;
  location: string;
  category: string;
  status: string;
  hospitality?: boolean;
  proposal?: boolean; // design proposals: shown only in the Proposals part of the Hospitality page
  description: string;
  facts?: ProjectFact[];
  note?: string;
  image: string; // main picture, shown large
  thumb?: string; // only if the grid should show a different picture
  gallery: string[];
}

const P = '/images/projects/';
// Numbered files such as "regalia-oasis (3).webp"
const n = (name: string, nums: number[]) => nums.map(i => `${P}${name} (${i}).webp`);
// Files such as "anantara-jewel-bagh-03.webp"
const s = (name: string, nums: number[]) => nums.map(i => `${P}${name}-${String(i).padStart(2, '0')}.webp`);
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);

export const projects: Project[] = [
  {
    slug: 'vinayakam',
    title: 'Vinayakam',
    location: 'Jaipur, Rajasthan',
    category: 'Luxury Residences',
    status: 'Completed 2026',
    description:
      'A residence reached through its garden. A broad flight of lit stone steps climbs beside a still-water court, where a sculpted boat rests among low fountains against a green wall. Beyond it, a wide lawn opens to a hipped-roof pavilion, clipped trees and warm travertine walls, and planting continues up to the terrace so that the house appears to carry its landscape with it.',
    facts: [{ label: 'SJAA scope', value: 'Landscape design' }],
    image: s('vinayakam', [1])[0],
    gallery: s('vinayakam', range(2, 13)),
  },
  {
    slug: 'shree-ram-niwas',
    title: 'Shree Ram Niwas',
    location: 'Jaipur, Rajasthan',
    category: 'Luxury Residences',
    status: 'Completed 2026',
    description:
      'Gardens held inside architecture. Great circular and arched openings in the stone façade frame planted terraces, with sculptural trees, hanging greenery and shaded lounges on every level. At the ground, a stone forecourt gathers cloud-pruned bonsai, a bronze figure and broad steps; on the roof, a palm garden sits under a light canopy, open to the sky and the evening breeze.',
    facts: [{ label: 'SJAA scope', value: 'Landscape design' }],
    image: s('shree-ram-niwas', [1])[0],
    gallery: s('shree-ram-niwas', range(2, 18)),
  },
  {
    slug: 'raamam',
    title: 'Raamam',
    location: 'Jaipur, Rajasthan',
    category: 'Luxury Residences',
    status: 'Completed 2026',
    description:
      'A corner residence softened by a continuous garden edge. Frangipani, palms and layered shrubs rise against a calm stone boundary, uplit at dusk so that foliage and shadow become part of the façade. Inside the wall, a slender lawn, a shaded pavilion and planted terraces give every level its own green outlook.',
    facts: [{ label: 'SJAA scope', value: 'Landscape design' }],
    image: s('raamam', [1])[0],
    gallery: s('raamam', range(2, 9)),
  },
  {
    slug: 'anantara-jewel-bagh',
    title: 'Anantara Jewel Bagh',
    location: 'Jaipur, Rajasthan',
    category: 'Hospitality',
    status: 'Completed 2024',
    hospitality: true,
    description:
      'A 5-star palatial hotel where the landscape is the transition into a royal setting. A grand central courtyard links geometric, multi-level lawns, stone pathways and peripheral terraces. Expansive lawns such as Amer Bagh are planned for large gatherings, while character-rich hardscapes such as Baradari Chowk sit close to water features, fountains and open-air pavilions, framed by classical Rajasthani stonework.',
    facts: [
      { label: 'Area', value: '5.5 acres (2,39,580 sq ft)' },
      { label: 'Architect', value: 'Graphite Design Studio' },
      { label: 'SJAA scope', value: 'Landscape design' },
    ],
    image: s('anantara-jewel-bagh', [5])[0],
    gallery: s('anantara-jewel-bagh', [1, 4, 3, 6, 7, 8]),
  },
  {
    slug: 'nowal-naturecare-resort',
    title: 'Nowal NatureCare Resort',
    location: 'Badhal, Rajasthan',
    category: 'Hospitality',
    status: 'Completed 2025',
    hospitality: true,
    description:
      'A holistic wellness retreat where architecture, nature and healing coexist. The master plan creates a serene journey through healing gardens, therapy zones, yoga and meditation spaces. The poolside landscape brings together an accessible swimming pool, a jacuzzi, a yoga deck and lush planting, so that water and greenery set a calm, restorative tone across the campus.',
    facts: [
      { label: 'Area', value: '7.75 acres' },
      { label: 'Architect', value: 'Rajkumar Architects' },
      { label: 'SJAA scope', value: 'Landscape design' },
    ],
    thumb: s('nowal-naturecare', [3])[0],
    image: n('nowal-new', [19])[0],
    gallery: [
      ...s('nowal-naturecare', [3]),
      ...n('nowal-new', [20]),
      ...s('nowal-naturecare', [1, 2, 4]),
      ...n('nowal-new', [12, 1, 14, 6]),
      ...n('nowal', [16, 13, 10, 4, 18]),
      ...n('nowal-new', [15]),
      ...s('nowal-naturecare', [5, 8, 9]),
    ],
  },
  {
    slug: 'sand-dunes-resort',
    title: 'Sand Dunes Resort',
    location: 'Pushkar, Rajasthan',
    category: 'Hospitality',
    status: 'Ongoing',
    hospitality: true,
    description:
      'A desert-inspired hospitality landscape under the Aravalli foothills. A grand arrival is defined by a sculptural water feature and distinctive stone paving. Expansive party lawns, a tranquil temple garden and a curvilinear pool are tied together with indigenous materials, climate-responsive shading and lush planting.',
    facts: [
      { label: 'Area', value: '8.5 acres' },
      { label: 'Architect', value: 'Sheetal Kumar & Associates' },
      { label: 'SJAA scope', value: 'Landscape design' },
    ],
    note: 'Pictures are artist\'s impressions and design drawings.',
    image: s('sand-dunes-resort', [1])[0],
    gallery: [...s('sand-dunes-resort', [2, 3, 4, 5]), `${P}pushkar.webp`],
  },
  {
    slug: 'chitrakoot-farms',
    title: 'Chitrakoot Farms',
    location: 'Bassi, Jaipur',
    category: 'Housing & Townships',
    status: 'Ongoing',
    description:
      'A luxury farmhouse community on the outskirts of Jaipur, envisioned as a blend of nature, recreation and contemporary living. A welcoming arrival unfolds through landscaped boulevards and green corridors alive with native flora and seasonal colour. The master plan brings together jogging trails, children\'s play areas, sunken seating with barbecue spaces, a pool with jacuzzi, a gym, an elders\' lounge and recreational courts, all rooted in Vastu principles and climate-responsive planning.',
    facts: [
      { label: 'Area', value: '18.38 acres (8,00,633 sq ft)' },
      { label: 'Architect', value: 'Rajkumar Architects' },
      { label: 'SJAA scope', value: 'Landscape design' },
    ],
    note: 'Renders are artist\'s impressions.',
    image: s('chitrakoot-farms', [11])[0],
    gallery: s('chitrakoot-farms', range(1, 21).filter(i => i !== 11)),
  },
  {
    slug: 'fateh-grand',
    title: 'Fateh Grand',
    location: 'Jalore, Rajasthan',
    category: 'Housing & Townships',
    status: 'Ongoing, proposal stage',
    description:
      'A Modern Mediterranean luxury villa township in Jalore, on a 6.13-acre site: tree-lined avenues, a clubhouse with an event lawn, a swimming pool with deck and gazebo, a central landscaped garden, a yoga lawn and a children\'s play area. Architecture and landscape are designed together by one team, so that the streets, the villa frontages and the shared gardens read as one place, by day and by evening.',
    facts: [
      { label: 'Site', value: '6.13 acres' },
      { label: 'SJAA role', value: 'Architect & landscape consultants' },
    ],
    note: 'Artist\'s impressions. Proposal stage, not yet built.',
    image: s('fateh-grand', [25])[0], // the aerial view comes first, to show the scale at once
    gallery: s('fateh-grand', [1, 11, ...range(3, 10), ...range(12, 24), 2]),
  },
  {
    slug: 'elysian-heaven',
    title: 'Elysian Heaven',
    location: 'Jaipur, Rajasthan',
    category: 'Luxury Residences',
    status: 'Completed 2023',
    description:
      'Two connected homes share one landscaped courtyard. A carved pooja pavilion stands over water at its centre, reached by stepping stones across the lawn, with green walls and a cascading fountain close by. Above, a terrace garden with a pergola and sculpture joins the two homes again in the open air.',
    facts: [
      { label: 'Area', value: '7,730 sq ft' },
      { label: 'Architect', value: 'Rajkumar Architects' },
    ],
    image: '/images/hero/heroslide (1).webp',
    gallery: n('Elysian Heaven', [1, 3, 7, 4, 2, 14]),
  },
  {
    slug: 'glass-haven',
    title: 'Glass Haven',
    location: 'Jaipur, Rajasthan',
    category: 'Private Estates',
    status: 'Completed 2024',
    description:
      'A garden estate gathered around a long, still pool. Glass-walled pavilions under deep hipped roofs open to a chequered stone deck, sun loungers stand in the shallow water, and planted beds and sculpted trees frame the lawn beyond. After dark, concealed lighting turns the pavilions into lanterns over the water.',
    facts: [
      { label: 'Area', value: '56,242 sq ft' },
      { label: 'Architect', value: 'Design Square' },
    ],
    image: n('glass-haven', [24])[0],
    gallery: n('glass-haven', [9, 8, 2, 5, 7, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23]),
  },
  {
    slug: 'blossom-ridge',
    title: 'Blossom Ridge',
    location: 'Jaipur, Rajasthan',
    category: 'Private Estates',
    status: 'Completed 2022',
    description:
      'A luxurious two-storey outhouse retreat. A landscaped garden and an inviting pool create a serene outdoor setting; the ground floor opens fully to the garden for entertaining, while guest suites above overlook the greenery.',
    facts: [
      { label: 'Area', value: '4,387 sq ft' },
      { label: 'Architect', value: 'Design Square' },
    ],
    image: n('blossom-ridge', [2])[0],
    gallery: n('blossom-ridge', [6, 10, 9, 1, 3, 8, 11, 4, 5, 7]),
  },
  {
    slug: 'regalia-oasis',
    title: 'Regalia Oasis',
    location: 'Jaipur, Rajasthan',
    category: 'Private Estates',
    status: 'Completed 2024',
    description:
      'An outhouse nestled in a lush natural setting. Expansive glass façades frame panoramic garden views, and dense native planting creates a secluded, immersive retreat where nature becomes part of everyday living.',
    facts: [
      { label: 'Area', value: '7,457 sq ft' },
      { label: 'Architect', value: 'Design Square' },
    ],
    image: n('regalia-oasis', [21])[0],
    gallery: n('regalia-oasis', range(1, 29).filter(i => i !== 21)),
  },
  {
    slug: 'classic-oasis',
    title: 'Classic Oasis',
    location: 'C-Scheme, Jaipur',
    category: 'Luxury Residences',
    status: 'Completed 2024',
    description:
      'Located in Jaipur\'s C-Scheme, this residence blends classical elegance with contemporary luxury. A double-height entrance brings in abundant light, and the landscape orchestrates a dialogue between monumental materiality and delicate softscapes.',
    facts: [
      { label: 'Area', value: '9,311 sq ft' },
      { label: 'Architect', value: 'Design Square' },
    ],
    image: n('Classic Oasis', [26])[0],
    gallery: n('Classic Oasis', [1, 7, ...range(2, 29).filter(i => i !== 26 && i !== 7 && i !== 18)]),
  },
  {
    slug: 'opulent-nest',
    title: 'Opulent Nest',
    location: 'Jaipur, Rajasthan',
    category: 'Luxury Residences',
    status: 'Completed 2025',
    description:
      'Timeless design with contemporary elegance: a serene pooja space at the entrance, a double-height dining area full of natural light, and a warm, neutral palette, with gardens and glazing that invite the surrounding ecology into the home.',
    facts: [
      { label: 'Area', value: '4,582 sq ft' },
      { label: 'Architect', value: 'Rajkumar Architects' },
    ],
    image: n('Opulent Nest', [5])[0],
    gallery: n('Opulent Nest', [1, 2, 3, 4, 6, 7, 8, 9, 10]),
  },
  {
    slug: 'cultural-elegance-residency',
    title: 'Cultural Elegance Residency',
    location: 'Bikaner, Rajasthan',
    category: 'Luxury Residences',
    status: 'Completed 2021',
    description:
      'A residence that celebrates Rajasthan\'s architectural heritage through an intricately crafted jali façade. Water features, lush planting and inviting seating areas create a tranquil connection with nature and temper the desert sun.',
    facts: [
      { label: 'Area', value: '4,675 sq ft' },
      { label: 'Architect', value: 'Design Square' },
    ],
    image: n('Cultural Elegance Residency', [26])[0],
    gallery: n('Cultural Elegance Residency', [14, 11, 27, 18, 24]),
  },
  {
    slug: 'laxmi-poddar-seva-sadan',
    title: 'Laxmi Poddar Seva Sadan',
    location: 'Salasar, Rajasthan',
    category: 'Institutional & Commercial',
    status: 'Completed 2024',
    description:
      'A calm, inclusive, people-centric landscape for a community institution. Gardens, shaded pathways, seating areas and open spaces encourage social interaction and relaxation, balancing everyday function with a strong connection to nature.',
    facts: [
      { label: 'Area', value: '95,568 sq ft' },
    ],
    image: n('laxmi poddar', [10])[0],
    gallery: n('laxmi poddar', [5, 4, 6, 1, 2, 3, 8, 9]),
  },
  {
    slug: 'zenith-terraces',
    title: 'Zenith Terraces',
    location: 'Jaipur, Rajasthan',
    category: 'Terraces & Rooftops',
    status: 'Completed',
    description:
      'A set of city rooftops turned into layered garden retreats. Living green walls wrap the terrace edges, timber decks and lounge pockets sit between deep planting beds, and a crafted timber art wall, sculptural pieces and a quiet water feature give each terrace its own focal point.',
    facts: [
      { label: 'Architect', value: 'Design Square' },
    ],
    image: n('Zenith terraces', [3])[0],
    gallery: n('Zenith terraces', [8, 2, 5, 1, 4, 6, 7]),
  },
  {
    slug: 'classical-grandeur',
    title: 'Classical Grandeur',
    location: 'Jaipur, Rajasthan',
    category: 'Luxury Residences',
    status: 'Completed 2024',
    description:
      'A sculpture-lined pool court, terrace lounges and a Buddha garden: a stately composition of formal gardens and architectural symmetry, designed to age gracefully.',
    facts: [
      { label: 'Area', value: '8,150 sq ft' },
      { label: 'Architect', value: 'Design Square' },
    ],
    image: n('Classical Grandeur', [2])[0],
    gallery: n('Classical Grandeur', [20, 8, 9, 12, 6, 4, 18, 17, 21]),
  },
  {
    slug: 'vrindavan-township',
    title: 'Vrindavan Township',
    location: 'Jaipur, Rajasthan',
    category: 'Housing & Townships',
    status: 'Completed',
    description:
      'A township-scale landscape framework: a ceremonial gateway and arrival plaza, tree-lined boulevards, neighbourhood parks and green plot frontages, planned as one continuous landscape so that every street and open space reads as part of a single identity.',
    image: n('vrindavan township', [5])[0],
    gallery: n('vrindavan township', [7, 2, 8, 6, 1, 4, 3]),
  },
  {
    slug: 'grand-colonnade',
    title: 'Grand Colonnade',
    location: 'Jaipur, Rajasthan',
    category: 'Luxury Residences',
    status: 'Completed 2025',
    description: 'A sculpture-anchored arrival court and a tranquil water body, framed by the rhythmic structural bays of the home.',
    facts: [
      { label: 'Area', value: '8,100 sq ft' },
      { label: 'Architect', value: 'Rajkumar Architects' },
    ],
    image: n('Grand Colonnade', [18])[0],
    gallery: [...n('Grand Colonnade', [20, 10, 5, 2, 14, 9, 21, 3, 6, 12]), ...s('more-residences', [1])],
  },
  {
    slug: 'verve-residence',
    title: 'The Verve Residence',
    location: 'Jaipur, Rajasthan',
    category: 'Luxury Residences',
    status: 'Completed 2025',
    description:
      'An entrance that appears to float: lit stone slabs and steps hover above planted ground and lead to the door. Above, a terrace garden gathers around a fountain table, with a bronze figure, a bamboo edge and a hanging daybed, and changes character from day to night. Planted balconies carry the green up every level of the façade.',
    facts: [
      { label: 'Area', value: '3,599 sq ft' },
      { label: 'Architect', value: 'Rajkumar Architects' },
    ],
    image: s('verve-residence', [1])[0],
    gallery: s('verve-residence', range(2, 12)),
  },
  {
    slug: 'private-residence',
    title: 'Private Residence',
    location: 'Rajasthan',
    category: 'Luxury Residences',
    status: 'Completed 2021',
    description:
      'A home that meets its garden through water. A long channel runs below a textured wall to a shaded porch, where a pair of embracing figures stands among areca palms and planting pockets. On the upper levels, covered decks, stone planters and a roof garden with a tiled pavilion give the family an outdoor room at every height.',
    facts: [
      { label: 'Area', value: '3,254 sq ft' },
      { label: 'Architect', value: 'Design Square' },
    ],
    image: s('private-residence', [1])[0],
    gallery: s('private-residence', range(2, 14)),
  },
  {
    slug: 'bungalow-8',
    title: 'Bungalow 8',
    location: 'Jaipur, Rajasthan',
    category: 'Private Estates',
    status: 'Completed 2024',
    description: 'A curved stone water wall and a garden walk around a contemporary outhouse.',
    facts: [
      { label: 'Area', value: '42,134 sq ft' },
      { label: 'Architect', value: 'Design Square' },
    ],
    image: s('bungalow-8', [2])[0],
    gallery: s('bungalow-8', [1, 3, 5, 4, 7, 6, 8, 9]),
  },
  {
    slug: 'samurai-valley',
    title: 'Samurai Valley',
    location: 'Jaipur, Rajasthan',
    category: 'Housing & Townships',
    status: 'Completed',
    description:
      'Integrating residential clusters with the natural contours of the valley, this development fosters a deep connection to the outdoors.',
    image: n('samurai valley', [3])[0],
    gallery: n('samurai valley', [5, 2, 1, 4]),
  },
  {
    slug: 'vrindavan-greens',
    title: 'Vrindavan Greens',
    location: 'Jaipur, Rajasthan',
    category: 'Housing & Townships',
    status: 'Completed',
    description: 'A residential sector that marries high-density living with lush, accessible landscapes.',
    image: n('Vrindavan Greens', [5])[0],
    gallery: n('Vrindavan Greens', [1, 2, 3, 4]),
  },
  {
    slug: 'gunsagar-valley',
    title: 'Gunsagar Valley',
    location: 'Jaipur, Rajasthan',
    category: 'Housing & Townships',
    status: 'Ongoing',
    description: 'An ongoing project that prioritises ecological restoration alongside residential development.',
    image: n('gunsagar', [2])[0],
    gallery: n('gunsagar', [1, 3]),
  },
  {
    slug: 'garden-house-prime',
    title: 'Garden House Prime',
    location: 'Reengus, Rajasthan',
    category: 'Housing & Townships',
    status: 'Ongoing',
    description: 'A residential enclave where every dwelling is connected to a central, thriving garden.',
    image: `${P}garden house.webp`,
    gallery: [],
  },
  {
    slug: 'palace-resort-proposal',
    title: 'Palace Resort Landscape',
    location: 'Rajasthan',
    category: 'Design Proposal',
    status: 'Concept, not built',
    proposal: true,
    description:
      'A concept landscape for a palace resort in Rajasthan, planned as a sequence of places: a ceremonial gateway and arrival court, a reflection pavilion on still water, a stepwell for celebrations, a rose garden arcade, a garden laid out like a Persian carpet, a desert court and a rooftop pool. Each place was developed from precedent study to elevation to finished view.',
    facts: [
      { label: 'Zones', value: '25+' },
      { label: 'Precedents studied', value: '55+' },
      { label: 'SJAA scope', value: 'Landscape design' },
    ],
    note: 'Conceptual views and drawings by SJAA. Not a built project.',
    image: s('resort-proposal', [1])[0],
    gallery: s('resort-proposal', range(2, 16)),
  },
];

// Old addresses that must keep working
const MOVED: Record<string, string> = { 'the-floating-foyer': 'verve-residence' };
export const findProject = (slug: string) => projects.find(p => p.slug === (MOVED[slug] || slug));
