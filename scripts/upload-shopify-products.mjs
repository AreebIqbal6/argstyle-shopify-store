#!/usr/bin/env node
/**
 * Official Shopify Admin API Product Uploader for ARG Style
 *
 * Authenticates using either:
 *   1) SHOPIFY_ADMIN_ACCESS_TOKEN (shpat_...)
 *   2) SHOPIFY_CLIENT_ID + SHOPIFY_CLIENT_SECRET (Shopify 2026 Dev Dashboard client_credentials OAuth)
 *
 * Required Shopify Admin App scopes: write_products, read_products
 * Usage:
 *   node scripts/upload-shopify-products.mjs
 */

import fs from 'node:fs';
import path from 'node:path';

const SITE_BASE_URL = process.env.SITE_BASE_URL || 'https://www.argstyle.com';
const API_VERSION = '2025-01';

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), '.env.local');
  if (!fs.existsSync(envPath)) return;
  const raw = fs.readFileSync(envPath, 'utf-8');
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq === -1) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim();
    if (!process.env[k]) process.env[k] = v;
  }
}

loadEnvLocal();

const DOMAIN = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN || 'ksv1bw-gb.myshopify.com';

async function getAdminToken() {
  if (process.env.SHOPIFY_ADMIN_ACCESS_TOKEN) {
    return process.env.SHOPIFY_ADMIN_ACCESS_TOKEN;
  }
  const clientId = process.env.SHOPIFY_CLIENT_ID;
  const clientSecret = process.env.SHOPIFY_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new Error(
      'Missing SHOPIFY_ADMIN_ACCESS_TOKEN or SHOPIFY_CLIENT_ID + SHOPIFY_CLIENT_SECRET in .env.local'
    );
  }
  const res = await fetch(`https://${DOMAIN}/admin/oauth/access_token`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'client_credentials',
      client_id: clientId,
      client_secret: clientSecret,
    }),
  });
  const data = await res.json();
  if (!res.ok || !data.access_token) {
    throw new Error(`OAuth token exchange failed: ${JSON.stringify(data)}`);
  }
  return data.access_token;
}

const NEW_ARG_PRODUCTS = [
  {
    handle: 'arg-r1-tonal-embroidered-tee-black',
    skuPrefix: 'ARG-R1BLK',
    title: 'ARG R1 Tonal Embroidered Crewneck T-Shirt - Jet Black',
    productType: 'T-Shirts',
    vendor: 'ARG Style',
    tags: ['highlighted-main', 'new-in', 'men', 'women', 'unisex', 't-shirt', 'arg-signature', 'r1'],
    price: '2250',
    compareAtPrice: '2750',
    sizes: ['M'],
    images: ['/catalog/arg-r1-tee-black.jpg'],
    descriptionHtml:
      '<p>Essential matte black crewneck t-shirt detailed with subtle tonal black R1 embroidery on the left chest. Cut from 220 GSM heavyweight combed cotton jersey with a structured ribbed collar.</p>',
  },
  {
    handle: 'arg-glitch-serpent-graphic-tee-white',
    skuPrefix: 'ARG-SNKWHT',
    title: 'ARG Glitch Serpent Graphic T-Shirt - Optic White',
    productType: 'T-Shirts',
    vendor: 'ARG Style',
    tags: ['highlighted-main', 'new-in', 'men', 'women', 'unisex', 't-shirt', 'graphic-tee', 'arg-signature'],
    price: '2450',
    compareAtPrice: '2950',
    sizes: ['M'],
    images: ['/catalog/arg-snake-tee-white.jpg'],
    descriptionHtml:
      '<p>Statement crewneck tee in optic white featuring a full-front distressed halftone serpent artwork in 220 GSM breathable pre-shrunk combed cotton jersey.</p>',
  },
  {
    handle: 'arg-glitch-serpent-graphic-tee-charcoal',
    skuPrefix: 'ARG-SNKCHR',
    title: 'ARG Glitch Serpent Graphic T-Shirt - Charcoal Grey',
    productType: 'T-Shirts',
    vendor: 'ARG Style',
    tags: ['highlighted-main', 'new-in', 'men', 'women', 'unisex', 't-shirt', 'graphic-tee', 'arg-signature'],
    price: '2450',
    compareAtPrice: '2950',
    sizes: ['M'],
    images: ['/catalog/arg-snake-tee-charcoal.jpg'],
    descriptionHtml:
      '<p>Washed charcoal grey crewneck t-shirt printed with our signature full-front distressed halftone serpent motif in tonal black ink on 220 GSM combed cotton jersey.</p>',
  },
  {
    handle: 'arg-limited-edition-washed-sweatpants-mauve',
    skuPrefix: 'ARG-LMTSWP',
    title: 'ARG Limited Edition Washed Fleece Sweatpants - Dusty Mauve',
    productType: 'Sweatpants',
    vendor: 'ARG Style',
    tags: ['highlighted-main', 'new-in', 'men', 'women', 'unisex', 'sweatpants', 'limited-edition', 'arg-signature'],
    price: '3450',
    compareAtPrice: '4100',
    sizes: ['M'],
    images: ['/catalog/arg-limited-sweatpants-mauve.jpg'],
    descriptionHtml:
      '<p>Relaxed open-hem fleece sweatpants finished in a vintage-washed dusty mauve dye with tonal distressed Limited Edition leg typography and an elasticated waistband.</p>',
  },
];

