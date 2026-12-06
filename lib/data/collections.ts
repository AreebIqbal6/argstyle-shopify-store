import type { CollectionMeta } from '@/lib/types';

export const COLLECTIONS_MAP: Record<string, CollectionMeta> = {
  all: {
    handle: 'all',
    title: 'ALL PRODUCTS',
    description: 'Explore the complete ARG Style Pakistan collection of contemporary clothing and footwear for men, women, and youth.',
  },
  'autumn-winter-26': {
    handle: 'autumn-winter-26',
    title: 'SEASONAL COLLECTION',
    description: 'Signature ARG sweatshirts, flannel sets, quilted jackets, raw denim, and everyday cotton layers delivered across Pakistan.',
  },
  'new-in': {
    handle: 'new-in',
    title: 'NEW ARRIVALS',
    description: 'Fresh drops from ARG Style Pakistan — featuring our signature logo apparel, colorblock fleece, and heritage check sets.',
  },
  men: {
    handle: 'men',
    title: 'MEN',
    description: 'Colorblock sweatshirts, heavyweight cotton tees, indigo denim overshirts, piqué polos, chinos, and Chelsea boots.',
  },
  women: {
    handle: 'women',
    title: 'WOMEN',
    description: 'Quilted vests, transitional jackets, pointelle knitwear, woven dresses, relaxed denim, and everyday essentials.',
  },
  kids: {
    handle: 'kids',
    title: 'KIDS & YOUTH',
    description: 'ARG signature logo t-shirts, heritage flannel overshirt sets, brushed sweats, and comfortable everyday youth styles.',
  },
  bestsellers: {
    handle: 'bestsellers',
    title: 'BESTSELLERS',
    description: 'Our most-loved ARG Style pieces chosen by shoppers across Lahore, Karachi, Islamabad, Faisalabad, and nationwide.',
  },
  archive: {
    handle: 'archive',
    title: 'ARCHIVE SALE',
    description: 'Selected seasonal styles at special promotional prices in PKR while stock lasts.',
    isArchiveSale: true,
  },
  tops: {
    handle: 'tops',
    title: 'TOPS & LAYERS',
    description: 'Signature tees, sweatshirts, flannel shirts, polos, knitwear, and everyday layering pieces.',
  },
  't-shirts': {
    handle: 't-shirts',
    title: 'T-SHIRTS',
    description: 'Breathable combed cotton jersey tees built for everyday comfort and crisp structure.',
  },
  'shirts-polos': {
    handle: 'shirts-polos',
    title: 'SHIRTS & POLOS',
    description: 'Structured denim overshirts, heritage check flannel sets, and combed piqué polos.',
  },
  blouses: {
    handle: 'blouses',
    title: 'BLOUSES',
    description: 'Fine pointelle knits and airy woven cotton blouses.',
  },
  dresses: {
    handle: 'dresses',
    title: 'DRESSES',
    description: 'Soft woven cotton dresses with understated frill and embroidered accents.',
  },
  'cardigans-sweaters': {
    handle: 'cardigans-sweaters',
    title: 'CARDIGANS & SWEATERS',
    description: 'Mid-weight cotton knit sweaters and layering knits for crisp evenings.',
  },
  knitwear: {
    handle: 'knitwear',
    title: 'KNITWEAR',
    description: 'Fine pointelle and combed cotton knits designed for breathable layering.',
  },
  sweatshirts: {
    handle: 'sweatshirts',
    title: 'SWEATSHIRTS & HOODIES',
    description: 'Brushed cotton fleece crewnecks, ARG colorblock sweats, and relaxed hoodies.',
  },
  vests: {
    handle: 'vests',
    title: 'VESTS',
    description: 'Lightly padded quilted vests for effortless seasonal layering.',
  },
  jackets: {
    handle: 'jackets',
    title: 'JACKETS & OUTERWEAR',
    description: 'Quilted jackets and structured outerwear built for Pakistan’s autumn and winter.',
  },
  bottoms: {
    handle: 'bottoms',
    title: 'BOTTOMS',
    description: 'Relaxed balloon denim, raw indigo cargo jeans, stretch chinos, and brushed joggers.',
  },
  pants: {
    handle: 'pants',
    title: 'TROUSERS & CHINOS',
    description: 'Stretch cotton twill chinos and tailored everyday trousers.',
  },
  jeans: {
    handle: 'jeans',
    title: 'JEANS & DENIM',
    description: 'Relaxed balloon denim and raw indigo utility cargo jeans.',
  },
  sweatpants: {
    handle: 'sweatpants',
    title: 'SWEATPANTS & JOGGERS',
    description: 'Brushed cotton fleece joggers designed for comfort and clean drape.',
  },
  'shoes-and-boots': {
    handle: 'shoes-and-boots',
    title: 'FOOTWEAR',
    description: 'Handcrafted suede Chelsea boots and everyday footwear made for lasting comfort.',
  },
  'cotton-knit': {
    handle: 'cotton-knit',
    title: 'COTTON KNIT',
    description: 'Fine combed cotton knits woven for year-round versatility.',
  },
  'jersey-basics': {
    handle: 'jersey-basics',
    title: 'COTTON JERSEY',
    description: 'Everyday heavyweight cotton tees, sweatshirts, and joggers.',
  },
  'the-denim-collection': {
    handle: 'the-denim-collection',
    title: 'THE DENIM COLLECTION',
    description: 'Ring-spun raw indigo and washed cotton denim.',
  },
  'light-woven': {
    handle: 'light-woven',
    title: 'LIGHT WOVEN',
    description: 'Breathable woven cotton shirts, dresses, and quilted outerwear.',
  },
  frontpage: {
    handle: 'frontpage',
    title: 'FEATURED PICKS',
    description: 'Hand-picked favorites from ARG Style Pakistan.',
  },
  'highlighted-main': {
    handle: 'highlighted-main',
    title: 'ARG SIGNATURE ARRIVALS',
    description: 'Our signature ARG branded sweatshirts, t-shirts, flannel sets, and seasonal highlights.',
  },
  'main-page': {
    handle: 'main-page',
    title: 'EVERYDAY ESSENTIALS',
    description: 'Quilted outerwear, denim overshirts, knitwear, and everyday layers.',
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
    description: `Explore our curated ${readable.toLowerCase()} collection at ARG Style Pakistan.`,
  };
}
