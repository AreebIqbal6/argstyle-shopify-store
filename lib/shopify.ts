import type { Product, ProductVariant } from '@/lib/types';

const domain = process.env.SHOPIFY_STORE_DOMAIN || process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken =
  process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN ||
  process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const apiVersion = '2024-10';

export function isShopifyConfigured(): boolean {
  return Boolean(
    domain &&
      storefrontAccessToken &&
      !domain.includes('your-store-name') &&
      !storefrontAccessToken.includes('your_storefront') &&
      !storefrontAccessToken.startsWith('shpss_')
  );
}

/**
 * Checks whether the connected Shopify store still has its storefront password
 * gate enabled (which causes Shopify to redirect checkout links to /password).
 */
export async function isShopifyPasswordProtected(): Promise<boolean> {
  if (!isShopifyConfigured() || !domain) return true;
  try {
    const res = await fetch(`https://${domain}/`, {
      method: 'HEAD',
      redirect: 'manual',
      cache: 'no-store',
    });
    const location = res.headers.get('location') || '';
    return res.status >= 300 && res.status < 400 && location.includes('/password');
  } catch {
    return false;
  }
}

interface ShopifyGraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

export async function shopifyFetch<T = Record<string, unknown>>({
  query,
  variables = {},
  revalidate = 60,
}: {
  query: string;
  variables?: Record<string, unknown>;
  revalidate?: number;
}): Promise<T> {
  if (!isShopifyConfigured()) {
    throw new Error('Shopify credentials are not configured.');
  }

  const token = storefrontAccessToken!;
  const isAdminToken = token.startsWith('shpat_') || token.startsWith('shpss_');
  const endpoint = isAdminToken
    ? `https://${domain}/admin/api/${apiVersion}/graphql.json`
    : `https://${domain}/api/${apiVersion}/graphql.json`;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (isAdminToken) {
    headers['X-Shopify-Access-Token'] = token;
  } else {
    headers['X-Shopify-Storefront-Access-Token'] = token;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify({ query, variables }),
    next: { revalidate },
  });

  if (!response.ok) {
    throw new Error(`Shopify API HTTP ${response.status}`);
  }

  const body = (await response.json()) as ShopifyGraphQLResponse<T>;
  if (body.errors && body.errors.length > 0) {
    throw new Error(body.errors[0].message);
  }
  if (!body.data) {
    throw new Error('Empty response from Shopify API.');
  }
  return body.data;
}

interface ShopifyProductNode {
  id: string;
  title: string;
  handle: string;
  description: string;
  productType: string;
  tags: string[];
  images: {
    edges: Array<{ node: { url: string; altText?: string | null } }>;
  };
  variants: {
    edges: Array<{
      node: {
        id: string;
        title: string;
        availableForSale?: boolean;
        sku?: string | null;
        price?: { amount: string; currencyCode: string };
        compareAtPrice?: { amount: string; currencyCode: string } | null;
        selectedOptions?: Array<{ name: string; value: string }>;
      };
    }>;
  };
  collections?: {
    edges: Array<{ node: { handle: string } }>;
  };
}

