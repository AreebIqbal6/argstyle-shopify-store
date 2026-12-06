import type { BlogArticle } from '@/lib/types';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'everyday-pakistani-wardrobe-essentials',
    author: 'ARG Style Studio',
    category: 'Style Guide',
    title: 'Building a Year-Round Everyday Wardrobe in Pakistan',
    excerpt:
      'From crisp breathable cotton tees for warm afternoons to heavyweight fleece sweatshirts for winter evenings, discover the core pieces designed for daily life.',
    date: 'November 18, 2026',
    readTime: '4 min read',
    image: '/catalog/arg-men-sweatshirt.jpg',
    galleryImages: ['/catalog/arg-men-sweatshirt.jpg', '/catalog/arg-youth-tee-white.jpg'],
    intro:
      'Good everyday clothing should work effortlessly across cities and seasons—from morning errands in Lahore to cool evenings in Islamabad or sea breezes in Karachi.',
    sections: [
      {
        question: 'Which fabrics perform best in Pakistan’s shifting weather?',
        answer:
          'Combed cotton jersey keeps you comfortable during warm afternoons, while brushed 320 GSM cotton-fleece sweatshirts and flannel overshirts layer cleanly without feeling bulky.',
      },
      {
        question: 'How do you pair colorblock sweatshirts and graphic tees cleanly?',
        answer:
          'Anchor bold chest paneling or signature ARG typography with straight-cut denim, charcoal joggers, or espresso corduroy trousers for a clean silhouette.',
      },
    ],
    featuredHandles: [
      'arg-signature-colorblock-sweatshirt-sky-teal',
      'arg-signature-logo-crewneck-tee-white',
      'arg-heritage-check-flannel-overshirt-set-espresso',
    ],
  },
];

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
