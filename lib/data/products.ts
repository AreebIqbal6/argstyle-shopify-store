import type { Product, ProductVariant } from '@/lib/types';
import { DEFAULT_SHOPIFY_DESCRIPTION, getShopifyProducts } from '@/lib/shopify';

function makeVariants(
  handle: string,
  color: string,
  sizes: string[],
  price: number,
  outOfStock: string[] = [],
  compareAtPrice?: number
): ProductVariant[] {
  return sizes.map((size, i) => ({
    id: `arg-var-${handle}-${size.replace(/[^a-zA-Z0-9]/g, '')}-${i}`,
    title: `${color} / ${size}`,
    size,
    color,
    price,
    compareAtPrice,
    available: !outOfStock.includes(size),
    sku: `ARG-${handle.slice(0, 6).toUpperCase()}-${size.replace(/[^a-zA-Z0-9]/g, '')}`,
  }));
}

const DEFAULT_CLEANING =
  'Machine wash cold at 30°C • Wash inside out • Do not bleach • Iron on low heat on reverse • Wash with similar colours';

const ADULT_SIZEGUIDE =
  'Standard Pakistani & international relaxed fit. Available in S, M, L, XL, and XXL. For a looser streetwear silhouette, we recommend sizing up.';

const YOUTH_SIZEGUIDE =
  'Select size according to age and height. Designed with comfortable shoulder ease for everyday movement.';

/**
 * Full-wardrobe ARG Style Pakistan catalog — Men, Women, Kids & Youth, Footwear.
 * All prices are native Pakistani Rupees (PKR). Zero certifications or nursery-only clutter.
 */
