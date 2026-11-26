export type FurnitureCategory =
  | 'living-room'
  | 'bedroom'
  | 'dining'
  | 'office'
  | 'decor';

export type IllustrationVariant = 'desk' | 'bookshelf' | 'console' | 'generic';

export interface FurnitureItem {
  id: number;
  name: string;
  category: FurnitureCategory;
  categoryLabel: string;
  price: number;
  description: string;
  dimensions: string;
  material: string;
  image: string | null;
  illustrationVariant: IllustrationVariant;
}

export interface CartItem extends FurnitureItem {
  quantity: number;
}

export const HERO_IMAGE_PATH = '/src/assets/images/hero_showroom_1795733903820.jpg';
export const DELIVERY_FEE = 15000;
export const WHATSAPP_DISPLAY = '08067711844';
export const WHATSAPP_E164 = '2348067711844';
export const CART_STORAGE_KEY = 'princeGlobeCart';

export const CATEGORIES: { id: 'all' | FurnitureCategory; label: string }[] = [
  { id: 'all', label: 'All Pieces' },
  { id: 'living-room', label: 'Living Room' },
  { id: 'bedroom', label: 'Bedroom' },
  { id: 'dining', label: 'Dining' },
  { id: 'office', label: 'Office' },
  { id: 'decor', label: 'Decor & Accent' },
];

