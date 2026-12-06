import type { CurrencyConfig } from '@/lib/types';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface MegaMenuColumn {
  heading: string;
  headingHref: string;
  links: NavLinkItem[];
}

export interface TopNavItem {
  label: string;
  href?: string;
  type: 'link' | 'megamenu' | 'dropdown';
  columns?: MegaMenuColumn[];
  links?: NavLinkItem[];
}

export const ANNOUNCEMENT_MESSAGES = [
  {
    bold: 'FREE DELIVERY ACROSS PAKISTAN',
    regular: 'On all orders over Rs. 5,000',
  },
  {
    bold: 'CASH ON DELIVERY · JAZZCASH · EASYPAISA · CARDS',
    regular: 'Fast nationwide dispatch in 2–4 business days',
  },
];

export const TOP_NAV_ITEMS: TopNavItem[] = [
  {
    label: 'NEW ARRIVALS',
    href: '/collections/new-in',
    type: 'link',
  },
  {
    label: 'MEN',
    href: '/collections/men',
    type: 'link',
  },
  {
    label: 'WOMEN',
    href: '/collections/women',
    type: 'link',
  },
  {
    label: 'KIDS & YOUTH',
    href: '/collections/kids',
    type: 'link',
  },
  {
    label: 'CLOTHING',
    type: 'megamenu',
    columns: [
      {
        heading: 'FEATURED',
        headingHref: '/collections/bestsellers',
        links: [
          { label: 'ALL CLOTHING', href: '/collections/all' },
          { label: 'NEW IN', href: '/collections/new-in' },
          { label: 'BESTSELLERS', href: '/collections/bestsellers' },
        ],
      },
      {
        heading: 'TOPS & LAYERS',
        headingHref: '/collections/tops',
        links: [
          { label: 'T-SHIRTS', href: '/collections/t-shirts' },
          { label: 'SWEATSHIRTS & HOODIES', href: '/collections/sweatshirts' },
          { label: 'SHIRTS & POLOS', href: '/collections/shirts-polos' },
          { label: 'BLOUSES & DRESSES', href: '/collections/dresses' },
          { label: 'KNITWEAR & SWEATERS', href: '/collections/knitwear' },
        ],
      },
      {
        heading: 'OUTERWEAR',
        headingHref: '/collections/jackets',
        links: [
          { label: 'QUILTED JACKETS', href: '/collections/jackets' },
          { label: 'VESTS', href: '/collections/vests' },
          { label: 'CARDIGANS', href: '/collections/cardigans-sweaters' },
        ],
      },
      {
        heading: 'BOTTOMS',
        headingHref: '/collections/bottoms',
        links: [
          { label: 'JEANS & DENIM', href: '/collections/jeans' },
          { label: 'TROUSERS & PANTS', href: '/collections/pants' },
          { label: 'SWEATPANTS & JOGGERS', href: '/collections/sweatpants' },
        ],
      },
      {
        heading: 'FABRICS',
        headingHref: '/collections/cotton-knit',
        links: [
          { label: 'COTTON JERSEY', href: '/collections/jersey-basics' },
          { label: 'DENIM', href: '/collections/the-denim-collection' },
          { label: 'KNITWEAR', href: '/collections/cotton-knit' },
          { label: 'LIGHT WOVEN', href: '/collections/light-woven' },
        ],
      },
    ],
  },
  {
    label: 'FOOTWEAR',
    href: '/collections/shoes-and-boots',
    type: 'link',
  },
  {
    label: 'SALE',
    href: '/collections/archive',
    type: 'link',
  },
  {
    label: 'TRACK ORDER',
    href: '/track-order',
    type: 'link',
  },
];

export const FOOTER_COLUMNS = {
  information: {
    title: 'SHOP',
    links: [
      { label: 'New Arrivals', href: '/collections/new-in' },
      { label: 'Men', href: '/collections/men' },
      { label: 'Women', href: '/collections/women' },
      { label: 'Kids & Youth', href: '/collections/kids' },
      { label: 'Footwear', href: '/collections/shoes-and-boots' },
      { label: 'Archive Sale', href: '/collections/archive' },
    ],
  },
  aboutUs: {
    title: 'ARG STYLE',
    links: [
      { label: 'About Us', href: '/pages/about-us' },
      { label: 'Our Vision & Craft', href: '/pages/our-vision' },
      { label: 'Become a Retail Partner', href: '/pages/wholesale' },
      { label: 'Privacy Policy', href: '/policies/privacy-policy' },
      { label: 'Terms & Conditions', href: '/pages/term-and-conditions' },
      { label: 'Store Admin', href: '/admin' },
    ],
  },
  customerService: {
    title: 'CUSTOMER CARE',
    links: [
      { label: 'Track Your Order', href: '/track-order' },
      { label: 'Shipping & Delivery (Pakistan)', href: '/pages/shipping-and-delivery' },
      { label: 'Returns & Exchanges', href: '/pages/return-and-exchange' },
      { label: 'Contact Us', href: '/pages/customer-service' },
      { label: 'FAQ', href: '/pages/faq' },
      { label: 'Refund Policy', href: '/policies/refund-policy' },
    ],
  },
};

export const PAKISTAN_CURRENCY: CurrencyConfig = {
  country: 'Pakistan',
  code: 'PKR',
  symbol: 'Rs. ',
  rate: 1,
  flag: '🇵🇰',
  format: 'prefix',
};

export const CURRENCIES: CurrencyConfig[] = [PAKISTAN_CURRENCY];

export const PAKISTAN_CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Quetta',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Bahawalpur',
  'Sargodha',
  'Abbottabad',
  'Gujrat',
  'Sahiwal',
  'Other City (Pakistan)',
] as const;

export const PAKISTAN_PROVINCES = [
  'Punjab',
  'Sindh',
  'Islamabad Capital Territory',
  'Khyber Pakhtunkhwa',
  'Balochistan',
  'Azad Jammu & Kashmir',
  'Gilgit-Baltistan',
] as const;
