export type PlantCategory = 'All' | 'Indoor' | 'Outdoor Flowering' | 'Plantations';

export interface NurseryService {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image?: string;
  imageAlt?: string;
  inquiryServiceValue: string;
}

export interface PlantSpecimen {
  id: string;
  code: string;
  name: string;
  botanicalName: string;
  category: Exclude<PlantCategory, 'All'>;
  light: string;
  matureHeight: string;
  careNote: string;
  description: string;
}

export interface LandscapeProject {
  id: string;
  title: string;
  location: string;
  category: string;
  metric: string;
  summary: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_luxury_nursery_1797143536963.jpg';
export const SHOWCASE_IMAGE = '/src/assets/images/showcase_courtyard_project_1797143537727.jpg';

export const NURSERY_STATS = [
  { value: '28+ Years', label: 'Horticultural cultivation heritage' },
  { value: '450+', label: 'Acclimatized plant varieties in stock' },
  { value: '1,200+', label: 'Private gardens & estates planted' },
  { value: '98%', label: 'First-year plantation survival rate' },
];

export const NURSERY_SERVICES: NurseryService[] = [
  {
    id: 'indoor',
    number: '01.',
    title: 'Indoor Botanical Curation',
    subtitle: 'Architectural foliage for residences, lobbies, and studios',
    description:
      'Climate-conditioned indoor specimens paired with hand-finished ceramic, stone, and terracotta planters. Selected for natural light balance, air quality, and year-round sculptural presence.',
    highlights: ['Fiddle Leaf Fig, Monstera & Rubber Plant', 'Matched matte stone & ceramic planters', 'On-site placement and care guide'],
    image: '/src/assets/images/service_indoor_plants_1797143537007.jpg',
    imageAlt: 'Sunlit architectural room with Fiddle Leaf Fig, Monstera Deliciosa, and rubber plant in stone planters',
    inquiryServiceValue: 'Indoor Plants',
  },
  {
    id: 'outdoor',
    number: '02.',
    title: 'Outdoor Flowering Gardens',
    subtitle: 'Seasonal colour beds, pergolas, and fragrant courtyards',
    description:
      'Layered flowering borders engineered for continuous bloom cycles across summer, monsoon, and winter seasons—bringing natural fragrance and visual depth to terraces and lawns.',
    highlights: ['Bougainvillea, Plumeria & Hibiscus cultivars', 'Perennial rose & jasmine border design', 'Pollinator-friendly seasonal mixes'],
    image: '/src/assets/images/service_outdoor_flowering_1797143537293.jpg',
    imageAlt: 'Lush outdoor flowering courtyard pathway lined with bougainvillea and white plumeria blooms',
    inquiryServiceValue: 'Outdoor Flowering',
  },
  {
    id: 'plantations',
    number: '03.',
    title: 'Estate & Avenue Plantations',
    subtitle: 'Large-scale palms, shade avenues, and orchard saplings',
    description:
      'Uniformly graded, disease-free saplings and mature specimen trees ready for farmhouses, resorts, residential townships, and commercial green belts with full transport and planting support.',
    highlights: ['Royal Palms, Foxtail Palms & Avenue trees', 'Grafted mango, guava & citrus orchards', 'Bulk supply with root-ball protection'],
    image: '/src/assets/images/service_plantations_1797143536066.jpg',
    imageAlt: 'Estate driveway lined with symmetrical mature royal palms and green orchard rows at golden hour',
    inquiryServiceValue: 'Plantations & Bulk Supply',
  },
  {
    id: 'care',
    number: '04.',
    title: 'Soil Health & Seasonal Care',
    subtitle: 'Long-term horticultural stewardship after planting',
    description:
      'Healthy roots define lasting beauty. Our gardeners provide organic soil conditioning, pruning calendars, drip-irrigation checks, and seasonal repotting for thriving residential and commercial grounds.',
    highlights: ['Organic vermicompost & coco-peat blends', 'Structural pruning & flowering feeds', 'Quarterly estate maintenance visits'],
    inquiryServiceValue: 'Seasonal Maintenance',
  },
];

export const PLANT_SPECIMENS: PlantSpecimen[] = [
  {
    id: 'fiddle-leaf-fig',
    code: 'No. 01',
    name: 'Fiddle Leaf Fig',
    botanicalName: 'Ficus lyrata',
    category: 'Indoor',
    light: 'Bright indirect',
    matureHeight: '4–8 ft',
    careNote: 'Moderate water',
    description: 'Broad, violin-shaped emerald leaves trained into upright architectural forms for living rooms and double-height foyers.',
  },
  {
    id: 'monstera-deliciosa',
    code: 'No. 02',
    name: 'Swiss Cheese Plant',
    botanicalName: 'Monstera deliciosa',
    category: 'Indoor',
    light: 'Filtered shade',
    matureHeight: '3–6 ft',
    careNote: 'Weekly watering',
    description: 'Deeply fenestrated tropical foliage acclimated to indoor humidity, ideal for shaded lounges and contemporary offices.',
  },
  {
    id: 'peace-lily',
    code: 'No. 03',
    name: 'Peace Lily',
    botanicalName: 'Spathiphyllum wallisii',
    category: 'Indoor',
    light: 'Low to medium',
    matureHeight: '1.5–3 ft',
    careNote: 'Moist well-draining',
    description: 'Glossy dark leaves paired with serene white spathes, dependable in soft-lit bedrooms, hallways, and reception desks.',
  },
  {
    id: 'bougainvillea',
    code: 'No. 04',
    name: 'Bougainvillea',
    botanicalName: 'Bougainvillea spectabilis',
    category: 'Outdoor Flowering',
    light: 'Full sun',
    matureHeight: '6–15 ft',
    careNote: 'Drought tolerant',
    description: 'Vibrant magenta, coral, and ivory bracts bred for compound walls, arched trellises, and sun-drenched terrace parapets.',
  },
  {
    id: 'frangipani',
    code: 'No. 05',
    name: 'Frangipani (Champa)',
    botanicalName: 'Plumeria rubra',
    category: 'Outdoor Flowering',
    light: 'Full sun',
    matureHeight: '8–18 ft',
    careNote: 'Low water',
    description: 'Sculptural branching crowns bearing fragrant white-and-gold clusters from spring through late autumn.',
  },
  {
    id: 'hibiscus',
    code: 'No. 06',
    name: 'Ornamental Hibiscus',
    botanicalName: 'Hibiscus rosa-sinensis',
    category: 'Outdoor Flowering',
    light: 'Full sun',
    matureHeight: '4–8 ft',
    careNote: 'Regular watering',
    description: 'Large double and single blooms in terracotta, blush pink, and crimson for lush evergreen flowering hedges.',
  },
  {
    id: 'royal-palm',
    code: 'No. 07',
    name: 'Royal Palm',
    botanicalName: 'Roystonea regia',
    category: 'Plantations',
    light: 'Full sun',
    matureHeight: '25–50 ft',
    careNote: 'Deep root soak',
    description: 'Clean, smooth grey trunks topped by feathery crowns—the hallmark choice for grand driveways, resorts, and avenues.',
  },
  {
    id: 'grafted-mango',
    code: 'No. 08',
    name: 'Grafted Mango Saplings',
    botanicalName: 'Mangifera indica',
    category: 'Plantations',
    light: 'Full sun',
    matureHeight: '15–30 ft',
    careNote: 'Orchard schedule',
    description: 'Certified high-yield varieties grafted on hardy rootstock for farmhouse orchards and commercial acreage.',
  },
  {
    id: 'areca-hedge',
    code: 'No. 09',
    name: 'Areca & Bamboo Screens',
    botanicalName: 'Dypsis lutescens',
    category: 'Plantations',
    light: 'Sun to part shade',
    matureHeight: '6–12 ft',
    careNote: 'Steady moisture',
    description: 'Dense multi-stem screening stock supplied in bulk to establish calm natural privacy along estate perimeters.',
  },
];

export const LANDSCAPE_PROJECTS: LandscapeProject[] = [
  {
    id: 'villa-courtyard',
    title: 'Private Villa Courtyard',
    location: 'Lucknow Estate Belt',
    category: 'Residential Landscape',
    metric: '320+ specimens installed in 18 days',
    summary:
      'Layered tropical canopy, fragrant plumeria borders, and shaded veranda planters built around a quiet limestone reflecting pool.',
  },
  {
    id: 'resort-avenue',
    title: 'Heritage Retreat Avenue',
    location: 'Kanpur–Unnao Corridor',
    category: 'Hospitality Plantation',
    metric: '140 mature royal palms · 99% survival',
    summary:
      'Symmetrical entrance boulevard and flowering courtyard gardens prepared for year-round guest hospitality with minimal irrigation load.',
  },
  {
    id: 'orchard-block',
    title: 'Greenfield Orchard & Windbreak',
    location: 'Barabanki Farmlands',
    category: 'Bulk Plantation Supply',
    metric: '12 acres planted · 1,800+ saplings',
    summary:
      'Soil-tested pit preparation and uniform supply of grafted mango, guava, and perimeter shade trees delivered in staggered batches.',
  },
];

export const SERVICE_OPTIONS = [
  'Indoor Plants',
  'Outdoor Flowering',
  'Plantations & Bulk Supply',
  'Landscaping & Design',
  'Seasonal Maintenance',
];

export const SCALE_OPTIONS = [
  'Home / Balcony',
  'Villa / Farmhouse',
  'Commercial / Resort',
  'Agricultural / Acreage',
];