export const FURNITURE_ITEMS: FurnitureItem[] = [
  // LIVING ROOM
  {
    id: 1,
    name: 'Royal Velvet 7-Seater Sofa Set',
    category: 'living-room',
    categoryLabel: 'Living Room',
    price: 650000,
    description:
      'Plush cream and brown velvet upholstery with solid mahogany frame and throw pillows.',
    dimensions: '3-2-1-1 Configuration · 220 cm main sofa',
    material: 'Kiln-dried Nigerian Mahogany & Italian Velvet',
    image: '/src/assets/images/item_1_velvet_sofa_1795733904169.jpg',
    illustrationVariant: 'generic',
  },
  {
    id: 2,
    name: 'Nordic Tufted L-Shape Sectional',
    category: 'living-room',
    categoryLabel: 'Living Room',
    price: 520000,
    description:
      'Spacious modern L-shaped corner sofa designed for ultimate family lounge comfort.',
    dimensions: '285 cm × 175 cm · Deep 90 cm seat',
    material: 'Woven Oat Linen & Tapered Solid Oak',
    image: '/src/assets/images/item_2_nordic_sectional_1795733904622.jpg',
    illustrationVariant: 'generic',
  },
  {
    id: 3,
    name: 'Walnut Marble-Top Center Table',
    category: 'living-room',
    categoryLabel: 'Living Room',
    price: 135000,
    description:
      'Sleek tempered marble surface paired with dark walnut wood and gold-accented legs.',
    dimensions: '130 cm × 70 cm × 42 cm',
    material: 'Veined White Marble, Walnut & Brushed Brass',
    image: '/src/assets/images/item_3_marble_table_1795733904604.jpg',
    illustrationVariant: 'generic',
  },

  // BEDROOM
  {
    id: 4,
    name: 'Imperial King-Size Upholstered Bed',
    category: 'bedroom',
    categoryLabel: 'Bedroom',
    price: 420000,
    description:
      '6x6 king bed frame featuring a tall tufted headboard and reinforced orthopedic slats.',
    dimensions: '183 cm × 198 cm (6×6 King) · 145 cm headboard',
    material: 'Taupe Bouclé Upholstery & Solid Mahogany Plinth',
    image: '/src/assets/images/item_4_king_bed_1795733904996.jpg',
    illustrationVariant: 'generic',
  },
  {
    id: 5,
    name: '4-Door Sliding Wooden Wardrobe',
    category: 'bedroom',
    categoryLabel: 'Bedroom',
    price: 340000,
    description:
      'Spacious dark-oak wardrobe with full-length mirror, drawers, and smooth sliding tracks.',
    dimensions: '240 cm × 62 cm × 215 cm',
    material: 'Dark Smoked Oak Veneer & Tempered Mirror',
    image: '/src/assets/images/item_5_sliding_wardrobe_1795733906351.jpg',
    illustrationVariant: 'generic',
  },
  {
    id: 6,
    name: 'Classic Teak Bedside Drawer Pair',
    category: 'bedroom',
    categoryLabel: 'Bedroom',
    price: 85000,
    description:
      'Set of two minimalist nightstands with soft-close drawers for bedroom essentials.',
    dimensions: '52 cm × 42 cm × 56 cm (each)',
    material: 'Hand-Oiled Solid Teak & Soft-Close Runners',
    image: '/src/assets/images/item_6_teak_nightstand_1795733906316.jpg',
    illustrationVariant: 'generic',
  },

  // DINING SETS
  {
    id: 7,
    name: '6-Seater Mahogany Royal Dining Set',
    category: 'dining',
    categoryLabel: 'Dining',
    price: 480000,
    description:
      'Hand-polished solid mahogany dining table with six cushioned leather-back chairs.',
    dimensions: '190 cm × 100 cm × 76 cm · 6 Chairs',
    material: 'Solid Mahogany & Cognac Full-Grain Leather',
    image: '/src/assets/images/item_7_mahogany_dining_1795733906679.jpg',
    illustrationVariant: 'generic',
  },
  {
    id: 8,
    name: '4-Seater Compact Breakfast Table',
    category: 'dining',
    categoryLabel: 'Dining',
    price: 210000,
    description:
      'Ideal for modern apartments; sturdy oak finish with four ergonomic fabric chairs.',
    dimensions: '115 cm Diameter × 75 cm · 4 Chairs',
    material: 'Natural European Oak & Cream Textured Weave',
    image: '/src/assets/images/item_8_breakfast_table_1795733907257.jpg',
    illustrationVariant: 'generic',
  },
  {
    id: 9,
    name: 'Rustic Wooden Wine & Buffet Sideboard',
    category: 'dining',
    categoryLabel: 'Dining',
    price: 195000,
    description:
      'Elegant dining room storage cabinet with built-in wine rack and tableware shelves.',
    dimensions: '175 cm × 46 cm × 86 cm',
    material: 'Stained Hardwood & Forged Bronze Pulls',
    image: '/src/assets/images/item_9_wine_sideboard_1795733907361.jpg',
    illustrationVariant: 'generic',
  },

  // OFFICE FURNITURE
  {
    id: 10,
    name: 'CEO Executive L-Shape Office Desk',
    category: 'office',
    categoryLabel: 'Office',
    price: 310000,
    description:
      '1.8m executive mahogany desk with side extension, lockable drawers, and cable ports.',
    dimensions: '180 cm × 160 cm × 76 cm',
    material: 'Satin Mahogany & Brushed Aluminum Grommets',
    image: null,
    illustrationVariant: 'desk',
  },
  {
    id: 11,
    name: 'Ergonomic Mesh & Leather Swivel Chair',
    category: 'office',
    categoryLabel: 'Office',
    price: 125000,
    description:
      'High-back orthopedic office chair with lumbar support, tilt lock, and smooth casters.',
    dimensions: '66 cm × 64 cm × 118–128 cm',
    material: 'Breathable Charcoal Mesh, Saddle Leather & Alloy Base',
    image: '/src/assets/images/item_11_ergonomic_chair_1795733907692.jpg',
    illustrationVariant: 'generic',
  },
  {
    id: 12,
    name: '5-Tier Architectural Wooden Bookshelf',
    category: 'office',
    categoryLabel: 'Office',
    price: 110000,
    description:
      'Open-frame display and file organizer crafted from scratch-resistant dark laminate.',
    dimensions: '100 cm × 36 cm × 185 cm',
    material: 'Architectural Walnut Laminate & Matte Steel Frame',
    image: null,
    illustrationVariant: 'bookshelf',
  },

  // DECOR & ACCENT
  {
    id: 13,
    name: 'Burnt Orange Velvet Accent Armchair',
    category: 'decor',
    categoryLabel: 'Decor & Accent',
    price: 145000,
    description:
      'Statement lounge chair that adds warmth and sophistication to any living space.',
    dimensions: '82 cm × 84 cm × 88 cm',
    material: 'Burnt Sienna Velvet & Tapered Walnut Legs',
    image: '/src/assets/images/item_13_orange_armchair_1795733909057.jpg',
    illustrationVariant: 'generic',
  },
  {
    id: 14,
    name: 'Floating TV Console & Media Stand',
    category: 'decor',
    categoryLabel: 'Decor & Accent',
    price: 165000,
    description:
      'Modern 6ft wall-mounted TV unit with hidden compartments for decoders and consoles.',
    dimensions: '183 cm (6 ft) × 38 cm × 34 cm',
    material: 'Fluted Walnut Veneer & Concealed Steel Cleats',
    image: null,
    illustrationVariant: 'console',
  },
  {
    id: 15,
    name: 'Handcrafted Wooden Floor Lamp',
    category: 'decor',
    categoryLabel: 'Decor & Accent',
    price: 55000,
    description:
      'Tripod hardwood floor lamp with warm cream linen shade for cozy ambient lighting.',
    dimensions: '54 cm Diameter × 158 cm Height',
    material: 'Turned Hardwood, Linen Shade & Brass Fitting',
    image: '/src/assets/images/item_15_floor_lamp_1795733909811.jpg',
    illustrationVariant: 'generic',
  },
];

export function formatNaira(amount: number): string {
  return '₦' + amount.toLocaleString('en-NG');
}
