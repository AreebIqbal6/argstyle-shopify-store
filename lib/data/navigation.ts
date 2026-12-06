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
    bold: 'FREE SHIPPING WORLDWIDE',
    regular: 'On all orders over €150',
  },
  {
    bold: 'GOTS & OCS CERTIFIED',
    regular: 'a transparent value chain',
  },
];

export const TOP_NAV_ITEMS: TopNavItem[] = [
  {
    label: 'NEW COLLECTION',
    href: '/collections/autumn-winter-26',
    type: 'link',
  },
  {
    label: 'CLOTHING',
    type: 'megamenu',
    columns: [
      {
        heading: 'BESTSELLERS',
        headingHref: '/collections/bestsellers',
        links: [
          { label: 'ALL CLOTHES', href: '/collections/baby-and-kids-clothing' },
          { label: 'NEW IN', href: '/collections/new-in' },
        ],
      },
      {
        heading: 'TOPS',
        headingHref: '/collections/tops',
        links: [
          { label: 'T-SHIRTS', href: '/collections/t-shirts' },
          { label: 'SHIRTS & POLOS', href: '/collections/shirts-polos' },
          { label: 'BLOUSES', href: '/collections/blouses' },
          { label: 'DRESSES', href: '/collections/dresses' },
          { label: 'CARDIGANS & SWEATERS', href: '/collections/cardigans-sweaters' },
          { label: 'KNITWEAR', href: '/collections/knitwear' },
          { label: 'SWEATSHIRTS', href: '/collections/sweatshirts' },
          { label: 'BODYSTOCKINGS', href: '/collections/bodystockings' },
          { label: 'ONESIES & ROMPERS', href: '/collections/onesies-rompers' },
          { label: 'VESTS', href: '/collections/vests' },
          { label: 'OVERALLS', href: '/collections/overalls' },
          { label: 'JACKETS & OUTERWEAR', href: '/collections/jackets' },
        ],
      },
      {
        heading: 'BOTTOMS',
        headingHref: '/collections/bottoms',
        links: [
          { label: 'PANTS', href: '/collections/pants' },
          { label: 'SKIRTS', href: '/collections/skirts' },
          { label: 'JEANS', href: '/collections/jeans' },
          { label: 'SHORTS & BLOOMERS', href: '/collections/shorts-bloomers' },
          { label: 'SWEATPANTS', href: '/collections/sweatpants' },
          { label: 'LEGGINGS', href: '/collections/leggings' },
          { label: 'OVERALLS', href: '/collections/overalls' },
        ],
      },
      {
        heading: 'UNDERWEAR',
        headingHref: '/collections/underwear',
        links: [
          { label: 'BRIEFS', href: '/collections/panties' },
          { label: 'BOXERS', href: '/collections/boxer-shorts' },
          { label: 'SINGLETS & TANKTOPS', href: '/collections/underwear-sets' },
          { label: 'UNDERWEAR SETS', href: '/collections/underwear-sets' },
        ],
      },
      {
        heading: 'ACCESSORIES',
        headingHref: '/collections/accessories',
        links: [
          { label: 'BALACLAVAS', href: '/collections/balaclavas' },
          { label: 'HATS & BEANIES', href: '/collections/hats-beanies' },
          { label: 'SCARFS & TUBES', href: '/collections/hats-beanies' },
          { label: 'MITTENS & GLOVES', href: '/collections/mittens-gloves' },
        ],
      },
    ],
  },
  {
    label: 'SHOES & BOOTS',
    href: '/collections/shoes-and-boots',
    type: 'link',
  },
  {
    label: 'EQUIPMENT',
    type: 'dropdown',
    links: [
      { label: 'BABYNEST & LIFTS', href: '/collections/babynest-lifts' },
      { label: 'BABYLIFT ACCESSORIES', href: '/collections/equipment' },
    ],
  },
  {
    label: 'MATERIALS',
    type: 'dropdown',
    links: [
      { label: 'ORGANIC COTTON', href: '/collections/organic-cotton' },
      { label: 'MODAL', href: '/collections/modal' },
      { label: 'LIGHT WOVEN', href: '/collections/light-woven' },
      { label: 'COTTON KNIT', href: '/collections/cotton-knit' },
      { label: 'JERSEY', href: '/collections/jersey-basics' },
      { label: 'DENIM', href: '/collections/the-denim-collection' },
      { label: 'CORDUROY', href: '/collections/corduroy' },
      { label: 'CASHMERE', href: '/collections/exclusive-limited-cashmere-collection' },
      { label: 'MERINO', href: '/collections/merino' },
      { label: 'LAMBSWOOL', href: '/collections/lambswool' },
      { label: 'OUR COMMITMENT', href: '/pages/our-sustainable-choice' },
    ],
  },
  {
    label: 'ARCHIVE SALE',
    href: '/collections/archive',
    type: 'link',
  },
  {
    label: 'ABOUT US',
    type: 'dropdown',
    links: [
      { label: 'MEET THE BRAND', href: '/pages/about-us' },
      { label: 'OUR VISION & VALUES', href: '/pages/our-vision' },
      { label: 'OUR SUSTAINABLE CHOICE', href: '/pages/our-sustainable-choice' },
      { label: 'TO THE CHILD', href: '/pages/to-the-child' },
    ],
  },
  {
    label: 'LIFE WITH KIDS',
    href: '/blogs/life-with-kids',
    type: 'link',
  },
];

