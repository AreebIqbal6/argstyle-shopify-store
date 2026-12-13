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

export interface Product {
  id: string;
  handle: string;
  title: string;
  subtitle?: string;
  colorName: string;
  colorHex: string;
  /** Price in Pakistani Rupees (PKR) */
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
  countryOfOrigin: string;
  quickAddMode?: 'sizes' | 'single';
  isShopifyLive?: boolean;
  shopifyManaged?: boolean;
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
  /** Unit price in Pakistani Rupees (PKR) */
  price: number;
  image: string;
  quantity: number;
  isShopifyLive?: boolean;
}

export interface CurrencyConfig {
  country: string;
  code: 'PKR';
  symbol: string;
  rate: number;
  flag: string;
  format: 'prefix';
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

export type PakistanPaymentMethod = 'cod' | 'jazzcash' | 'easypaisa' | 'card' | 'bank-transfer';

export type OrderStatus =
  | 'pending'
  | 'confirmed'
  | 'packed'
  | 'dispatched'
  | 'delivered'
  | 'cancelled';

export type PaymentStatus = 'cod-due' | 'pending-verification' | 'paid' | 'failed';

export type CourierPartner = 'TCS' | 'Leopards' | 'PostEx' | 'Trax' | 'Self-Dispatch';

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  updatedAt: string;
  userId?: string | null;
  customer: {
    email: string;
    firstName: string;
    lastName: string;
    phone: string;
    address: string;
    apartment?: string;
    city: string;
    province: string;
    postalCode?: string;
  };
  items: Array<{
    title: string;
    handle?: string;
    size: string;
    quantity: number;
    price: number;
    image?: string;
    variantId: string;
  }>;
  subtotalPkr: number;
  discountPkr: number;
  shippingPkr: number;
  totalPkr: number;
  promoCode?: string | null;
  shippingMethod: 'standard' | 'express';
  paymentMethod: PakistanPaymentMethod;
  paymentStatus: PaymentStatus;
  paymentReference?: string | null;
  orderStatus: OrderStatus;
  courier?: CourierPartner;
  trackingNumber?: string | null;
  orderNote?: string | null;
}

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  city?: string;
  address?: string;
  role: 'customer' | 'admin';
  createdAt: string;
}