function normalizeShopifyProduct(node: ShopifyProductNode): Product {
  const images = node.images.edges.map((e) => e.node.url).filter(Boolean);
  const variants: ProductVariant[] = node.variants.edges.map(({ node: v }, idx) => {
    const sizeOpt = v.selectedOptions?.find((o) => /size/i.test(o.name))?.value;
    const colorOpt = v.selectedOptions?.find((o) => /colou?r/i.test(o.name))?.value;
    const parsedPrice = parseFloat(v.price?.amount || '0');
    const parsedCompare = v.compareAtPrice?.amount ? parseFloat(v.compareAtPrice.amount) : undefined;
    return {
      id: v.id,
      title: v.title || 'One Size',
      size: sizeOpt || (v.title !== 'Default Title' ? v.title : 'One Size'),
      color: colorOpt || 'Signature',
      price: Number.isFinite(parsedPrice) ? parsedPrice : 0,
      compareAtPrice: parsedCompare && parsedCompare > parsedPrice ? parsedCompare : undefined,
      available: v.availableForSale ?? true,
      sku: v.sku || `ARG-${node.handle.slice(0, 6).toUpperCase()}-${idx + 1}`,
    };
  });

  const basePrice = variants[0]?.price ?? 0;
  const compareAt = variants[0]?.compareAtPrice;
  const sizes = Array.from(new Set(variants.map((v) => v.size)));
  const outOfStockSizes = variants.filter((v) => !v.available).map((v) => v.size);
  const collectionHandles = node.collections?.edges.map((e) => e.node.handle) || ['all', 'autumn-winter-26'];
  const colorFromTitle = node.title.includes(' - ') ? node.title.split(' - ').pop()!.trim() : 'Nordic Tone';

  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    colorName: colorFromTitle,
    colorHex: '#7C94B4',
    price: basePrice,
    compareAtPrice: compareAt,
    productType: node.productType || 'Clothing',
    material: 'Organic Cotton',
    collections: Array.from(new Set(['all', 'autumn-winter-26', ...collectionHandles])),
    tags: node.tags || [],
    images: images.length > 0 ? images : ['/catalog/p-vest-1.jpg'],
    sizes: sizes.length > 0 ? sizes : ['One Size'],
    outOfStockSizes,
    variants,
    description:
      node.description ||
      'Crafted from GOTS-certified organic textiles with soft seams, breathable yarns, and enduring Scandinavian design.',
    materialsDetail: '100% GOTS-Certified Organic Cotton',
    cleaningInstructions:
      'Machine wash at 30°C • Wash inside out • Do not bleach • Iron on low heat on reverse • Wash with similar colours',
    sizeGuideNote:
      'Select size according to height in cm. All measurements follow standard European organic childrenswear sizing.',
    certification: 'GOTS - ORGANIC — Certified Transparent Value Chain',
    countryOfOrigin: 'Responsibly crafted in GOTS-certified partner facilities',
    sustainabilityBadges: ['pure-organic', 'ecological', 'flexibility', 'breathable', 'non-toxic'],
    quickAddMode: sizes.length > 1 ? 'sizes' : 'single',
    isShopifyLive: true,
  };
}

let cachedShopifyProducts: { data: Product[]; fetchedAt: number } | null = null;
const CACHE_TTL_MS = 60_000;

export async function getShopifyProducts(limit = 50): Promise<Product[]> {
  if (!isShopifyConfigured()) return [];
  if (cachedShopifyProducts && Date.now() - cachedShopifyProducts.fetchedAt < CACHE_TTL_MS) {
    return cachedShopifyProducts.data;
  }

  const query = `
    query getStorefrontProducts($first: Int!) {
      products(first: $first) {
        edges {
          node {
            id
            title
            handle
            description
            productType
            tags
            collections(first: 10) {
              edges {
                node {
                  handle
                }
              }
            }
            images(first: 6) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
            variants(first: 20) {
              edges {
                node {
                  id
                  title
                  availableForSale
                  sku
                  price {
                    amount
                    currencyCode
                  }
                  compareAtPrice {
                    amount
                    currencyCode
                  }
                  selectedOptions {
                    name
                    value
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  try {
    const data = await shopifyFetch<{
      products: { edges: Array<{ node: ShopifyProductNode }> };
    }>({ query, variables: { first: limit } });

    const normalized = data.products.edges.map(({ node }) => normalizeShopifyProduct(node));
    cachedShopifyProducts = { data: normalized, fetchedAt: Date.now() };
    return normalized;
  } catch (err) {
    console.warn('Shopify Storefront fetch fallback active:', err instanceof Error ? err.message : err);
    cachedShopifyProducts = { data: [], fetchedAt: Date.now() };
    return [];
  }
}

export async function createCart(
  lines: Array<{ merchandiseId: string; quantity: number }>
): Promise<string | null> {
  if (!isShopifyConfigured() || lines.length === 0) {
    return null;
  }

  const validShopifyLines = lines.filter((l) => l.merchandiseId.startsWith('gid://shopify/'));
  if (validShopifyLines.length === 0) {
    return null;
  }

  const query = `
    mutation cartCreate($input: CartInput!) {
      cartCreate(input: $input) {
        cart {
          id
          checkoutUrl
        }
        userErrors {
          field
          message
        }
      }
    }
  `;

  const data = await shopifyFetch<{
    cartCreate: {
      cart?: { id: string; checkoutUrl: string };
      userErrors?: Array<{ message: string }>;
    };
  }>({
    query,
    variables: { input: { lines: validShopifyLines } },
    revalidate: 0,
  });

  if (data.cartCreate?.userErrors && data.cartCreate.userErrors.length > 0) {
    throw new Error(data.cartCreate.userErrors[0].message);
  }

  return data.cartCreate?.cart?.checkoutUrl || null;
}
