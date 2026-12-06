import type { CollectionMeta } from '@/lib/types';

export const COLLECTIONS_MAP: Record<string, CollectionMeta> = {
  all: {
    handle: 'all',
    title: 'ALL PRODUCTS',
    description: 'Explore the complete ARG Style universe of GOTS-certified organic clothing, footwear, and everyday essentials.',
  },
  'autumn-winter-26': {
    handle: 'autumn-winter-26',
    title: "AUTUMN/WINTER '26",
    description: 'Warm quilted outerwear, organic cotton knitwear, raw denim silhouettes, and soft layered essentials crafted for the cooler season.',
  },
  'new-in': {
    handle: 'new-in',
    title: 'NEW IN',
    description: 'The latest arrivals from our seasonal drops — designed for color, comfort, and lasting durability.',
  },
  bestsellers: {
    handle: 'bestsellers',
    title: 'BESTSELLERS',
    description: 'Our most-loved organic styles chosen season after season by families around the world.',
  },
  archive: {
    handle: 'archive',
    title: 'ARCHIVE SALE',
    description: 'Timeless organic pieces from past seasonal capsules at special archive pricing.',
    isArchiveSale: true,
  },
  'baby-and-kids-clothing': {
    handle: 'baby-and-kids-clothing',
    title: 'ALL CLOTHES',
    description: 'Complete collection of breathable, movement-ready organic garments from newborn through 12 years.',
  },
  tops: {
    handle: 'tops',
    title: 'TOPS',
    description: 'Soft organic tops, embroidered blouses, knitwear, and everyday tees crafted for freedom of movement.',
  },
  't-shirts': {
    handle: 't-shirts',
    title: 'T-SHIRTS',
    description: 'Breathable 100% GOTS organic cotton jersey t-shirts with playful artwork and calm Nordic hues.',
  },
  'shirts-polos': {
    handle: 'shirts-polos',
    title: 'SHIRTS & POLOS',
    description: 'Structured organic denim shirts, embroidered piqué polos, and soft woven button-downs.',
  },
  blouses: {
    handle: 'blouses',
    title: 'BLOUSES',
    description: 'Delicate pointelle knits, frill collars, and airy organic cotton blouses.',
  },
  dresses: {
    handle: 'dresses',
    title: 'DRESSES',
    description: 'Celebration smock dresses, star-embroidered frill silhouettes, and soft everyday organic dresses.',
  },
  'cardigans-sweaters': {
    handle: 'cardigans-sweaters',
    title: 'CARDIGANS & SWEATERS',
    description: 'Chunky organic cotton knits, embroidered icon sweaters, and heirloom layering cardigans.',
  },
  knitwear: {
    handle: 'knitwear',
    title: 'KNITWEAR',
    description: 'Fine pointelle, ribbed merino, and breathable 100% organic cotton knits.',
  },
  sweatshirts: {
    handle: 'sweatshirts',
    title: 'SWEATSHIRTS',
    description: 'Brushed organic fleece hoodies and classic crewnecks engineered for active everyday play.',
  },
  bodystockings: {
    handle: 'bodystockings',
    title: 'BODYSTOCKINGS',
    description: 'Ultra-soft crossover organic cotton and pointelle bodystockings gentle on sensitive skin.',
  },
  'onesies-rompers': {
    handle: 'onesies-rompers',
    title: 'ONESIES & ROMPERS',
    description: 'All-in-one organic modal and cotton rompers with easy snap closures.',
  },
  vests: {
    handle: 'vests',
    title: 'VESTS',
    description: 'Lightly padded quilted vests and knitted waistcoats for transitional layering.',
  },
  overalls: {
    handle: 'overalls',
    title: 'OVERALLS',
    description: 'Yarn-dyed organic twill and raw denim overalls built to be passed down.',
  },
  jackets: {
    handle: 'jackets',
    title: 'JACKETS & OUTERWEAR',
    description: 'Quilted embroidered jackets, organic cotton coats, and weather-ready layering pieces.',
  },
  bottoms: {
    handle: 'bottoms',
    title: 'BOTTOMS',
    description: 'Super-stretchy trousers, raw denim cargo pants, organic sweatpants, and soft leggings.',
  },
  pants: {
    handle: 'pants',
    title: 'PANTS',
    description: '360-degree stretchy casual trousers and tailored organic cotton pants.',
  },
  skirts: {
    handle: 'skirts',
    title: 'SKIRTS',
    description: 'Twirl-ready organic cotton and corduroy skirts in calm seasonal shades.',
  },
  jeans: {
    handle: 'jeans',
    title: 'JEANS',
    description: 'Relaxed balloon denim and raw organic indigo cargo jeans with adjustable waistbands.',
  },
  'shorts-bloomers': {
    handle: 'shorts-bloomers',
    title: 'SHORTS & BLOOMERS',
    description: 'Airy seersucker bloomers and soft organic jersey shorts.',
  },
  sweatpants: {
    handle: 'sweatpants',
    title: 'SWEATPANTS',
    description: 'Soft brushed organic fleece joggers in signature ARG Style tones.',
  },
  leggings: {
    handle: 'leggings',
    title: 'LEGGINGS',
    description: 'Ribbed modal, merino, and organic cotton leggings with gentle elastic waists.',
  },
  underwear: {
    handle: 'underwear',
    title: 'UNDERWEAR',
    description: 'Chemical-free, breathable organic cotton essentials designed for all-day comfort.',
  },
  panties: {
    handle: 'panties',
    title: 'BRIEFS',
    description: 'Soft organic cotton briefs in gentle pastel and neutral multipacks.',
  },
  'boxer-shorts': {
    handle: 'boxer-shorts',
    title: 'BOXERS',
    description: 'Flexible organic cotton jersey boxers with soft encased waistbands.',
  },
  'underwear-sets': {
    handle: 'underwear-sets',
    title: 'UNDERWEAR SETS & SINGLETS',
    description: 'Coordinated GOTS-certified organic tank tops and brief sets.',
  },
  accessories: {
    handle: 'accessories',
    title: 'ACCESSORIES',
    description: 'Organic knit beanies, balaclavas, soft scarves, and mittens.',
  },
  balaclavas: {
    handle: 'balaclavas',
    title: 'BALACLAVAS',
    description: 'Warm organic merino and cotton knit balaclavas for crisp mornings.',
  },
  'hats-beanies': {
    handle: 'hats-beanies',
    title: 'HATS, BEANIES & SCARFS',
    description: 'Soft ribbed organic beanies and cozy knit neck warmers.',
  },
  'mittens-gloves': {
    handle: 'mittens-gloves',
    title: 'MITTENS & GLOVES',
    description: 'Snug organic wool and fleece mittens for outdoor adventures.',
  },
  'shoes-and-boots': {
    handle: 'shoes-and-boots',
    title: 'SHOES & BOOTS',
    description: 'Warm-lined suede Chelsea boots and flexible ergonomic footwear crafted for growing feet.',
  },
  equipment: {
    handle: 'equipment',
    title: 'EQUIPMENT & BABYLIFT ACCESSORIES',
    description: 'Multifunctional organic baby lifts, convertible playmats, and 2-in-1 pram pillows.',
  },
  'babynest-lifts': {
    handle: 'babynest-lifts',
    title: 'BABYNEST & LIFTS',
    description: 'Safety-tested multifunctional organic cotton baby lifts that effortlessly unfold into soft playmats.',
  },
  'organic-cotton': {
    handle: 'organic-cotton',
    title: 'ORGANIC COTTON',
    description: '100% GOTS-certified organic cotton cultivated without toxic pesticides.',
  },
  modal: {
    handle: 'modal',
    title: 'MODAL',
    description: 'Silky-soft botanical modal blends offering breathable stretch and drape.',
  },
  'light-woven': {
    handle: 'light-woven',
    title: 'LIGHT WOVEN',
    description: 'Crisp organic muslin, poplin, and airy woven cotton silhouettes.',
  },
  'cotton-knit': {
    handle: 'cotton-knit',
    title: 'COTTON KNIT',
    description: 'Fine pointelle and mid-weight organic cotton knits made for year-round layering.',
  },
  'jersey-basics': {
    handle: 'jersey-basics',
    title: 'JERSEY BASICS',
    description: 'Everyday organic jersey tees, sweats, and leggings built to hold their shape wash after wash.',
  },
  'the-denim-collection': {
    handle: 'the-denim-collection',
    title: 'THE DENIM COLLECTION',
    description: 'Responsible organic raw indigo and soft-washed denim with zero harsh chemical finishes.',
  },
  corduroy: {
    handle: 'corduroy',
    title: 'CORDUROY',
    description: 'Velvety organic cotton wide-wale corduroy trousers, jackets, and overalls.',
  },
  'exclusive-limited-cashmere-collection': {
    handle: 'exclusive-limited-cashmere-collection',
    title: 'CASHMERE COLLECTION',
    description: 'Limited-edition traceable cashmere heirlooms crafted with extraordinary softness.',
  },
  merino: {
    handle: 'merino',
    title: 'MERINO WOOL',
    description: 'Naturally temperature-regulating, mulesing-free extra-fine merino wool layers.',
  },
  lambswool: {
    handle: 'lambswool',
    title: 'LAMBSWOOL',
    description: 'Cozy brushed organic lambswool knits for frosty autumn and winter days.',
  },
  frontpage: {
    handle: 'frontpage',
    title: 'FEATURED PICKS',
    description: 'Hand-picked favorites from our seasonal collection.',
  },
  'highlighted-main': {
    handle: 'highlighted-main',
    title: 'HIGHLIGHTED COLLECTION',
    description: 'Signature embroidered outerwear, organic denim, and knitwear highlights.',
  },
  'main-page': {
    handle: 'main-page',
    title: 'EVERYDAY ESSENTIALS',
    description: 'Super-stretchy trousers, oversized sweats, and organic tees designed for daily wear.',
  },
};

export function getCollectionMeta(handle: string): CollectionMeta {
  if (COLLECTIONS_MAP[handle]) {
    return COLLECTIONS_MAP[handle];
  }
  const readable = handle
    .split('-')
    .map((w) => w.toUpperCase())
    .join(' ');
  return {
    handle,
    title: readable,
    description: `Explore our curated ${readable.toLowerCase()} pieces crafted from GOTS-certified organic materials.`,
  };
}
