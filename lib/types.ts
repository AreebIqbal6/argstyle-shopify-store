export interface ProductVariant {
  id: string;
  title: string;
  size: string;
  color: string;
  price: number;
  compareAtPrice?: number;
  available: boolean;
  sku: string;
}

export interface ProductColorSwatch {
  name: string;
  hex: string;
  image?: string;
  productHandle?: string;
}

export type SustainabilityBadgeKey =
  | 'non-toxic'
  | 'flexibility'
  | 'pure-organic'
  | 'breathable'
  | 'ecological'
  | 'all-processing'
  | 'third-party';

export interface Product {
  id: string;
  handle: string;
  title: string;
  subtitle?: string;
  colorName: string;
  colorHex: string;
  price: number;
  compareAtPrice?: number;
  pricePrefix?: string;
  productType: string;
  material: string;
  collections: string[];
  tags: string[];
  images: string[];
  sizes: string[];
  outOfStockSizes?: string[];
  variants: ProductVariant[];
  swatches?: ProductColorSwatch[];
  description: string;
  materialsDetail: string;
  cleaningInstructions: string;
  sizeGuideNote: string;
  certification: string;
  countryOfOrigin: string;
  sustainabilityBadges: SustainabilityBadgeKey[];
  quickAddMode?: 'sizes' | 'single';
  isShopifyLive?: boolean;
}

export interface CollectionMeta {
  handle: string;
  title: string;
  description: string;
  heroImage?: string;
  matchTags?: string[];
  matchTypes?: string[];
  matchMaterials?: string[];
  isArchiveSale?: boolean;
}

export interface CartItem {
  key: string;
  productId: string;
  variantId: string;
  handle: string;
  title: string;
  size: string;
  color: string;
  price: number;
  image: string;
  quantity: number;
  isShopifyLive?: boolean;
}

export interface CurrencyConfig {
  country: string;
  code: string;
  symbol: string;
  rate: number;
  flag: string;
  format: 'eu' | 'prefix';
}

export interface BlogArticle {
  slug: string;
  author: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  image: string;
  galleryImages: string[];
  intro: string;
  sections: {
    question: string;
    answer: string;
  }[];
  featuredHandles: string[];
}
