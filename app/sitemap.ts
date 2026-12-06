import type { MetadataRoute } from 'next';
import { COLLECTIONS_MAP } from '@/lib/data/collections';
import { CATALOG_PRODUCTS } from '@/lib/data/products';
import { BLOG_ARTICLES } from '@/lib/data/blog';
import { EDITORIAL_PAGES, POLICY_PAGES } from '@/lib/data/pages';

const BASE_URL = 'https://www.argstyle.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/`, lastModified: now, changeFrequency: 'daily', priority: 1.0 },
    { url: `${BASE_URL}/blogs/life-with-kids`, lastModified: now, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${BASE_URL}/search`, lastModified: now, changeFrequency: 'weekly', priority: 0.5 },
  ];

  const collectionRoutes: MetadataRoute.Sitemap = Object.keys(COLLECTIONS_MAP).map((handle) => ({
    url: `${BASE_URL}/collections/${handle}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: handle === 'autumn-winter-26' || handle === 'new-in' ? 0.9 : 0.8,
  }));

  const productRoutes: MetadataRoute.Sitemap = CATALOG_PRODUCTS.map((p) => ({
    url: `${BASE_URL}/products/${p.handle}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_ARTICLES.map((a) => ({
    url: `${BASE_URL}/blogs/life-with-kids/${a.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.65,
  }));

  const editorialRoutes: MetadataRoute.Sitemap = Object.keys(EDITORIAL_PAGES).map((slug) => ({
    url: `${BASE_URL}/pages/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const policyRoutes: MetadataRoute.Sitemap = Object.keys(POLICY_PAGES).map((slug) => ({
    url: `${BASE_URL}/policies/${slug}`,
    lastModified: now,
    changeFrequency: 'yearly',
    priority: 0.3,
  }));

  return [
    ...staticRoutes,
    ...collectionRoutes,
    ...productRoutes,
    ...blogRoutes,
    ...editorialRoutes,
    ...policyRoutes,
  ];
}