const PRODUCTS_TO_UPLOAD = [
  ...NEW_ARG_PRODUCTS,
  {
    handle: 'quilted-vest-w-moon-star-embroidery-endless-blue',
    title: 'Quilted Vest w. Moon & Star Embroidery - Endless Blue',
    productType: 'Vests',
    vendor: 'ARG Style',
    tags: ['highlighted-main', 'autumn-winter-26', 'new-in', 'bestsellers', 'vests', 'organic-cotton'],
    price: '59.95',
    sizes: ['86-92', '98-104', '110-116', '122-128', '134-140'],
    images: ['/catalog/p-vest-1.jpg', '/catalog/p-vest-2.jpg'],
    descriptionHtml: '<p>A quilted organic cotton vest featuring delicate moon and star embroidery details with lightly padded construction for effortless layering.</p>',
  },
  {
    handle: 'organic-balloon-denim-pants-w-hearts-block-spray',
    title: 'Organic Balloon Denim Pants w. Hearts Back Pockets - Block Spray',
    productType: 'Jeans',
    vendor: 'ARG Style',
    tags: ['highlighted-main', 'autumn-winter-26', 'new-in', 'bestsellers', 'jeans', 'the-denim-collection'],
    price: '54.95',
    sizes: ['92', '98', '104', '110', '116', '128', '134', '140', '146'],
    images: ['/catalog/p-balloon-denim-1.jpg', '/catalog/p-balloon-denim-2.jpg'],
    descriptionHtml: '<p>Relaxed balloon-leg 100% GOTS organic denim trousers with heart-stitched back pockets and an internal adjustable waistband.</p>',
  },
  {
    handle: 'quilted-jacket-w-star-embroidery-endless-blue',
    title: 'Quilted Jacket w. Star Embroidery - Endless Blue',
    productType: 'Jackets & Outerwear',
    vendor: 'ARG Style',
    tags: ['highlighted-main', 'autumn-winter-26', 'new-in', 'bestsellers', 'jackets', 'organic-cotton'],
    price: '74.95',
    sizes: ['98-104', '110-116', '122-128', '134-140'],
    images: ['/catalog/p-jacket-1.jpg', '/catalog/p-jacket-2.jpg'],
    descriptionHtml: '<p>Diamond-quilted organic cotton transitional jacket accented with fine contrast piping and golden star embroidery.</p>',
  },
  {
    handle: 'knitted-collar-blouse-w-pointelle-pattern-beige-comb',
    title: 'Knitted Collar Blouse w. Pointelle & Pattern - Beige Comb.',
    productType: 'Knitwear',
    vendor: 'ARG Style',
    tags: ['highlighted-main', 'autumn-winter-26', 'new-in', 'knitwear', 'blouses', 'cotton-knit'],
    price: '74.95',
    sizes: ['86-92', '98-104', '110-116', '122-128', '134-140'],
    images: ['/catalog/p-knit-blouse-1.jpg', '/catalog/p-knit-blouse-2.jpg'],
    descriptionHtml: '<p>Heirloom organic cotton knit blouse woven with delicate Nordic horizontal bands and airy pointelle detailing.</p>',
  },
  {
    handle: 'dress-w-frill-star-embroidery-endless-blue',
    title: 'Dress w. Frill & Star Embroidery - Endless Blue',
    productType: 'Dresses',
    vendor: 'ARG Style',
    tags: ['highlighted-main', 'autumn-winter-26', 'new-in', 'bestsellers', 'dresses', 'light-woven'],
    price: '74.95',
    sizes: ['86-92', '98-104', '110-116', '122-128', '134-140'],
    images: ['/catalog/p-dress-1.jpg', '/catalog/p-dress-2.jpg'],
    descriptionHtml: '<p>Statement celebration dress crafted in breathable textured organic cotton with a frilled yoke and star-trail embroidery.</p>',
  },
  {
    handle: '360-super-stretchy-casual-pants-navy',
    title: '360° Super Stretchy Casual Pants - NAVY',
    productType: 'Pants',
    vendor: 'ARG Style',
    tags: ['main-page', 'autumn-winter-26', 'bestsellers', 'pants', 'bottoms', 'modal'],
    price: '54.95',
    sizes: ['92', '98', '104', '110', '116', '122', '128', '134', '140', '152'],
    images: ['/catalog/p-pants-navy-1.jpg', '/catalog/p-pants-navy-2.jpg'],
    descriptionHtml: '<p>Tailored-look wide-leg casual trousers engineered with four-way 360° stretch organic twill.</p>',
  },
  {
    handle: 'oversized-hoodie-sweat-grey',
    title: 'Oversized Hoodie Sweat - Grey',
    productType: 'Sweatshirts',
    vendor: 'ARG Style',
    tags: ['main-page', 'autumn-winter-26', 'new-in', 'sweatshirts', 'jersey-basics'],
    price: '54.95',
    sizes: ['92', '98', '104', '110', '116', '122', '128', '134', '140', '146', '152'],
    images: ['/catalog/p-hoodie-grey-1.jpg', '/catalog/p-hoodie-grey-2.jpg'],
    descriptionHtml: '<p>Relaxed drop-shoulder hoodie cut from heavyweight 360 GSM brushed organic cotton fleece.</p>',
  },
  {
    handle: 't-shirt-w-print-white',
    title: 'T-Shirt w. Print - WHITE',
    productType: 'T-Shirts',
    vendor: 'ARG Style',
    tags: ['main-page', 'autumn-winter-26', 't-shirts', 'jersey-basics', 'archive'],
    price: '29.95',
    compareAtPrice: '34.95',
    sizes: ['92', '104', '116', '128', '134', '140', '146', '152'],
    images: ['/catalog/p-tee-white-1.jpg', '/catalog/p-tee-white-2.jpg'],
    descriptionHtml: '<p>Soft 100% GOTS organic single-jersey tee printed with water-based PVC-free Nordic artwork.</p>',
  },
  {
    handle: 'classic-sweatpants-sharp-blue',
    title: 'Classic Sweat Pant - SHARP BLUE',
    productType: 'Sweatpants',
    vendor: 'ARG Style',
    tags: ['main-page', 'autumn-winter-26', 'bestsellers', 'sweatpants', 'jersey-basics'],
    price: '34.95',
    sizes: ['92', '98', '104', '110', '116', '122', '128', '134', '140', '146', '152'],
    images: ['/catalog/p-sweatpant-blue-1.jpg', '/catalog/p-sweatpant-blue-2.jpg'],
    descriptionHtml: '<p>Signature cobalt-blue organic loopback sweatpants with a gentle encased elastic waistband and snug ankle cuffs.</p>',
  },
  {
    handle: 'classic-sweatshirt-w-logo-emb-sharp-blue',
    title: 'Classic Sweat Shirt - SHARP BLUE',
    productType: 'Sweatshirts',
    vendor: 'ARG Style',
    tags: ['main-page', 'autumn-winter-26', 'bestsellers', 'sweatshirts', 'jersey-basics'],
    price: '34.95',
    sizes: ['92', '98', '104', '110', '116', '122', '128', '134', '140', '146', '152'],
    images: ['/catalog/p-sweatshirt-blue-1.jpg', '/catalog/p-sweatshirt-blue-2.jpg'],
    descriptionHtml: '<p>Classic crewneck sweatshirt in vibrant Sharp Blue organic fleece finished with soft ribbed trims.</p>',
  },
  {
    handle: 'sweater-w-icon-navy-rocket-comb',
    title: 'Sweater w. Icon - Navy Rocket Comb.',
    productType: 'Cardigans & Sweaters',
    vendor: 'ARG Style',
    tags: ['frontpage', 'autumn-winter-26', 'bestsellers', 'cardigans-sweaters', 'knitwear'],
    price: '54.95',
    sizes: ['98', '104', '110', '116', '122', '128'],
    images: ['/catalog/p-sweater-navy-1.jpg', '/catalog/p-sweater-navy-2.jpg'],
    descriptionHtml: '<p>Mid-weight jacquard knit crewneck in midnight navy crafted from breathable 100% GOTS organic cotton yarns.</p>',
  },
  {
    handle: 'organic-denim-cargo-pants-raw-denim',
    title: 'Denim Cargo Pants - Raw Denim',
    productType: 'Jeans',
    vendor: 'ARG Style',
    tags: ['frontpage', 'autumn-winter-26', 'bestsellers', 'jeans', 'the-denim-collection'],
    price: '59.95',
    sizes: ['92', '98', '104', '110', '116', '122', '128', '134', '146', '152'],
    images: ['/catalog/p-cargo-denim-1.jpg', '/catalog/p-cargo-denim-2.jpg'],
    descriptionHtml: '<p>Straight-leg utility cargo jeans sewn from durable raw organic indigo denim with contrast topstitching.</p>',
  },
  {
    handle: 'chelsea-cowboy-boots-w-warm-lining-dk-brown',
    title: 'Chelsea Cowboy Boots w. Warm Lining - Dk. Brown',
    productType: 'Shoes & Boots',
    vendor: 'ARG Style',
    tags: ['frontpage', 'autumn-winter-26', 'bestsellers', 'shoes-and-boots'],
    price: '109.95',
    sizes: ['26', '28', '29', '32', '33', '34', '35', '36', '37', '38', '39'],
    images: ['/catalog/p-boots-brown-1.jpg', '/catalog/p-boots-brown-2.jpg'],
    descriptionHtml: '<p>Ergonomic warm-lined Chelsea boots crafted from chrome-free velvety suede with flexible natural rubber lug soles.</p>',
  },
  {
    handle: 'organic-regular-denim-shirt-raw-denim',
    title: 'Organic Regular Denim Shirt - Raw Denim',
    productType: 'Shirts & Polos',
    vendor: 'ARG Style',
    tags: ['frontpage', 'autumn-winter-26', 'shirts-polos', 'the-denim-collection'],
    price: '54.95',
    sizes: ['92', '98', '104', '110', '116', '122', '128', '134', '140', '146', '152'],
    images: ['/catalog/p-denim-shirt-1.jpg', '/catalog/p-denim-shirt-2.jpg'],
    descriptionHtml: '<p>Versatile organic raw denim overshirt featuring twin buttoned chest pockets and ecru contrast stitching.</p>',
  },
  {
    handle: 'polo-w-embroidery-navy-rocket-comb',
    title: 'Polo w. Embroidery - Navy Rocket Comb.',
    productType: 'Shirts & Polos',
    vendor: 'ARG Style',
    tags: ['frontpage', 'autumn-winter-26', 'shirts-polos', 'archive'],
    price: '59.95',
    compareAtPrice: '69.95',
    sizes: ['92', '98', '104', '110', '122', '128'],
    images: ['/catalog/p-polo-navy-1.jpg', '/catalog/p-polo-navy-2.jpg'],
    descriptionHtml: '<p>Long-sleeve organic piqué rugby polo with a soft cream contrast collar and miniature embroidered motifs.</p>',
  },
  {
    handle: 'organic-multifunctional-lift-dark-grey-w-cream-solid-stripe',
    title: 'Organic Multifunctional Baby Lift - Dk. Grey w. Cream Solid Stripe',
    productType: 'Equipment',
    vendor: 'ARG Style',
    tags: ['babynest-lifts', 'equipment', 'bestsellers', 'organic-cotton'],
    price: '159.95',
    sizes: ['One Size'],
    images: ['/catalog/p-lift-grey-1.jpg', '/catalog/editorial-1.jpg'],
    descriptionHtml: '<p>Safety-tested EN 1466:2023 3-in-1 organic cotton quilted baby lift, snug babynest, and unfoldable cushioned playmat.</p>',
  },
  {
    handle: 'organic-multifunctional-lift-cream-w-cream-solid-stripe',
    title: 'Organic Multifunctional Baby Lift - Cream w. Cream Solid Stripe',
    productType: 'Equipment',
    vendor: 'ARG Style',
    tags: ['babynest-lifts', 'equipment', 'bestsellers', 'organic-cotton'],
    price: '159.95',
    sizes: ['One Size'],
    images: ['/catalog/p-lift-cream-1.jpg', '/catalog/editorial-2.jpg'],
    descriptionHtml: '<p>Timeless oat-cream quilted multifunctional baby lift with soft cream woven stripe interior.</p>',
  },
  {
    handle: 'organic-multifunctional-lift-black-w-cream-solid-stripe',
    title: 'Organic Multifunctional Baby Lift - Black w. Cream Solid Stripe',
    productType: 'Equipment',
    vendor: 'ARG Style',
    tags: ['babynest-lifts', 'equipment', 'organic-cotton'],
    price: '159.95',
    sizes: ['One Size'],
    images: ['/catalog/p-lift-black-1.jpg', '/catalog/editorial-3.jpg'],
    descriptionHtml: '<p>Sleek matte-black organic cotton carry lift lined with gentle cream stripes and stitched webbing handles.</p>',
  },
  {
    handle: 'organic-lift-and-playmat-black-w-cream-solid-stripe',
    title: 'Organic Baby Lift and Playmat - Black w. Cream Solid Stripe',
    productType: 'Equipment',
    vendor: 'ARG Style',
    tags: ['babynest-lifts', 'equipment', 'archive'],
    price: '149.95',
    compareAtPrice: '169.95',
    sizes: ['One Size'],
    images: ['/catalog/p-playmat-black-1.jpg', '/catalog/editorial-3.jpg'],
    descriptionHtml: '<p>Ultra-lightweight foldable organic baby lift and travel playmat with removable cushioned sides.</p>',
  },
  {
    handle: '2-in-1-hood-for-lift-and-pram-pillow-dark-grey-solid-w-cream-stripe',
    title: 'Hood for Lift and Pram Pillow - 2in1 - Dark Grey Solid w. Cream Stripe',
    productType: 'Accessories',
    vendor: 'ARG Style',
    tags: ['babynest-lifts', 'equipment', 'accessories'],
    price: '44.95',
    sizes: ['One Size'],
    images: ['/catalog/p-hood-grey-1.jpg', '/catalog/editorial-1.jpg'],
    descriptionHtml: '<p>2-in-1 quilted organic canopy hood for the Baby Lift that transforms into a supportive pram pillow.</p>',
  },
];

