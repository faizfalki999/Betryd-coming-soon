export interface CollectionItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  badge?: string;
  bannerImage: string;
}

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'drop-01',
    slug: 'drop-01',
    title: 'DROP 01 // RAW ARCHIVE',
    subtitle: 'Limited Unisex Run',
    description: 'Heavyweight organic fabrics, architectural silhouettes, and brutalist industrial hardware.',
    image: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=800&q=85',
    bannerImage: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=1600&q=85',
    badge: 'NEW DROP'
  },
  {
    id: 'monochrome',
    slug: 'monochrome',
    title: 'MONOCHROME MONOLITH',
    subtitle: 'Capsule Edition',
    description: 'A study in stark contrast. Pure obsidian blacks, raw unbleached bone, and heather grey textures.',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=800&q=85',
    bannerImage: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=1600&q=85',
    badge: 'EXCLUSIVE'
  },
  {
    id: 'acid-wash',
    slug: 'acid-wash',
    title: 'ACID DUSK WASH SERIES',
    subtitle: 'Mineral Treated',
    description: 'Custom sunfaded enzyme washes with individual distressing on 500 GSM dense fleeces.',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=85',
    bannerImage: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=1600&q=85',
    badge: 'ARTISANAL'
  },
  {
    id: 'essentials',
    slug: 'essentials',
    title: 'STUDIO ESSENTIALS',
    subtitle: 'Everyday Streetwear Foundation',
    description: 'Core boxy tees, unstructured trucker caps, and everyday utilitarian accessories.',
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=85',
    bannerImage: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=1600&q=85'
  }
];

export const STORY_TILES = [
  {
    id: 'story-1',
    title: 'DROP 01',
    slug: 'drop-01',
    image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=400&q=80',
    isNew: true
  },
  {
    id: 'story-2',
    title: 'HOODIES',
    slug: 'hoodies',
    image: 'https://images.unsplash.com/photo-1509967419530-da38b4704bc6?auto=format&fit=crop&w=400&q=80',
    isNew: false
  },
  {
    id: 'story-3',
    title: 'BOXY TEES',
    slug: 't-shirts',
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=400&q=80',
    isNew: true
  },
  {
    id: 'story-4',
    title: 'CARGOS',
    slug: 'bottoms',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&w=400&q=80',
    isNew: false
  },
  {
    id: 'story-5',
    title: 'JACKETS',
    slug: 'jackets',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=400&q=80',
    isNew: false
  },
  {
    id: 'story-6',
    title: 'CAPS & BAGS',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?auto=format&fit=crop&w=400&q=80',
    isNew: false
  },
  {
    id: 'story-7',
    title: 'LOOKBOOK',
    slug: 'monochrome',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=400&q=80',
    isNew: false
  }
];
