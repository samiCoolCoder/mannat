// ---------------------------------------------------------------------------
// Central content source for Mannat Insulation Engineering.
// All copy and references are drawn from the company profile. Placeholders are
// clearly marked and no certifications, awards or project values are invented.
// ---------------------------------------------------------------------------

export const company = {
  name: 'Mannat Insulation Engineering',
  short: 'MIE',
  tagline: 'Industrial Insulation Engineers & Contractors',
  founder: 'Ravindra Patle',
  established: '1 April 2019',
  email: 'mannatinsulationengineering@gmail.com',
  phones: ['+91 7984300572', '+91 9328976637', '+91 9974298774'],
  // wa.me requires country code + number, no symbols
  whatsapp: '917984300572',
}

export type NavItem = { label: string; to: string }

export const navItems: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Industries', to: '/industries' },
  { label: 'Projects', to: '/projects' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

export type Stat = {
  value: number
  display?: string
  suffix?: string
  count: boolean
  label: string
}

export const stats: Stat[] = [
  { value: 2019, display: '2019', count: false, label: 'Established' },
  { value: 20, suffix: '+', count: true, label: 'Years of founder experience' },
  { value: 150, count: true, label: 'Skilled manpower capacity' },
]

export type Service = {
  slug: string
  number: string
  title: string
  icon: string
  short: string
  image: string
  intro: string[]
  materials: string[]
  applications: string[]
  note?: string
}

export const services: Service[] = [
  {
    slug: 'hot-insulation',
    number: '01',
    title: 'Hot Insulation',
    icon: 'flame',
    short:
      'High-temperature thermal insulation for pipelines, vessels and equipment — engineered to keep heat in and energy costs down.',
    image: '/images/svc-valves.jpg',
    intro: [
      'Supply and application of hot insulation systems with the appropriate grade, density and thickness for the temperature that needs to be maintained. The materials work to prevent pipes and equipment from losing heat, keeping warmth inside the system and helping to cut facility energy bills over the long run.',
      'The right material depends entirely on the intended purpose and the maximum operating temperature of the component being insulated. We select and apply the correct system for each duty, with protective metal cladding finished to a clean, durable standard.',
    ],
    materials: [
      'Lightly Resin Bonded Mattress (LRBM)',
      'Pipe Sections',
      'Mineral Wool',
      'Glass Wool',
      'Ceramic Wool',
      'Fiberglass',
      'Calcium Silicate',
      'Foam Glass',
      'Aluminium, GI & SS protective cladding',
    ],
    applications: [
      'Pipelines',
      'Vessels',
      'Exchangers',
      'Tanks',
      'Reactors',
      'Columns',
      'Chimneys',
      'Industrial equipment',
    ],
  },
  {
    slug: 'cold-insulation',
    number: '02',
    title: 'Cold Insulation',
    icon: 'snowflake',
    short:
      'Low-temperature and sub-zero insulation with vapour barriers to control condensation and protect process integrity.',
    image: '/images/svc-cold.jpg',
    intro: [
      'Supply and application of cold insulation on pipe sections and equipment using hot-cold bituminous adhesives, reinforcement cloth and vapour barriers over pipelines, vessels, reactors, tanks, chillers and ducting — with a suitable grade, density and thickness of material for optimum results.',
      'As with hot insulation, the materials are matched to the particular piping system. Closed-cell systems help manage condensation and keep low-temperature and below-freezing media stable and efficient.',
    ],
    materials: [
      'Pre-formed Thermocol (Polystyrene)',
      'Polyurethane Foam (PUF)',
      'Foam Glass',
      'Armaflex',
      'Nitrile Rubber',
      'Vapour barriers',
    ],
    applications: [
      'Pipelines',
      'Vessels',
      'Reactors',
      'Tanks',
      'Chillers',
      'Ducting',
    ],
  },
  {
    slug: 'acoustic-insulation',
    number: '03',
    title: 'Acoustic Insulation',
    icon: 'audio-waveform',
    short:
      'Professional acoustic and noise-control insulation for industrial plant, equipment and enclosures.',
    image: '/images/proj_x156_1.jpg',
    intro: [
      'Solution-based acoustic and thermo-acoustic insulation designed for industrial environments. Systems are built around the specific equipment, layout and comfort requirements of the site.',
      'We design and apply noise-control treatments as part of a wider thermal and thermo-acoustic strategy, following our quality and HSE protocols throughout.',
    ],
    materials: [
      'Acoustic lagging systems',
      'Thermo-acoustic composite build-ups',
      'Noise-control enclosures & cladding',
    ],
    applications: [
      'Plant rooms',
      'Ducting & air handling',
      'Equipment enclosures',
      'Industrial facilities',
    ],
    note: 'Acoustic performance is designed to the requirements of each project.',
  },
  {
    slug: 'hvac-ac-ducting',
    number: '04',
    title: 'HVAC & AC Ducting',
    icon: 'wind',
    short:
      'Specialised AC ducting, duct insulation and related contracting for industrial and commercial facilities.',
    image: '/images/proj_x162_2.jpg',
    intro: [
      'Specialised air-conditioning ducting and related insulation contracting. We fabricate, insulate and install duct systems and provide the associated thermal and thermo-acoustic treatment.',
      'Ducting work is delivered with the same engineering discipline and finish standards as our thermal insulation services, with skilled manpower deployed to suit the scale of the project.',
    ],
    materials: [
      'GI sheet ducting',
      'Duct insulation & cladding',
      'Flexible & rigid duct systems',
    ],
    applications: [
      'Factories & plant rooms',
      'Commercial HVAC',
      'Process ventilation',
      'Industrial facilities',
    ],
  },
]

export type WhyItem = { icon: string; title: string; text: string }

export const whyChooseUs: WhyItem[] = [
  {
    icon: 'award',
    title: '20 years of founder experience',
    text: 'Led by Ravindra Patle, who built the company on two decades of hands-on insulation expertise.',
  },
  {
    icon: 'users',
    title: 'Skilled manpower of 150',
    text: 'A trained workforce with the capacity to resource projects at industrial scale.',
  },
  {
    icon: 'settings-2',
    title: 'Customised solutions',
    text: 'Insulation designed around your equipment, media and site conditions — not off-the-shelf.',
  },
  {
    icon: 'package-check',
    title: 'Material supply & application',
    text: 'We provide the insulation materials as well as expert on-site application.',
  },
  {
    icon: 'thermometer',
    title: 'Thermal & acoustic expertise',
    text: 'Hot, cold, acoustic and thermo-acoustic systems under one engineering team.',
  },
  {
    icon: 'badge-check',
    title: 'Quality management',
    text: 'A defined Quality Management approach with a strict set of working protocols.',
  },
  {
    icon: 'shield-check',
    title: 'HSE policy',
    text: 'A Health, Safety and Environment policy applied across every site we work on.',
  },
]

export type Industry = { name: string; image: string; blurb: string }

export const industries: Industry[] = [
  {
    name: 'Pharmaceutical',
    image: '/images/proj_x157_2.jpg',
    blurb: 'Reactors, vessels and process lines insulated for pharma production.',
  },
  {
    name: 'Chemical',
    image: '/images/proj_x159_1.jpg',
    blurb: 'Thermal and cold insulation for chemical process plants.',
  },
  {
    name: 'Petrochemical',
    image: '/images/hero.jpg',
    blurb: 'Insulation and cladding for high-duty petrochemical equipment.',
  },
  {
    name: 'Glass Manufacturing',
    image: '/images/proj_x161_1.jpg',
    blurb: 'High-temperature insulation for glass production facilities.',
  },
  {
    name: 'Textile',
    image: '/images/svc-duct-hall.jpg',
    blurb: 'Thermal and HVAC insulation for textile manufacturing units.',
  },
  {
    name: 'Industrial Manufacturing',
    image: '/images/proj_x164_1.jpg',
    blurb: 'Ducting, equipment and plant-room insulation across industry.',
  },
]

export type Reference = { name: string; location?: string }

// Names preserved as supplied. Locations are taken from the company profile.
export const references: Reference[] = [
  { name: 'Itarak Chemicals Limited', location: 'Vadodara' },
  { name: 'Aarpan Remedies', location: 'Chhatral' },
  { name: 'Sterling Biotech Limited', location: 'Vadodara' },
  { name: 'Hansman Textile', location: 'Vadodara' },
  { name: 'Kosamba Glass Deco Pvt. Ltd.', location: 'Vadodara' },
  { name: 'Lyka Industries Limited', location: 'Ankleshwar' },
  { name: 'Shiva Performance Material' },
  { name: 'Farmsom Pharmaceutical' },
  { name: 'Diamines and Chemicals Limited' },
  { name: 'Veeha Engineering', location: 'Vadodara' },
  { name: 'GSFC', location: 'Vadodara' },
  { name: 'Gulbrandsen Pvt. Ltd.' },
  { name: 'RHR Pharma', location: 'Savli' },
]

export type GalleryImage = {
  src: string
  category: string
  caption: string
}

export const galleryCategories = [
  'All',
  'Pipework',
  'Equipment & Vessels',
  'Ducting',
  'Cold Insulation',
] as const

export const galleryImages: GalleryImage[] = [
  { src: '/images/proj_x157_1.jpg', category: 'Pipework', caption: 'Stainless-clad insulated pipe manifold' },
  { src: '/images/proj_x162_1.jpg', category: 'Equipment & Vessels', caption: 'Insulated dished vessel head' },
  { src: '/images/proj_x164_2.jpg', category: 'Cold Insulation', caption: 'Fiberglass-wrapped cold process lines' },
  { src: '/images/proj_x159_1.jpg', category: 'Pipework', caption: 'Hot insulation with stainless cladding & valves' },
  { src: '/images/proj_x157_2.jpg', category: 'Equipment & Vessels', caption: 'Insulated reactor vessels on plant platform' },
  { src: '/images/proj_x162_2.jpg', category: 'Ducting', caption: 'Galvanised insulated duct routing' },
  { src: '/images/proj_x161_1.jpg', category: 'Pipework', caption: 'Insulated process piping & heat exchanger' },
  { src: '/images/proj_x164_1.jpg', category: 'Cold Insulation', caption: 'Cold insulation with protective finish' },
  { src: '/images/proj_x156_1.jpg', category: 'Equipment & Vessels', caption: 'Insulated process vessel & overhead ducting' },
  { src: '/images/proj_x159_2.jpg', category: 'Pipework', caption: 'On-site pipe insulation & valve lagging' },
]

export const heroImage = '/images/hero.jpg'