async function uploadProducts() {
  const token = await getAdminToken();
  console.log(`Authenticated with Shopify Admin API for ${DOMAIN}`);

  let created = 0;
  let failed = 0;

  for (const prod of PRODUCTS_TO_UPLOAD) {
    const payload = {
      product: {
        title: prod.title,
        handle: prod.handle,
        body_html: prod.descriptionHtml,
        vendor: prod.vendor,
        product_type: prod.productType,
        tags: prod.tags.join(', '),
        status: 'active',
        options: [{ name: 'Size', values: prod.sizes }],
        variants: prod.sizes.map((size, idx) => ({
          option1: size,
          price: prod.price,
          compare_at_price: prod.compareAtPrice || null,
          sku: `ARG-${prod.handle.slice(0, 6).toUpperCase()}-${idx + 1}`,
          inventory_management: 'shopify',
          inventory_policy: 'continue',
        })),
        images: prod.images.map((img) => ({
          src: `${SITE_BASE_URL}${img}`,
        })),
      },
    };

    const res = await fetch(`https://${DOMAIN}/admin/api/${API_VERSION}/products.json`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': token,
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!res.ok) {
      failed++;
      console.error(`FAILED [${prod.handle}] HTTP ${res.status}:`, JSON.stringify(data));
      if (res.status === 403) {
        console.error(
          '\nACTION REQUIRED: Enable `write_products` and `read_products` scopes on your Shopify custom app in dev.shopify.com, release the app version, and re-run this script.'
        );
        process.exit(1);
      }
    } else {
      created++;
      console.log(`UPLOADED [${created}/${PRODUCTS_TO_UPLOAD.length}]: ${data.product?.title}`);
    }
  }

  console.log(`\nDone! Created: ${created}, Failed: ${failed}`);
}

// Export lists for CSV generator too
export { NEW_ARG_PRODUCTS, PRODUCTS_TO_UPLOAD };

if (process.argv[1] && process.argv[1].endsWith('upload-shopify-products.mjs')) {
  uploadProducts().catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
}
