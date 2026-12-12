// Fake catalog data for the Lunessa Atelier showcase.
// All names, designers and descriptions are fictional.

export const METALS = {
  gold: { label: '18k Gold Vermeil', short: 'Gold', color: '#C9A45C', shine: '#F1DCA4' },
  rose: { label: 'Rose Gold', short: 'Rose', color: '#C98F78', shine: '#F2C8B6' },
  silver: { label: 'Sterling Silver', short: 'Silver', color: '#AEB4BA', shine: '#EEF1F3' },
  onyx: { label: 'Blackened Brass', short: 'Onyx', color: '#3A3530', shine: '#7A716A' },
}

export const CATEGORIES = [
  { id: 'all', label: 'All Designs' },
  { id: 'ring', label: 'Rings' },
  { id: 'necklace', label: 'Necklaces' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'bracelet', label: 'Bracelets' },
  { id: 'watch', label: 'Watches' },
  { id: 'sunglasses', label: 'Eyewear' },
  { id: 'bag', label: 'Bags' },
  { id: 'brooch', label: 'Brooches' },
]

export const COLLECTIONS = [
  {
    id: 'tidal',
    name: 'Tidal',
    season: 'Spring / Summer 2026',
    blurb: 'Pieces shaped by the pull of the sea — fluid lines, sea-glass tones and pearl-soft finishes.',
    swatch: ['#D8E6E3', '#6F9A98', '#C9A45C'],
  },
  {
    id: 'desert-bloom',
    name: 'Desert Bloom',
    season: 'Spring / Summer 2026',
    blurb: 'Inspired by the Sinai at dawn: sun-warmed sand, terracotta clay and flowers that open after rain.',
    swatch: ['#F1E2CF', '#C2724E', '#C98F78'],
  },
  {
    id: 'nocturne',
    name: 'Nocturne',
    season: 'Autumn / Winter 2026',
    blurb: 'A study of the night sky. Deep inks, blackened metal and a single point of light in every piece.',
    swatch: ['#2A2B3D', '#5B4E8C', '#AEB4BA'],
  },
  {
    id: 'atelier',
    name: 'Atelier Classics',
    season: 'Permanent Collection',
    blurb: 'The forms we keep returning to. Quiet, essential designs made to be worn every day for decades.',
    swatch: ['#EFE8DD', '#1E1B18', '#C9A45C'],
  },
]

export const DESIGNERS = [
  { name: 'Salma Haddad', role: 'Creative Director', city: 'Cairo' },
  { name: 'Ines Marchetti', role: 'Senior Jewelry Designer', city: 'Florence' },
  { name: 'Kenji Arata', role: 'Watch & Eyewear Lead', city: 'Kyoto' },
  { name: 'Noor El-Sayed', role: 'Leather Goods Designer', city: 'Alexandria' },
]

