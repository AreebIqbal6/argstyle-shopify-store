import type { BlogArticle } from '@/lib/types';

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'melissa-bech-motherhood-and-social-life',
    author: 'Melissa Bech',
    category: 'Motherhood & Social Life',
    title: 'The Art of Balancing Motherhood and an Active Social Life',
    excerpt:
      'Melissa Bech shares her calm approach to balancing life as a mother to a 2-year-old with her creative leadership career and a warm circle of friends.',
    date: 'November 18, 2026',
    readTime: '5 min read',
    image: '/catalog/hero-1.jpg',
    galleryImages: ['/catalog/hero-1.jpg', '/catalog/hero-2.jpg'],
    intro:
      'Welcome to our Life with Kids journal. In this conversation, Melissa invites us into her bright home to talk about routines, joyful wardrobes, and creating space for both family life and friendship.',
    sections: [
      {
        question: 'How do you find rhythm between creative work and mornings with a toddler?',
        answer:
          'Simplicity is everything. We lay out soft, breathable organic layers the night before so mornings feel calm rather than rushed. When clothes feel gentle and easy to move in, getting dressed turns into a happy ritual.',
      },
      {
        question: 'What do you look for when choosing everyday children’s clothing?',
        answer:
          'Natural fabrics that can survive endless playground hours and still look heirloom-ready for family dinners. We love mixing dusty blues, soft oatmeals, and quilted textures that can easily be handed down.',
      },
      {
        question: 'What is your favorite family tradition on weekends?',
        answer:
          'Long bakery walks on Saturday mornings followed by open-table lunches with friends. Kids play freely on a quilted playmat in the living room while adults linger over warm coffee.',
      },
    ],
    featuredHandles: [
      'quilted-vest-w-moon-star-embroidery-endless-blue',
      'knitted-collar-blouse-w-pointelle-pattern-beige-comb',
      'dress-w-frill-star-embroidery-endless-blue',
    ],
  },
  {
    slug: 'julie-blichfeld-colorful-style-for-little-personalities',
    author: 'Julie Blichfeld',
    category: "Boys' Fashion & Inspiration",
    title: 'Colorful Style for Little Personalities',
    excerpt:
      'Living with her husband and two energetic boys aged five and eight, Julie talks about why expressive colors and durable organic denim define their daily wardrobe.',
    date: 'November 04, 2026',
    readTime: '4 min read',
    image: '/catalog/hero-2.jpg',
    galleryImages: ['/catalog/hero-2.jpg', '/catalog/hero-1.jpg'],
    intro:
      'Inside Julie’s sunlit apartment, every corner celebrates color, warmth, and practical playfulness. Here she shares how she builds capsule wardrobes for two boys who never sit still.',
    sections: [
      {
        question: 'Why do color and texture matter so much in kids’ everyday wear?',
        answer:
          'Children naturally gravitate toward joyful colors and playful motifs. Pairing a sharp blue organic sweatshirt or rocket knit sweater with raw denim cargo pants gives them character without sacrificing comfort.',
      },
      {
        question: 'Which pieces earn the most wear during autumn and winter?',
        answer:
          'Our 360-degree stretchy casual trousers, oversized fleece hoodies, and warm-lined suede Chelsea boots. They handle crisp scooter rides to school and wash cleanly week after week.',
      },
    ],
    featuredHandles: [
      'sweater-w-icon-navy-rocket-comb',
      'organic-denim-cargo-pants-raw-denim',
      'classic-sweatshirt-w-logo-emb-sharp-blue',
    ],
  },
  {
    slug: 'karoline-dall-the-power-of-color',
    author: 'Karoline Dall',
    category: 'The Power of Color',
    title: 'Designing a Joyful Wardrobe Around Timeless Natural Yarns',
    excerpt:
      'Stylist and mother Karoline Dall opens up about thoughtful Scandinavian palettes, mixing heirloom knits, and choosing GOTS-certified organic essentials.',
    date: 'October 21, 2026',
    readTime: '6 min read',
    image: '/catalog/editorial-1.jpg',
    galleryImages: ['/catalog/editorial-1.jpg', '/catalog/hero-3.jpg'],
    intro:
      'Known for her fearless eye for color and clean Scandinavian styling, Karoline believes children’s rooms and closets should feel inspiring, tactile, and free from harsh synthetics.',
    sections: [
      {
        question: 'How do you combine statement colors with calm everyday neutrals?',
        answer:
          'Start with soft cream, sand, or dusty slate blue as your anchor, then layer in a bold embroidered cardigan or washed indigo denim. Because natural organic dyes age gently, every shade complements the next.',
      },
      {
        question: 'Why is GOTS certification a non-negotiable for your family?',
        answer:
          'Children’s skin is delicate. Knowing that every fiber—from cotton seed to finished seam—is free from toxic chemicals gives total peace of mind.',
      },
    ],
    featuredHandles: [
      'organic-balloon-denim-pants-w-hearts-block-spray',
      'quilted-jacket-w-star-embroidery-endless-blue',
      'organic-regular-denim-shirt-raw-denim',
    ],
  },
  {
    slug: 'mathilde-gislinge-slow-mornings-and-newborn-essentials',
    author: 'Mathilde Gislinge',
    category: 'Newborn & Nursery',
    title: 'Slow Mornings: Preparing a Calm Nest for Your Little One',
    excerpt:
      'Mathilde shares her favorite multifunctional newborn essentials, from organic quilted baby lifts to silky pointelle layers that make early parenthood lighter.',
    date: 'October 09, 2026',
    readTime: '4 min read',
    image: '/catalog/editorial-2.jpg',
    galleryImages: ['/catalog/editorial-2.jpg', '/catalog/editorial-3.jpg'],
    intro:
      'In the tender first months, fewer and better-designed pieces make all the difference. Mathilde walks us through the multi-purpose nursery pieces she reaches for every single day.',
    sections: [
      {
        question: 'What was the single most useful piece of baby equipment you owned?',
        answer:
          'Without hesitation, the multifunctional organic baby lift. Being able to move a sleeping newborn smoothly from pram to sofa—and later unbuckle the sides into a cushioned playmat—meant we used it for over a year.',
      },
      {
        question: 'How do you pack light when traveling with a baby?',
        answer:
          'Stick to breathable organic cotton and modal layers that work for both naps and outings, plus a 2-in-1 pram hood and pillow for familiar comfort anywhere.',
      },
    ],
    featuredHandles: [
      'organic-multifunctional-lift-dark-grey-w-cream-solid-stripe',
      'organic-multifunctional-lift-cream-w-cream-solid-stripe',
      '2-in-1-hood-for-lift-and-pram-pillow-dark-grey-solid-w-cream-stripe',
    ],
  },
];

export function getBlogArticle(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}