export const CATALOG_PRODUCTS: Product[] = [
  // ================= ARG STYLE NEW SAMPLE DROP (SIZE M) =================
  {
    id: 'arg-prod-sig-04',
    handle: 'arg-r1-tonal-embroidered-tee-black',
    title: 'ARG R1 Tonal Embroidered Crewneck T-Shirt - Jet Black',
    colorName: 'Jet Black',
    colorHex: '#18181A',
    price: 2250,
    compareAtPrice: 2750,
    productType: 'T-Shirts',
    material: 'Cotton Jersey',
    collections: ['all', 'new-in', 'bestsellers', 'highlighted-main', 'men', 'women', 'tops', 't-shirts', 'jersey-basics', 'autumn-winter-26'],
    tags: ['highlighted-main', 'new-in', 'men', 'women', 'unisex', 't-shirt', 'arg-signature', 'r1'],
    images: ['/catalog/arg-r1-tee-black.jpg'],
    sizes: ['M'],
    outOfStockSizes: [],
    variants: makeVariants('arg-r1-tonal-embroidered-tee-black', 'Jet Black', ['M'], 2250, [], 2750),
    swatches: [
      { name: 'Jet Black', hex: '#18181A', productHandle: 'arg-r1-tonal-embroidered-tee-black' },
      { name: 'Crisp White', hex: '#F7F7F5', productHandle: 'arg-signature-logo-crewneck-tee-white' },
    ],
    description:
      'Essential matte black crewneck t-shirt detailed with subtle tonal black R1 embroidery on the left chest. Cut from heavyweight combed cotton jersey with a ribbed collar that keeps its shape through daily wear.',
    materialsDetail: '100% COMBED RING-SPUN COTTON JERSEY (220 GSM)',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
    shopifyManaged: true,
  },
  {
    id: 'arg-prod-sig-05',
    handle: 'arg-glitch-serpent-graphic-tee-white',
    title: 'ARG Glitch Serpent Graphic T-Shirt - Optic White',
    colorName: 'Optic White',
    colorHex: '#F8F8F7',
    price: 2450,
    compareAtPrice: 2950,
    productType: 'T-Shirts',
    material: 'Cotton Jersey',
    collections: ['all', 'new-in', 'bestsellers', 'highlighted-main', 'men', 'women', 'tops', 't-shirts', 'jersey-basics', 'autumn-winter-26'],
    tags: ['highlighted-main', 'new-in', 'men', 'women', 'unisex', 't-shirt', 'graphic-tee', 'arg-signature'],
    images: ['/catalog/arg-snake-tee-white.jpg'],
    sizes: ['M'],
    outOfStockSizes: [],
    variants: makeVariants('arg-glitch-serpent-graphic-tee-white', 'Optic White', ['M'], 2450, [], 2950),
    swatches: [
      { name: 'Optic White', hex: '#F8F8F7', productHandle: 'arg-glitch-serpent-graphic-tee-white' },
      { name: 'Charcoal Grey', hex: '#6E7073', productHandle: 'arg-glitch-serpent-graphic-tee-charcoal' },
    ],
    description:
      'Statement crewneck tee in optic white featuring a full-front distressed halftone serpent artwork. Tailored in breathable pre-shrunk combed cotton jersey for crisp drape in warm and layered seasons alike.',
    materialsDetail: '100% COMBED COTTON JERSEY (220 GSM) • HIGH-DENSITY SCREEN PRINT',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
    shopifyManaged: true,
  },
  {
    id: 'arg-prod-sig-06',
    handle: 'arg-glitch-serpent-graphic-tee-charcoal',
    title: 'ARG Glitch Serpent Graphic T-Shirt - Charcoal Grey',
    colorName: 'Charcoal Grey',
    colorHex: '#6E7073',
    price: 2450,
    compareAtPrice: 2950,
    productType: 'T-Shirts',
    material: 'Cotton Jersey',
    collections: ['all', 'new-in', 'bestsellers', 'highlighted-main', 'men', 'women', 'tops', 't-shirts', 'jersey-basics', 'autumn-winter-26'],
    tags: ['highlighted-main', 'new-in', 'men', 'women', 'unisex', 't-shirt', 'graphic-tee', 'arg-signature'],
    images: ['/catalog/arg-snake-tee-charcoal.jpg'],
    sizes: ['M'],
    outOfStockSizes: [],
    variants: makeVariants('arg-glitch-serpent-graphic-tee-charcoal', 'Charcoal Grey', ['M'], 2450, [], 2950),
    swatches: [
      { name: 'Charcoal Grey', hex: '#6E7073', productHandle: 'arg-glitch-serpent-graphic-tee-charcoal' },
      { name: 'Optic White', hex: '#F8F8F7', productHandle: 'arg-glitch-serpent-graphic-tee-white' },
    ],
    description:
      'Washed charcoal grey crewneck t-shirt printed with our signature full-front distressed halftone serpent motif in tonal black ink. Crafted in soft-touch 220 GSM combed cotton jersey with structured sleeve proportions.',
    materialsDetail: '100% COMBED COTTON JERSEY (220 GSM) • HIGH-DENSITY SCREEN PRINT',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
    shopifyManaged: true,
  },
  {
    id: 'arg-prod-sig-07',
    handle: 'arg-limited-edition-washed-sweatpants-mauve',
    title: 'ARG Limited Edition Washed Fleece Sweatpants - Dusty Mauve',
    colorName: 'Dusty Mauve',
    colorHex: '#8E7A88',
    price: 3450,
    compareAtPrice: 4100,
    productType: 'Sweatpants',
    material: 'Cotton Fleece',
    collections: ['all', 'new-in', 'bestsellers', 'highlighted-main', 'men', 'women', 'bottoms', 'sweatpants', 'pants', 'jersey-basics', 'autumn-winter-26'],
    tags: ['highlighted-main', 'new-in', 'men', 'women', 'unisex', 'sweatpants', 'limited-edition', 'arg-signature'],
    images: ['/catalog/arg-limited-sweatpants-mauve.jpg'],
    sizes: ['M'],
    outOfStockSizes: [],
    variants: makeVariants('arg-limited-edition-washed-sweatpants-mauve', 'Dusty Mauve', ['M'], 3450, [], 4100),
    swatches: [
      { name: 'Dusty Mauve', hex: '#8E7A88', productHandle: 'arg-limited-edition-washed-sweatpants-mauve' },
      { name: 'Slate Blue', hex: '#6F88A8', productHandle: 'relaxed-fleece-joggers-slate-blue' },
    ],
    description:
      'Relaxed open-hem fleece sweatpants finished in a vintage-washed dusty mauve dye with tonal distressed Limited Edition leg typography and a comfortable elasticated waistband.',
    materialsDetail: '80% COMBED COTTON / 20% BRUSHED FLEECE (320 GSM) • ENZYME WASHED',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
    shopifyManaged: true,
  },

  // ================= ROW 1: ARG SIGNATURE ARRIVALS (INCLUDING ALL 3 UPLOADED ARG PHOTOS) =================
  {
    id: 'arg-prod-sig-01',
    handle: 'arg-signature-colorblock-sweatshirt-sky-teal',
    title: 'ARG Signature Colorblock Sweatshirt - Sky & Teal',
    colorName: 'Sky & Teal',
    colorHex: '#2B7A9E',
    price: 4450,
    compareAtPrice: 5200,
    productType: 'Sweatshirts',
    material: 'Cotton Fleece',
    collections: ['all', 'new-in', 'bestsellers', 'highlighted-main', 'men', 'tops', 'sweatshirts', 'jersey-basics', 'autumn-winter-26'],
    tags: ['highlighted-main', 'new-in', 'men', 'sweatshirt', 'arg-signature', 'bestseller'],
    images: ['/catalog/arg-men-sweatshirt.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    outOfStockSizes: [],
    variants: makeVariants('arg-signature-colorblock-sweatshirt-sky-teal', 'Sky & Teal', ['S', 'M', 'L', 'XL', 'XXL'], 4450, [], 5200),
    swatches: [
      { name: 'Sky & Teal', hex: '#2B7A9E', productHandle: 'arg-signature-colorblock-sweatshirt-sky-teal' },
      { name: 'Grey Melange', hex: '#B4B6B8', productHandle: 'heavyweight-fleece-hoodie-grey-melange' },
    ],
    description:
      'Our flagship men’s tri-tone colorblock crewneck sweatshirt featuring the bold navy ARG chest mark across aqua sky, heather grey, and deep teal brushed cotton fleece. Tailored with ribbed cuffs and hem for crisp structure all season.',
    materialsDetail: '80% COMBED COTTON / 20% BRUSHED FLEECE (320 GSM)',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-sig-02',
    handle: 'arg-signature-logo-crewneck-tee-white',
    title: 'ARG Signature Logo Crewneck T-Shirt - Crisp White',
    colorName: 'Crisp White',
    colorHex: '#F7F7F5',
    price: 2150,
    compareAtPrice: 2600,
    productType: 'T-Shirts',
    material: 'Cotton Jersey',
    collections: ['all', 'new-in', 'bestsellers', 'highlighted-main', 'kids', 'men', 'tops', 't-shirts', 'jersey-basics', 'autumn-winter-26'],
    tags: ['highlighted-main', 'new-in', 'kids', 't-shirt', 'arg-signature', 'bestseller'],
    images: ['/catalog/arg-youth-tee-white.jpg'],
    sizes: ['6-7Y', '8-9Y', '10-11Y', '12-13Y', '14-15Y', 'S', 'M'],
    outOfStockSizes: [],
    variants: makeVariants('arg-signature-logo-crewneck-tee-white', 'Crisp White', ['6-7Y', '8-9Y', '10-11Y', '12-13Y', '14-15Y', 'S', 'M'], 2150, [], 2600),
    swatches: [
      { name: 'Crisp White', hex: '#F7F7F5', productHandle: 'arg-signature-logo-crewneck-tee-white' },
      { name: 'Navy', hex: '#1F2C44', productHandle: 'classic-pique-polo-navy' },
    ],
    description:
      'Everyday heavyweight combed cotton jersey t-shirt finished with the crisp navy ARG signature print across the chest. Breathable, soft-touch fabric built to hold its collar shape wash after wash through Pakistan’s warm summers and layered winters.',
    materialsDetail: '100% COMBED RING-SPUN COTTON JERSEY (210 GSM)',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: YOUTH_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-sig-03',
    handle: 'arg-heritage-check-flannel-overshirt-set-espresso',
    title: 'ARG Heritage Check Flannel Overshirt & Cotton Set - Espresso',
    colorName: 'Espresso Check',
    colorHex: '#4B3629',
    price: 4250,
    compareAtPrice: 4950,
    productType: 'Shirts & Sets',
    material: 'Brushed Flannel',
    collections: ['all', 'new-in', 'bestsellers', 'highlighted-main', 'kids', 'tops', 'shirts-polos', 'bottoms', 'pants', 'light-woven', 'autumn-winter-26'],
    tags: ['highlighted-main', 'new-in', 'kids', 'flannel', 'overshirt', 'arg-signature', 'bestseller'],
    images: ['/catalog/arg-boys-flannel-set.jpg'],
    sizes: ['3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'],
    outOfStockSizes: [],
    variants: makeVariants('arg-heritage-check-flannel-overshirt-set-espresso', 'Espresso Check', ['3-4Y', '5-6Y', '7-8Y', '9-10Y', '11-12Y'], 4250, [], 4950),
    swatches: [
      { name: 'Espresso Check', hex: '#4B3629', productHandle: 'arg-heritage-check-flannel-overshirt-set-espresso' },
      { name: 'Raw Denim', hex: '#28364A', productHandle: 'classic-denim-overshirt-indigo' },
    ],
    description:
      'Coordinated three-piece autumn look featuring a yarn-dyed brushed flannel check overshirt layered over an espresso crewneck tee and relaxed pleated cotton trousers. Effortless polish from casual outings to family gatherings.',
    materialsDetail: '100% BRUSHED YARN-DYED COTTON FLANNEL & COMBED COTTON',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: YOUTH_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-01',
    handle: 'quilted-vest-w-moon-star-embroidery-endless-blue',
    title: 'Quilted Embroidered Layering Vest - Endless Blue',
    colorName: 'Endless Blue',
    colorHex: '#9EB7D9',
    price: 5450,
    productType: 'Vests',
    material: 'Quilted Cotton',
    collections: ['all', 'autumn-winter-26', 'new-in', 'bestsellers', 'highlighted-main', 'women', 'kids', 'tops', 'vests', 'jackets', 'light-woven'],
    tags: ['highlighted-main', 'aw26', 'vest', 'women', 'bestseller'],
    images: ['/catalog/p-vest-1.jpg', '/catalog/p-vest-2.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    outOfStockSizes: [],
    variants: makeVariants('quilted-vest-w-moon-star-embroidery-endless-blue', 'Endless Blue', ['XS', 'S', 'M', 'L', 'XL'], 5450),
    swatches: [
      { name: 'Endless Blue', hex: '#9EB7D9', productHandle: 'quilted-vest-w-moon-star-embroidery-endless-blue' },
      { name: 'Beige', hex: '#E7D4C0', productHandle: 'knitted-collar-blouse-w-pointelle-pattern-beige-comb' },
    ],
    description:
      'Lightly padded quilted vest accented with fine tone-on-tone embroidery and clean edge binding. Designed as an effortless transitional layer over tees, shirts, and knits.',
    materialsDetail: '100% WOVEN COTTON SHELL / SOFT QUILTED LINING',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-02',
    handle: 'organic-balloon-denim-pants-w-hearts-block-spray',
    title: 'Relaxed Balloon Fit Denim Jeans - Block Spray',
    colorName: 'Block Spray',
    colorHex: '#6F86A0',
    price: 4950,
    productType: 'Jeans',
    material: 'Denim',
    collections: ['all', 'autumn-winter-26', 'new-in', 'bestsellers', 'highlighted-main', 'women', 'bottoms', 'pants', 'jeans', 'the-denim-collection'],
    tags: ['highlighted-main', 'aw26', 'denim', 'jeans', 'women'],
    images: ['/catalog/p-balloon-denim-1.jpg', '/catalog/p-balloon-denim-2.jpg'],
    sizes: ['26', '28', '30', '32', '34'],
    outOfStockSizes: [],
    variants: makeVariants('organic-balloon-denim-pants-w-hearts-block-spray', 'Block Spray', ['26', '28', '30', '32', '34'], 4950),
    swatches: [
      { name: 'Block Spray', hex: '#6F86A0', productHandle: 'organic-balloon-denim-pants-w-hearts-block-spray' },
      { name: 'Raw Denim', hex: '#28364A', productHandle: 'organic-denim-cargo-pants-raw-denim' },
    ],
    description:
      'Relaxed balloon-leg cotton denim jeans with subtle contrast stitching and an enzyme-washed broken-in hand feel for all-day comfort.',
    materialsDetail: '100% RING-SPUN COTTON DENIM (11 OZ)',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },

  // ================= ROW 2: MEN'S & UNISEX EVERYDAY WARDROBE (5 ITEMS) =================
  {
    id: 'arg-prod-03',
    handle: 'quilted-jacket-w-star-embroidery-endless-blue',
    title: 'Quilted Transitional Jacket - Endless Blue',
    colorName: 'Endless Blue',
    colorHex: '#8FA8C8',
    price: 6850,
    productType: 'Jackets',
    material: 'Quilted Cotton',
    collections: ['all', 'autumn-winter-26', 'new-in', 'bestsellers', 'main-page', 'women', 'tops', 'jackets', 'light-woven'],
    tags: ['main-page', 'aw26', 'jacket', 'outerwear', 'women'],
    images: ['/catalog/p-jacket-1.jpg', '/catalog/p-jacket-2.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    outOfStockSizes: [],
    variants: makeVariants('quilted-jacket-w-star-embroidery-endless-blue', 'Endless Blue', ['XS', 'S', 'M', 'L', 'XL'], 6850),
    swatches: [
      { name: 'Endless Blue', hex: '#8FA8C8', productHandle: 'quilted-jacket-w-star-embroidery-endless-blue' },
    ],
    description:
      'Diamond-quilted cotton transitional jacket with contrast piping, generous patch pockets, and smooth snap closures built for crisp autumn and winter evenings.',
    materialsDetail: '100% COTTON SHELL & LINING / LIGHT THERMAL FILL',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-04',
    handle: 'knitted-collar-blouse-w-pointelle-pattern-beige-comb',
    title: 'Pointelle Knitted Collar Blouse - Beige Comb.',
    colorName: 'Beige Comb.',
    colorHex: '#E7D4C0',
    price: 4850,
    productType: 'Knitwear',
    material: 'Cotton Knit',
    collections: ['all', 'autumn-winter-26', 'new-in', 'main-page', 'women', 'tops', 'blouses', 'cardigans-sweaters', 'knitwear', 'cotton-knit'],
    tags: ['main-page', 'aw26', 'knitwear', 'women'],
    images: ['/catalog/p-knit-blouse-1.jpg', '/catalog/p-knit-blouse-2.jpg'],
    sizes: ['XS', 'S', 'M', 'L'],
    outOfStockSizes: [],
    variants: makeVariants('knitted-collar-blouse-w-pointelle-pattern-beige-comb', 'Beige Comb.', ['XS', 'S', 'M', 'L'], 4850),
    swatches: [
      { name: 'Beige Comb.', hex: '#E7D4C0', productHandle: 'knitted-collar-blouse-w-pointelle-pattern-beige-comb' },
      { name: 'Navy', hex: '#1F2C44', productHandle: 'sweater-w-icon-navy-rocket-comb' },
    ],
    description:
      'Fine combed cotton knit blouse woven with airy pointelle detailing, subtle tonal stripes, and a scalloped knit collar.',
    materialsDetail: '100% COMBED COTTON KNIT',
    cleaningInstructions: 'Gentle wash at 30°C • Dry flat • Do not tumble dry',
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-05',
    handle: 'dress-w-frill-star-embroidery-endless-blue',
    title: 'Frill Detail Woven Midi Dress - Endless Blue',
    colorName: 'Endless Blue',
    colorHex: '#8EAAD2',
    price: 5650,
    productType: 'Dresses',
    material: 'Light Woven',
    collections: ['all', 'autumn-winter-26', 'new-in', 'bestsellers', 'main-page', 'women', 'tops', 'dresses', 'light-woven'],
    tags: ['main-page', 'aw26', 'dress', 'women'],
    images: ['/catalog/p-dress-1.jpg', '/catalog/p-dress-2.jpg'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    outOfStockSizes: [],
    variants: makeVariants('dress-w-frill-star-embroidery-endless-blue', 'Endless Blue', ['XS', 'S', 'M', 'L', 'XL'], 5650),
    swatches: [
      { name: 'Endless Blue', hex: '#8EAAD2', productHandle: 'dress-w-frill-star-embroidery-endless-blue' },
    ],
    description:
      'Airy woven cotton dress styled with delicate frill trim, gathered cuffs, and understated embroidered accents.',
    materialsDetail: '100% BREATHABLE WOVEN COTTON',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-06',
    handle: 'classic-denim-overshirt-indigo',
    title: 'Classic Structured Denim Overshirt - Indigo',
    colorName: 'Indigo Wash',
    colorHex: '#3A5374',
    price: 4650,
    productType: 'Shirts & Polos',
    material: 'Denim',
    collections: ['all', 'autumn-winter-26', 'main-page', 'men', 'tops', 'shirts-polos', 'the-denim-collection'],
    tags: ['main-page', 'men', 'denim', 'shirt'],
    images: ['/catalog/p-denim-shirt-1.jpg', '/catalog/p-denim-shirt-2.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    outOfStockSizes: [],
    variants: makeVariants('classic-denim-overshirt-indigo', 'Indigo Wash', ['S', 'M', 'L', 'XL', 'XXL'], 4650),
    swatches: [
      { name: 'Indigo Wash', hex: '#3A5374', productHandle: 'classic-denim-overshirt-indigo' },
      { name: 'Espresso Check', hex: '#4B3629', productHandle: 'arg-heritage-check-flannel-overshirt-set-espresso' },
    ],
    description:
      'Structured mid-weight indigo denim button-down overshirt designed for solo wear or open layering over a crisp white tee.',
    materialsDetail: '100% COTTON TWILL DENIM (9 OZ)',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-07',
    handle: 'heavyweight-fleece-hoodie-grey-melange',
    title: 'Heavyweight Relaxed Fleece Hoodie - Grey Melange',
    colorName: 'Grey Melange',
    colorHex: '#B4B6B8',
    price: 4950,
    compareAtPrice: 5800,
    productType: 'Sweatshirts',
    material: 'Cotton Fleece',
    collections: ['all', 'autumn-winter-26', 'main-page', 'men', 'women', 'tops', 'sweatshirts', 'jersey-basics', 'archive'],
    tags: ['main-page', 'men', 'women', 'hoodie', 'archive'],
    images: ['/catalog/p-hoodie-grey-1.jpg', '/catalog/p-hoodie-grey-2.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    outOfStockSizes: [],
    variants: makeVariants('heavyweight-fleece-hoodie-grey-melange', 'Grey Melange', ['S', 'M', 'L', 'XL', 'XXL'], 4950, [], 5800),
    swatches: [
      { name: 'Grey Melange', hex: '#B4B6B8', productHandle: 'heavyweight-fleece-hoodie-grey-melange' },
      { name: 'Sky & Teal', hex: '#2B7A9E', productHandle: 'arg-signature-colorblock-sweatshirt-sky-teal' },
    ],
    description:
      'Relaxed drop-shoulder pullover hoodie crafted from 340 GSM brushed cotton fleece with a double-lined hood and kangaroo pocket.',
    materialsDetail: '85% COMBED COTTON / 15% BRUSHED FLEECE (340 GSM)',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },

  // ================= ROW 3: DENIM, KNITWEAR, TROUSERS & FOOTWEAR (6 ITEMS) =================
  {
    id: 'arg-prod-08',
    handle: 'organic-denim-cargo-pants-raw-denim',
    title: 'Utility Raw Denim Cargo Trousers - Deep Indigo',
    colorName: 'Raw Denim',
    colorHex: '#28364A',
    price: 5450,
    productType: 'Jeans',
    material: 'Denim',
    collections: ['all', 'autumn-winter-26', 'frontpage', 'men', 'bottoms', 'pants', 'jeans', 'the-denim-collection'],
    tags: ['frontpage', 'men', 'cargo', 'denim'],
    images: ['/catalog/p-cargo-denim-1.jpg', '/catalog/p-cargo-denim-2.jpg'],
    sizes: ['30', '32', '34', '36', '38'],
    outOfStockSizes: [],
    variants: makeVariants('organic-denim-cargo-pants-raw-denim', 'Raw Denim', ['30', '32', '34', '36', '38'], 5450),
    swatches: [
      { name: 'Raw Denim', hex: '#28364A', productHandle: 'organic-denim-cargo-pants-raw-denim' },
    ],
    description:
      'Straight-leg utility cargo jeans constructed in raw indigo cotton denim with bellows side pockets and reinforced bar-tack seams.',
    materialsDetail: '100% RAW INDIGO COTTON DENIM (12 OZ)',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-09',
    handle: 'classic-pique-polo-navy',
    title: 'Classic Combed Piqué Polo Shirt - Midnight Navy',
    colorName: 'Midnight Navy',
    colorHex: '#1F2C44',
    price: 3250,
    productType: 'Shirts & Polos',
    material: 'Cotton Piqué',
    collections: ['all', 'frontpage', 'men', 'kids', 'tops', 'shirts-polos', 'jersey-basics', 'bestsellers'],
    tags: ['frontpage', 'men', 'polo'],
    images: ['/catalog/p-polo-navy-1.jpg', '/catalog/p-polo-navy-2.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    outOfStockSizes: [],
    variants: makeVariants('classic-pique-polo-navy', 'Midnight Navy', ['S', 'M', 'L', 'XL', 'XXL'], 3250),
    swatches: [
      { name: 'Midnight Navy', hex: '#1F2C44', productHandle: 'classic-pique-polo-navy' },
      { name: 'Crisp White', hex: '#F7F7F5', productHandle: 'arg-signature-logo-crewneck-tee-white' },
    ],
    description:
      'Breathable cotton piqué polo tailored with a flat-knit structured collar, two-button placket, and clean split-hem finish.',
    materialsDetail: '100% COMBED COTTON PIQUÉ (220 GSM)',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-10',
    handle: 'sweater-w-icon-navy-rocket-comb',
    title: 'Fine Gauge Crewneck Knit Sweater - Midnight Navy',
    colorName: 'Midnight Navy',
    colorHex: '#1F2C44',
    price: 4650,
    compareAtPrice: 5400,
    productType: 'Knitwear',
    material: 'Cotton Knit',
    collections: ['all', 'frontpage', 'men', 'kids', 'tops', 'cardigans-sweaters', 'knitwear', 'cotton-knit', 'archive'],
    tags: ['frontpage', 'knitwear', 'sweater', 'archive'],
    images: ['/catalog/p-sweater-navy-1.jpg', '/catalog/p-sweater-navy-2.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    outOfStockSizes: [],
    variants: makeVariants('sweater-w-icon-navy-rocket-comb', 'Midnight Navy', ['S', 'M', 'L', 'XL'], 4650, [], 5400),
    swatches: [
      { name: 'Midnight Navy', hex: '#1F2C44', productHandle: 'sweater-w-icon-navy-rocket-comb' },
    ],
    description:
      'Soft mid-weight cotton crewneck sweater featuring ribbed neckline, cuffs, and hem for breathable warmth without bulk.',
    materialsDetail: '100% COMBED COTTON KNIT',
    cleaningInstructions: 'Gentle wash at 30°C • Dry flat',
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-11',
    handle: 'everyday-stretch-chino-pants-navy',
    title: 'Everyday Comfort Stretch Chino Trousers - Navy',
    colorName: 'Navy',
    colorHex: '#243148',
    price: 3950,
    productType: 'Pants',
    material: 'Stretch Cotton Twill',
    collections: ['all', 'frontpage', 'men', 'bottoms', 'pants'],
    tags: ['frontpage', 'men', 'chinos', 'pants'],
    images: ['/catalog/p-pants-navy-1.jpg', '/catalog/p-pants-navy-2.jpg'],
    sizes: ['30', '32', '34', '36', '38'],
    outOfStockSizes: [],
    variants: makeVariants('everyday-stretch-chino-pants-navy', 'Navy', ['30', '32', '34', '36', '38'], 3950),
    swatches: [
      { name: 'Navy', hex: '#243148', productHandle: 'everyday-stretch-chino-pants-navy' },
    ],
    description:
      'Tailored tapered-fit cotton twill chinos with 2% elastane stretch for all-day office-to-evening comfort.',
    materialsDetail: '98% COTTON TWILL / 2% ELASTANE',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-12',
    handle: 'suede-chelsea-boots-espresso-brown',
    title: 'Handcrafted Suede Chelsea Boots - Espresso Brown',
    colorName: 'Espresso Brown',
    colorHex: '#6A4B38',
    price: 7950,
    compareAtPrice: 9200,
    productType: 'Footwear',
    material: 'Suede Leather',
    collections: ['all', 'frontpage', 'men', 'women', 'shoes-and-boots', 'bestsellers', 'archive'],
    tags: ['frontpage', 'footwear', 'boots', 'archive'],
    images: ['/catalog/p-boots-brown-1.jpg', '/catalog/p-boots-brown-2.jpg'],
    sizes: ['39', '40', '41', '42', '43', '44'],
    outOfStockSizes: [],
    variants: makeVariants('suede-chelsea-boots-espresso-brown', 'Espresso Brown', ['39', '40', '41', '42', '43', '44'], 7950, [], 9200),
    swatches: [
      { name: 'Espresso Brown', hex: '#6A4B38', productHandle: 'suede-chelsea-boots-espresso-brown' },
    ],
    description:
      'Classic pull-on suede Chelsea boots featuring elastic side gussets, cushioned insole support, and a durable traction outsole.',
    materialsDetail: 'GENUINE SUEDE UPPER / CUSHIONED LEATHER FOOTBED / RUBBER SOLE',
    cleaningInstructions: 'Brush gently with a soft suede brush • Avoid soaking in water',
    sizeGuideNote: 'True to standard EU/PK footwear sizing (39–44).',
    countryOfOrigin: 'Handcrafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-13',
    handle: 'relaxed-fleece-sweatshirt-slate-blue',
    title: 'Relaxed Brushed Crewneck Sweatshirt - Slate Blue',
    colorName: 'Slate Blue',
    colorHex: '#6F88A8',
    price: 3850,
    productType: 'Sweatshirts',
    material: 'Cotton Fleece',
    collections: ['all', 'men', 'women', 'kids', 'tops', 'sweatshirts', 'jersey-basics'],
    tags: ['sweatshirt', 'fleece', 'unisex'],
    images: ['/catalog/p-sweatshirt-blue-1.jpg', '/catalog/p-sweatshirt-blue-2.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    outOfStockSizes: [],
    variants: makeVariants('relaxed-fleece-sweatshirt-slate-blue', 'Slate Blue', ['S', 'M', 'L', 'XL'], 3850),
    swatches: [
      { name: 'Slate Blue', hex: '#6F88A8', productHandle: 'relaxed-fleece-sweatshirt-slate-blue' },
    ],
    description:
      'Soft brushed cotton sweatshirt in ARG Style’s signature slate-blue tone with clean collar ribbing and relaxed shoulders.',
    materialsDetail: '100% BRUSHED COTTON FLEECE',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-14',
    handle: 'relaxed-fleece-joggers-slate-blue',
    title: 'Brushed Cotton Fleece Joggers - Slate Blue',
    colorName: 'Slate Blue',
    colorHex: '#6F88A8',
    price: 3450,
    productType: 'Sweatpants',
    material: 'Cotton Fleece',
    collections: ['all', 'men', 'women', 'kids', 'bottoms', 'sweatpants', 'pants', 'jersey-basics'],
    tags: ['joggers', 'sweatpants', 'unisex'],
    images: ['/catalog/p-sweatpant-blue-1.jpg', '/catalog/p-sweatpant-blue-2.jpg'],
    sizes: ['S', 'M', 'L', 'XL'],
    outOfStockSizes: [],
    variants: makeVariants('relaxed-fleece-joggers-slate-blue', 'Slate Blue', ['S', 'M', 'L', 'XL'], 3450),
    swatches: [
      { name: 'Slate Blue', hex: '#6F88A8', productHandle: 'relaxed-fleece-joggers-slate-blue' },
    ],
    description:
      'Matching brushed cotton fleece sweatpants with an elasticated drawcord waist, deep side pockets, and tapered ankle cuffs.',
    materialsDetail: '100% BRUSHED COTTON FLEECE',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
  {
    id: 'arg-prod-15',
    handle: 'essential-heavy-cotton-tee-white',
    title: 'Essential Heavyweight Cotton T-Shirt - Chalk White',
    colorName: 'Chalk White',
    colorHex: '#F5F4F0',
    price: 1950,
    productType: 'T-Shirts',
    material: 'Cotton Jersey',
    collections: ['all', 'men', 'women', 'tops', 't-shirts', 'jersey-basics', 'bestsellers'],
    tags: ['t-shirt', 'basics', 'men', 'women'],
    images: ['/catalog/p-tee-white-1.jpg', '/catalog/p-tee-white-2.jpg'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    outOfStockSizes: [],
    variants: makeVariants('essential-heavy-cotton-tee-white', 'Chalk White', ['S', 'M', 'L', 'XL', 'XXL'], 1950),
    swatches: [
      { name: 'Chalk White', hex: '#F5F4F0', productHandle: 'essential-heavy-cotton-tee-white' },
    ],
    description:
      'Minimalist 220 GSM combed cotton crewneck tee tailored for everyday wear across Pakistan’s climate — crisp, opaque, and pre-shrunk.',
    materialsDetail: '100% COMBED COTTON JERSEY (220 GSM)',
    cleaningInstructions: DEFAULT_CLEANING,
    sizeGuideNote: ADULT_SIZEGUIDE,
    countryOfOrigin: 'Designed & Crafted in Pakistan',
    quickAddMode: 'sizes',
  },
];

/**
 * Returns the live ARG Style Pakistan catalog synced directly with Shopify Admin:
 * - Any Shopify product priced in realistic PKR (>= 500) overrides title, description,
 *   images, price, compare-at price, sizes, inventory availability, and tags live.
 * - Brand-new active PKR products created in Shopify Admin appear automatically.
 * - `shopifyManaged` items archived/drafted/deleted in Shopify disappear automatically.
 */
export async function getAllCatalogProducts(): Promise<Product[]> {
  const liveProducts = await getShopifyProducts(100);
  if (liveProducts.length === 0) {
    return CATALOG_PRODUCTS;
  }

  const liveByHandle = new Map(liveProducts.map((p) => [p.handle, p]));
  const livePkrProducts = liveProducts.filter((p) => p.price >= 500);
  const curatedHandles = new Set(CATALOG_PRODUCTS.map((p) => p.handle));

  const mergedCurated: Product[] = [];
  for (const curated of CATALOG_PRODUCTS) {
    const live = liveByHandle.get(curated.handle);
    if (!live) {
      if (curated.shopifyManaged && livePkrProducts.length > 0) {
        continue;
      }
      mergedCurated.push(curated);
      continue;
    }

    const liveHasPkr = live.price >= 500;
    const syncedPrice = liveHasPkr ? Math.round(live.price) : curated.price;
    const syncedCompareAt = liveHasPkr
      ? live.compareAtPrice && live.compareAtPrice > syncedPrice
        ? Math.round(live.compareAtPrice)
        : undefined
      : curated.compareAtPrice;

    const hasExplicitSizes = live.sizes.length > 0 && live.sizes[0] !== 'Standard';
    const syncedSizes = hasExplicitSizes ? live.sizes : curated.sizes;
    const syncedVariants =
      live.variants.length > 0
        ? live.variants.map((v, idx) => ({
            id: v.id,
            title:
              v.title && v.title !== 'Default Title'
                ? v.title
                : `${curated.colorName} / ${syncedSizes[idx] || curated.sizes[0] || 'M'}`,
            size: v.size !== 'Standard' ? v.size : syncedSizes[idx] || curated.sizes[0] || 'M',
            color: v.color !== 'Signature' ? v.color : curated.colorName,
            price: liveHasPkr && v.price >= 500 ? Math.round(v.price) : syncedPrice,
            compareAtPrice: liveHasPkr
              ? v.compareAtPrice && v.compareAtPrice > syncedPrice
                ? Math.round(v.compareAtPrice)
                : undefined
              : syncedCompareAt,
            available: v.available,
            sku: v.sku || curated.variants[idx]?.sku || `ARG-${curated.handle.slice(0, 6).toUpperCase()}`,
          }))
        : curated.variants;

    if (!liveHasPkr) {
      mergedCurated.push({
        ...curated,
        variants: syncedVariants,
        isShopifyLive: true,
      });
      continue;
    }

    const hasRealShopifyImages =
      live.images.length > 0 && !live.images[0].startsWith('/catalog/');

    mergedCurated.push({
      ...curated,
      title: live.title || curated.title,
      productType: live.productType || curated.productType,
      description:
        live.description && live.description !== DEFAULT_SHOPIFY_DESCRIPTION
          ? live.description
          : curated.description,
      images: hasRealShopifyImages ? live.images : curated.images,
      tags: live.tags.length > 0 ? live.tags : curated.tags,
      collections: Array.from(new Set([...curated.collections, ...live.collections])),
      price: syncedPrice,
      compareAtPrice: syncedCompareAt,
      sizes: syncedSizes,
      outOfStockSizes: syncedVariants.filter((v) => !v.available).map((v) => v.size),
      variants: syncedVariants,
      quickAddMode: syncedSizes.length >= 1 ? 'sizes' : 'single',
      isShopifyLive: true,
    });
  }

  const brandNewShopifyProducts = livePkrProducts
    .filter((p) => !curatedHandles.has(p.handle))
    .map((p) => ({
      ...p,
      price: Math.round(p.price),
      compareAtPrice:
        p.compareAtPrice && p.compareAtPrice > Math.round(p.price)
          ? Math.round(p.compareAtPrice)
          : undefined,
    }));

  return [...brandNewShopifyProducts, ...mergedCurated];
}

export function getProductsByCollection(products: Product[], handle: string): Product[] {
  if (handle === 'all' || handle === 'autumn-winter-26' || handle === 'baby-and-kids-clothing') {
    return products;
  }
  const direct = products.filter(
    (p) => p.collections.includes(handle) || p.tags.includes(handle)
  );
  if (direct.length > 0) return direct;
  return products.slice(0, 10);
}

export function getProductByHandle(products: Product[], handle: string): Product | undefined {
  return products.find((p) => p.handle === handle);
}