export const FOOTER_COLUMNS = {
  information: {
    title: 'INFORMATION',
    links: [
      { label: 'GOTS Certification', href: '/pages/our-sustainable-choice' },
      { label: 'Quality & Safety Report', href: '/pages/our-sustainable-choice#due-diligence' },
      { label: 'Privacy Policy', href: '/policies/privacy-policy' },
      { label: 'Terms and conditions', href: '/pages/term-and-conditions' },
      { label: 'Terms of Service', href: '/policies/terms-of-service' },
      { label: 'Refund Policy', href: '/policies/refund-policy' },
      { label: 'Become a Retail Partner', href: '/pages/wholesale' },
      { label: 'PRODUCT RECALL - OCT ‘25', href: '/pages/product-recall-oct-25' },
    ],
  },
  aboutUs: {
    title: 'ABOUT US',
    links: [
      { label: 'Meet the Brand', href: '/pages/about-us' },
      { label: 'Our Vision & Values', href: '/pages/our-vision' },
      { label: 'Our Sustainable Choice', href: '/pages/our-sustainable-choice' },
      { label: 'To The Child', href: '/pages/to-the-child' },
    ],
  },
  customerService: {
    title: 'CUSTOMER SERVICE',
    links: [
      { label: 'Shipping and Delivery', href: '/pages/shipping-and-delivery' },
      { label: 'Return and Exchange', href: '/pages/return-and-exchange' },
      { label: 'Contact us', href: '/pages/customer-service' },
      { label: 'FAQ', href: '/pages/faq' },
      { label: 'Submit Withdrawal', href: '/pages/eu-withdrawal-form' },
    ],
  },
};

export const CURRENCIES: CurrencyConfig[] = [
  { country: 'Germany', code: 'EUR', symbol: '€', rate: 1, flag: '🇩🇪', format: 'eu' },
  { country: 'Denmark', code: 'EUR', symbol: '€', rate: 1, flag: '🇩🇰', format: 'eu' },
  { country: 'Pakistan', code: 'PKR', symbol: 'Rs.', rate: 302, flag: '🇵🇰', format: 'prefix' },
  { country: 'United Kingdom', code: 'GBP', symbol: '£', rate: 0.85, flag: '🇬🇧', format: 'prefix' },
  { country: 'United States', code: 'USD', symbol: '$', rate: 1.09, flag: '🇺🇸', format: 'prefix' },
  { country: 'United Arab Emirates', code: 'AED', symbol: 'AED ', rate: 4.0, flag: '🇦🇪', format: 'prefix' },
  { country: 'Sweden', code: 'SEK', symbol: 'kr ', rate: 11.4, flag: '🇸🇪', format: 'prefix' },
  { country: 'Norway', code: 'NOK', symbol: 'kr ', rate: 11.7, flag: '🇳🇴', format: 'prefix' },
  { country: 'France', code: 'EUR', symbol: '€', rate: 1, flag: '🇫🇷', format: 'eu' },
  { country: 'Netherlands', code: 'EUR', symbol: '€', rate: 1, flag: '🇳🇱', format: 'eu' },
  { country: 'Switzerland', code: 'EUR', symbol: '€', rate: 1, flag: '🇨🇭', format: 'eu' },
  { country: 'Canada', code: 'CAD', symbol: 'CA$', rate: 1.5, flag: '🇨🇦', format: 'prefix' },
  { country: 'Australia', code: 'AUD', symbol: 'A$', rate: 1.66, flag: '🇦🇺', format: 'prefix' },
  { country: 'Spain', code: 'EUR', symbol: '€', rate: 1, flag: '🇪🇸', format: 'eu' },
  { country: 'Italy', code: 'EUR', symbol: '€', rate: 1, flag: '🇮🇹', format: 'eu' },
  { country: 'Belgium', code: 'EUR', symbol: '€', rate: 1, flag: '🇧🇪', format: 'eu' },
  { country: 'Austria', code: 'EUR', symbol: '€', rate: 1, flag: '🇦🇹', format: 'eu' },
  { country: 'Qatar', code: 'QAR', symbol: 'QAR ', rate: 3.96, flag: '🇶🇦', format: 'prefix' },
];
