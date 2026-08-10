export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  salePrice?: number;
  currency: 'PKR';
  category: 'hoodies' | 't-shirts' | 'bottoms' | 'jackets' | 'caps' | 'accessories';
  collection: 'drop-01' | 'monochrome' | 'acid-wash' | 'essentials';
  colors: {
    name: string;
    hex: string;
  }[];
  sizes: ('XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL')[];
  outOfStockSizes?: ('XS' | 'S' | 'M' | 'L' | 'XL' | 'XXL')[];
  images: string[];
  inStock: boolean;
  isNewDrop?: boolean;
  isBestSeller?: boolean;
  description: string;
  details: string[];
  fabricGsm: string;
  fit: string;
  modelInfo: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'btr-hd-01',
    slug: 'wildloom-heavyweight-hoodie-black',
    name: 'WILDLOOM HEAVYWEIGHT HOODIE // OBSIDIAN',
    price: 16500,
    salePrice: 13900,
    currency: 'PKR',
    category: 'hoodies',
    collection: 'drop-01',
    colors: [
      { name: 'Obsidian Black', hex: '#0a0a0a' },
      { name: 'Dust Charcoal', hex: '#333333' },
      { name: 'Raw Bone', hex: '#e8e5dc' }
    ],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    outOfStockSizes: ['XXL'],
    images: [
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85'
    ],
    inStock: true,
    isNewDrop: true,
    isBestSeller: true,
    description: 'Constructed from ultra-dense 480 GSM organic French Terry cotton, the Wildloom Hoodie features an exaggerated drop-shoulder cut, double-lined hood with zero drawstrings for a clean architectural silhouette, and tonal micro-puff branding across the back spine.',
    details: [
      '480 GSM 100% Pre-shrunk French Terry Cotton',
      'Double-stitched ribbed hem and cuffs',
      'Seamless kangaroo front pocket with concealed bartacks',
      'Custom garment dye treatment for vintage feel',
      'Handcrafted in Pakistan'
    ],
    fabricGsm: '480 GSM Heavyweight Terry',
    fit: 'Boxy, oversized streetwear cut. Size down for regular fit.',
    modelInfo: 'Model is 6\'1" wearing size L'
  },
  {
    id: 'btr-tee-01',
    slug: 'phantom-acid-wash-boxy-tee',
    name: 'PHANTOM ACID WASH BOXY TEE',
    price: 7500,
    salePrice: 5900,
    currency: 'PKR',
    category: 't-shirts',
    collection: 'acid-wash',
    colors: [
      { name: 'Acid Slate', hex: '#3a3d40' },
      { name: 'Faded Plum', hex: '#483c46' },
      { name: 'Vintage Off-White', hex: '#f0ede6' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    images: [
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1200&q=85'
    ],
    inStock: true,
    isNewDrop: true,
    description: 'A heavyweight 290 GSM combed jersey tee treated with an artisanal mineral wash. Features an elongated rib collar that never sags, dropped shoulders, and a raw distressed hemline with subtle screenprinted graphic artwork.',
    details: [
      '290 GSM 100% Combed Compact Cotton',
      'Heavy 1.25" ribbed crewneck collar',
      'Silicon washed for ultra-soft hand feel',
      'High-density screenprint on chest and back',
      'Each piece has unique acid-wash variations'
    ],
    fabricGsm: '290 GSM Heavyweight Jersey',
    fit: 'Oversized drop-shoulder silhouette.',
    modelInfo: 'Model is 5\'11" wearing size M'
  },
  {
    id: 'btr-btm-01',
    slug: 'tactical-parachute-cargo-pants-olive',
    name: 'TACTICAL PARACHUTE CARGOS // OLIVE',
    price: 14500,
    currency: 'PKR',
    category: 'bottoms',
    collection: 'drop-01',
    colors: [
      { name: 'Tactical Olive', hex: '#4b5320' },
      { name: 'Midnight Black', hex: '#111111' },
      { name: 'Desert Khaki', hex: '#c3b091' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1517445312882-bc9910d016b7?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1542272604-780c96856592?auto=format&fit=crop&w=1200&q=85'
    ],
    inStock: true,
    isBestSeller: true,
    description: 'Engineered from Japanese structured ripstop nylon-cotton blend. Features 8 utility pockets with matte black industrial YKK hardware, adjustable cinch cords at the ankle cuffs, and articulated knee darting for unrestrained movement.',
    details: [
      '65% Cotton, 35% Ripstop Nylon with water-repellent coating',
      'Adjustable bungee drawcords at hems',
      'Elasticated waistband with metal-tipped drawstrings',
      'Deep dual cargo bellows with snap closures',
      'Reinforced crotch gusset'
    ],
    fabricGsm: '320 GSM Tech Ripstop',
    fit: 'Relaxed wide leg with toggle ankle adjustment.',
    modelInfo: 'Model is 6\'0" wearing size M'
  },
  {
    id: 'btr-jkt-01',
    slug: 'monochrome-artisan-workwear-jacket',
    name: 'MONOCHROME CANVAS WORK JACKET',
    price: 19500,
    salePrice: 16500,
    currency: 'PKR',
    category: 'jackets',
    collection: 'monochrome',
    colors: [
      { name: 'Faded Black', hex: '#1c1c1c' },
      { name: 'Washed Earth', hex: '#5c5147' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    outOfStockSizes: ['S'],
    images: [
      'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1548883354-7622d03aca27?auto=format&fit=crop&w=1200&q=85'
    ],
    inStock: true,
    isNewDrop: true,
    description: 'An elevated take on traditional utilitarian outerwear. Built with 14 oz heavy duck canvas, custom debossed Betryd metal hardware, tonal corduroy collar, and diamond-quilted insulated satin interior lining.',
    details: [
      '14 oz 100% Heavy Duck Canvas',
      '100% Cotton corduroy contrast collar',
      'Diamond quilted thermal lining',
      'Dual-way antique black YKK zipper',
      'Internal zippered chest welt pocket'
    ],
    fabricGsm: '14 oz Duck Canvas',
    fit: 'Boxy streetwear cut, cropped slightly above hips.',
    modelInfo: 'Model is 6\'2" wearing size L'
  },
  {
    id: 'btr-hd-02',
    slug: 'monochrome-minimal-zip-hoodie-grey',
    name: 'ARCHIVE RAW ZIP HOODIE // HEATHER GREY',
    price: 15500,
    currency: 'PKR',
    category: 'hoodies',
    collection: 'monochrome',
    colors: [
      { name: 'Heather Grey', hex: '#9e9e9e' },
      { name: 'Pitch Black', hex: '#000000' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1200&q=85'
    ],
    inStock: true,
    description: 'Heavyweight loopback Terry fleece with a custom two-way metal zipper. Finished with raw edge seams along the raglan shoulders and subtle rubberized logo patch at the left wrist.',
    details: [
      '450 GSM Loopback Cotton Terry',
      'Custom double slider gunmetal zipper',
      'Raglan sleeve construction',
      'Thick ribbing at waist and wrist'
    ],
    fabricGsm: '450 GSM Loopback Terry',
    fit: 'Relaxed boxy fit.',
    modelInfo: 'Model is 5\'10" wearing size M'
  },
  {
    id: 'btr-tee-02',
    slug: 'subversive-typography-oversized-tee-white',
    name: 'SUBVERSIVE TYPOGRAPHY TEE // VINTAGE WHITE',
    price: 6800,
    currency: 'PKR',
    category: 't-shirts',
    collection: 'essentials',
    colors: [
      { name: 'Vintage White', hex: '#faf9f6' },
      { name: 'Washed Black', hex: '#222222' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1527719327859-c6ce80353573?auto=format&fit=crop&w=1200&q=85'
    ],
    inStock: true,
    isBestSeller: true,
    description: 'Clean streetwear essential crafted from breathable 260 GSM organic cotton. Bold high-density typography printed across the shoulder blades with tonal chest logo.',
    details: [
      '260 GSM Heavyweight Organic Cotton',
      'Pre-washed to eliminate shrinkage',
      'Reinforced shoulder-to-shoulder tape',
      'Eco-friendly screen-printed inks'
    ],
    fabricGsm: '260 GSM Organic Cotton',
    fit: 'Relaxed oversized fit.',
    modelInfo: 'Model is 6\'1" wearing size L'
  },
  {
    id: 'btr-cap-01',
    slug: 'vintage-washed-distressed-trucker-cap',
    name: 'VINTAGE WASH DISTRESSED TRUCKER CAP',
    price: 4500,
    currency: 'PKR',
    category: 'caps',
    collection: 'essentials',
    colors: [
      { name: 'Washed Charcoal', hex: '#2e2e2e' },
      { name: 'Moss Green', hex: '#3b4d3c' },
      { name: 'Chocolate Brown', hex: '#4b382a' }
    ],
    sizes: ['M', 'L'],
    images: [
      'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1575428652377-a2d80e2277fc?auto=format&fit=crop&w=1200&q=85'
    ],
    inStock: true,
    isNewDrop: true,
    description: 'Artisanal distressed unstructured 6-panel trucker cap with breathable mesh back and raised 3D embroidery of the iconic handwritten Betryd logo.',
    details: [
      '100% Washed Cotton Twill front + breathable mesh',
      'Antique brass adjustable snapback buckle',
      'Pre-curved brim with subtle distress abrasions',
      'Embroidered ventilation eyelets'
    ],
    fabricGsm: 'Washed Cotton Twill',
    fit: 'One size fits all (adjustable buckle).',
    modelInfo: 'Unisex fit'
  },
  {
    id: 'btr-acc-01',
    slug: 'tactical-crossbody-utility-bag',
    name: 'TACTICAL CROSSBODY UTILITY BAG',
    price: 8500,
    salePrice: 6900,
    currency: 'PKR',
    category: 'accessories',
    collection: 'drop-01',
    colors: [
      { name: 'Matte Black', hex: '#0e0e0e' },
      { name: 'Silver Slate', hex: '#7a8288' }
    ],
    sizes: ['M'],
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=1200&q=85'
    ],
    inStock: true,
    description: 'Compact Cordura nylon sling with magnetic Fidlock buckle, waterproof Aquaguard zippers, and modular molle attachment webbing.',
    details: [
      '500D Cordura Waterproof Nylon',
      'Quick-release magnetic utility buckle',
      'Dual compartment with interior card slots',
      'Adjustable seatbelt webbing strap'
    ],
    fabricGsm: '500D Cordura Nylon',
    fit: 'Adjustable body strap.',
    modelInfo: 'Unisex'
  },
  {
    id: 'btr-btm-02',
    slug: 'heavyweight-flared-sweatpants-bone',
    name: 'HEAVYWEIGHT FLARED SWEATPANTS // BONE',
    price: 12500,
    currency: 'PKR',
    category: 'bottoms',
    collection: 'monochrome',
    colors: [
      { name: 'Raw Bone', hex: '#e5e1d8' },
      { name: 'Obsidian Black', hex: '#111111' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1552902865-b72c031ac5ea?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?auto=format&fit=crop&w=1200&q=85'
    ],
    inStock: true,
    description: '450 GSM ultra-heavy French Terry bottoms with an elongated flared cuff that stacks cleanly over sneakers. Raw seam detailing down the front leg center.',
    details: [
      '450 GSM Organic French Terry',
      'Center front pintuck seam',
      'Heavy duty metal aglet drawstrings',
      'Deep side seam pockets + back patch pocket'
    ],
    fabricGsm: '450 GSM French Terry',
    fit: 'Relaxed fit with flared hem opening.',
    modelInfo: 'Model is 6\'0" wearing size M'
  },
  {
    id: 'btr-hd-03',
    slug: 'acid-dusk-sunfaded-hoodie-plum',
    name: 'ACID DUSK SUNFADED HOODIE // PLUM',
    price: 17500,
    currency: 'PKR',
    category: 'hoodies',
    collection: 'acid-wash',
    colors: [
      { name: 'Faded Plum', hex: '#483c46' },
      { name: 'Rust Mocha', hex: '#543d2b' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    images: [
      'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1200&q=85'
    ],
    inStock: true,
    isNewDrop: true,
    description: 'Sun-faded enzyme treated hoodie with raw distressing along pocket trims and cuffs. Heavy puff-printed graphic artwork on the back depicting brutalist studio architecture.',
    details: [
      '500 GSM Heavyweight Fleeced Cotton',
      'Hand-applied sunfade wash treatment',
      'Brutalism puff print artwork',
      'Double layered oversized hood'
    ],
    fabricGsm: '500 GSM Fleeced Cotton',
    fit: 'Exaggerated boxy streetwear silhouette.',
    modelInfo: 'Model is 6\'1" wearing size L'
  }
];

export const CATEGORIES = [
  {
    id: 'hoodies',
    name: 'Hoodies & Sweats',
    slug: 'hoodies',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=85',
    itemCount: 3
  },
  {
    id: 't-shirts',
    name: 'T-Shirts',
    slug: 't-shirts',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=85',
    itemCount: 2
  },
  {
    id: 'bottoms',
    name: 'Pants & Cargos',
    slug: 'bottoms',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=800&q=85',
    itemCount: 2
  },
  {
    id: 'jackets',
    name: 'Outerwear',
    slug: 'jackets',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=85',
    itemCount: 1
  },
  {
    id: 'caps',
    name: 'Headwear',
    slug: 'caps',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=800&q=85',
    itemCount: 1
  },
  {
    id: 'accessories',
    name: 'Accessories',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=85',
    itemCount: 1
  }
];

export const COLOR_FILTERS = [
  { name: 'Black', hex: '#0a0a0a', value: 'black' },
  { name: 'White', hex: '#fafafa', value: 'white' },
  { name: 'Charcoal', hex: '#333333', value: 'charcoal' },
  { name: 'Bone / Neutral', hex: '#e8e5dc', value: 'bone' },
  { name: 'Olive Green', hex: '#4b5320', value: 'olive' },
  { name: 'Brown / Earth', hex: '#5c5147', value: 'brown' },
  { name: 'Plum / Purple', hex: '#483c46', value: 'plum' },
  { name: 'Heather Grey', hex: '#9e9e9e', value: 'grey' }
];