export const products = [
  {
    id: 'LN-101', name: 'Seafoam Solitaire', category: 'ring', collection: 'tidal',
    metal: 'gold', stone: '#8CC7C0', stoneName: 'Aquamarine', bg: '#E4EEEC',
    designer: 'Ines Marchetti', year: 2026, featured: true,
    description: 'A single emerald-cut aquamarine held in a soft four-claw setting, on a band that thins as it rises like a receding wave.',
    details: ['Emerald-cut aquamarine, 1.2 ct', 'Tapered 2.1 mm band', 'Hand-polished claws'],
    tags: ['minimal', 'statement', 'stackable'],
  },
  {
    id: 'LN-102', name: 'Undertow Pendant', category: 'necklace', collection: 'tidal',
    metal: 'silver', stone: '#E9E4DA', stoneName: 'Freshwater Pearl', bg: '#DCE7E8',
    designer: 'Salma Haddad', year: 2026,
    description: 'A baroque freshwater pearl suspended from a fine curb chain, each pearl chosen for its individual, imperfect shape.',
    details: ['Baroque pearl, 11–13 mm', 'Adjustable 40–45 cm chain', 'Lobster clasp'],
    tags: ['pearl', 'everyday', 'layering'],
  },
  {
    id: 'LN-103', name: 'Tide Pool Drops', category: 'earrings', collection: 'tidal',
    metal: 'gold', stone: '#6F9A98', stoneName: 'Sea-Glass Enamel', bg: '#E8F0EE',
    designer: 'Ines Marchetti', year: 2026, featured: true,
    description: 'Teardrop earrings filled with hand-poured enamel in a frosted sea-glass green, framed by a slim vermeil outline.',
    details: ['Hand-poured enamel', 'Drop length 38 mm', 'Hypoallergenic hooks'],
    tags: ['colour', 'lightweight'],
  },
  {
    id: 'LN-104', name: 'Current Cuff', category: 'bracelet', collection: 'tidal',
    metal: 'silver', stone: '#8CC7C0', stoneName: 'Blue Topaz', bg: '#E1EBEA',
    designer: 'Salma Haddad', year: 2026,
    description: 'An open sterling cuff with a hammered surface that catches light like water, finished with a single topaz charm.',
    details: ['Hammered sterling silver', 'Open, adjustable fit', 'Swiss blue topaz charm'],
    tags: ['texture', 'unisex'],
  },
  {
    id: 'LN-105', name: 'Lido Aviators', category: 'sunglasses', collection: 'tidal',
    metal: 'gold', stone: '#5E8F8B', stoneName: 'Teal Gradient Lens', bg: '#E6EFED',
    designer: 'Kenji Arata', year: 2026,
    description: 'A softened aviator with fine titanium temples and teal gradient lenses for long afternoons by the shore.',
    details: ['Titanium frame, 14 g', 'UV400 gradient lenses', 'Adjustable nose pads'],
    tags: ['eyewear', 'summer'],
  },
  {
    id: 'LN-201', name: 'Dune Signet', category: 'ring', collection: 'desert-bloom',
    metal: 'rose', stone: '#C2724E', stoneName: 'Carnelian', bg: '#F3E6D8',
    designer: 'Salma Haddad', year: 2026, featured: true,
    description: 'A modern signet set with a polished carnelian disc, its warmth recalling the colour of the desert just before sunrise.',
    details: ['Carnelian cabochon, 10 mm', 'Solid rose gold vermeil', 'Engravable inner band'],
    tags: ['signet', 'unisex', 'bold'],
  },
  {
    id: 'LN-202', name: 'Oasis Lariat', category: 'necklace', collection: 'desert-bloom',
    metal: 'gold', stone: '#D9A441', stoneName: 'Citrine', bg: '#F5EAD7',
    designer: 'Ines Marchetti', year: 2026,
    description: 'A long Y-shaped lariat ending in a round citrine, designed to sit low on an open neckline.',
    details: ['Round citrine, 8 mm', 'Total length 60 cm', 'Rolo chain'],
    tags: ['layering', 'evening'],
  },
  {
    id: 'LN-203', name: 'Bougainvillea Studs', category: 'brooch', collection: 'desert-bloom',
    metal: 'rose', stone: '#C9577A', stoneName: 'Pink Tourmaline', bg: '#F6E4E2',
    designer: 'Ines Marchetti', year: 2026,
    description: 'A five-petal brooch in rose vermeil with a pink tourmaline centre — a flower that blooms on a lapel.',
    details: ['Pink tourmaline, 0.6 ct', 'Hinged pin with safety catch', 'Diameter 32 mm'],
    tags: ['floral', 'gift'],
  },
  {
    id: 'LN-204', name: 'Siwa Tote', category: 'bag', collection: 'desert-bloom',
    metal: 'gold', stone: '#B8754F', stoneName: 'Tan Vegetable-Tanned Leather', bg: '#F2E4D3',
    designer: 'Noor El-Sayed', year: 2026, featured: true,
    description: 'A structured tote in vegetable-tanned leather that darkens beautifully with age, closed with a brass crescent clasp.',
    details: ['Vegetable-tanned calf leather', '38 × 30 × 12 cm', 'Unlined, raw-edge finish'],
    tags: ['leather', 'everyday'],
  },
  {
    id: 'LN-205', name: 'Mirage Hoops', category: 'earrings', collection: 'desert-bloom',
    metal: 'gold', stone: '#C2724E', stoneName: 'Terracotta Enamel', bg: '#F4E7DA',
    designer: 'Salma Haddad', year: 2026,
    description: 'Slim teardrops dipped in terracotta enamel, light enough to wear from morning until long after dark.',
    details: ['Terracotta enamel', 'Drop length 34 mm', '4 g per pair'],
    tags: ['colour', 'lightweight'],
  },
  {
    id: 'LN-301', name: 'Eclipse Band', category: 'ring', collection: 'nocturne',
    metal: 'onyx', stone: '#EDEBF5', stoneName: 'White Sapphire', bg: '#2E2D3F',
    designer: 'Ines Marchetti', year: 2026,
    description: 'A blackened band with a single white sapphire set flush in its surface — one star in an empty sky.',
    details: ['White sapphire, 0.15 ct', 'Blackened brass, 3 mm', 'Flush gypsy setting'],
    tags: ['minimal', 'unisex', 'dark'],
  },
  {
    id: 'LN-302', name: 'Orion Chain', category: 'necklace', collection: 'nocturne',
    metal: 'silver', stone: '#5B4E8C', stoneName: 'Iolite', bg: '#2A2B3D',
    designer: 'Salma Haddad', year: 2026, featured: true,
    description: 'A sterling chain carrying a deep violet iolite, its colour shifting from blue to purple as you move.',
    details: ['Iolite cabochon, 9 mm', '45 cm box chain', 'Oxidised accents'],
    tags: ['evening', 'colour'],
  },
  {
    id: 'LN-303', name: 'Midnight Chronograph', category: 'watch', collection: 'nocturne',
    metal: 'onyx', stone: '#1C1D2B', stoneName: 'Black Sunray Dial', bg: '#33344A',
    designer: 'Kenji Arata', year: 2026, featured: true,
    description: 'A 38 mm automatic with a black sunray dial and silver hands, worn on a midnight suede strap.',
    details: ['Automatic movement, 42 h reserve', '38 mm case, 10 mm thick', 'Sapphire crystal'],
    tags: ['watch', 'unisex', 'heritage'],
  },
  {
    id: 'LN-304', name: 'Night Owl Frames', category: 'sunglasses', collection: 'nocturne',
    metal: 'onyx', stone: '#2B2A36', stoneName: 'Smoke Lens', bg: '#3A3A50',
    designer: 'Kenji Arata', year: 2026,
    description: 'Round acetate frames with smoke lenses and blackened hinges — a quiet, scholarly silhouette.',
    details: ['Italian acetate', 'Polarised smoke lenses', 'Five-barrel hinges'],
    tags: ['eyewear', 'classic'],
  },
  {
    id: 'LN-305', name: 'Velvet Hour Clutch', category: 'bag', collection: 'nocturne',
    metal: 'silver', stone: '#4A3F6B', stoneName: 'Aubergine Velvet', bg: '#2C2B3E',
    designer: 'Noor El-Sayed', year: 2026,
    description: 'An evening clutch in aubergine velvet with a polished silver crescent clasp and detachable chain.',
    details: ['Cotton velvet, satin lining', '24 × 15 × 6 cm', 'Detachable 110 cm chain'],
    tags: ['evening', 'gift'],
  },
  {
    id: 'LN-401', name: 'Heirloom Link', category: 'bracelet', collection: 'atelier',
    metal: 'gold', stone: '#C9A45C', stoneName: 'No Stone', bg: '#EFE8DD',
    designer: 'Salma Haddad', year: 2024, featured: true,
    description: 'Our signature oval link bracelet, unchanged since the first Lunessa collection. Made to be passed down.',
    details: ['Solid oval links', '18.5 cm with extender', 'Toggle clasp'],
    tags: ['signature', 'everyday', 'gift'],
  },
  {
    id: 'LN-402', name: 'Atelier Dress Watch', category: 'watch', collection: 'atelier',
    metal: 'gold', stone: '#F5EFE4', stoneName: 'Ivory Enamel Dial', bg: '#EAE1D2',
    designer: 'Kenji Arata', year: 2025,
    description: 'A slim, quiet dress watch with an ivory enamel dial, gold leaf hands and an espresso leather strap.',
    details: ['Quartz movement', '34 mm case, 7 mm thick', 'Italian leather strap'],
    tags: ['watch', 'classic', 'gift'],
  },
  {
    id: 'LN-403', name: 'Crescent Brooch', category: 'brooch', collection: 'atelier',
    metal: 'silver', stone: '#E9E4DA', stoneName: 'Mother of Pearl', bg: '#ECE6DC',
    designer: 'Ines Marchetti', year: 2025,
    description: 'A petal brooch inlaid with mother of pearl — the moon motif that gave Lunessa its name.',
    details: ['Mother-of-pearl inlay', 'Diameter 28 mm', 'Sterling silver pin'],
    tags: ['signature', 'pearl'],
  },
]

export const getCollection = (id) => COLLECTIONS.find((c) => c.id === id)
