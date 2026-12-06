#!/usr/bin/env node
/**
 * Generates Shopify's official Product CSV (`shopify-products-import.csv`)
 * ready for 1-click import inside Shopify Admin -> Products -> Import.
 */

import fs from 'node:fs';
import path from 'node:path';
import { PRODUCTS_TO_UPLOAD } from './upload-shopify-products.mjs';

const SITE_BASE_URL = process.env.SITE_BASE_URL || 'https://www.argstyle.com';

function csvEscape(val) {
  const s = String(val ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

const HEADERS = [
  'Handle',
  'Title',
  'Body (HTML)',
  'Vendor',
  'Product Category',
  'Type',
  'Tags',
  'Published',
  'Option1 Name',
  'Option1 Value',
  'Variant SKU',
  'Variant Inventory Tracker',
  'Variant Inventory Qty',
  'Variant Inventory Policy',
  'Variant Fulfillment Service',
  'Variant Price',
  'Variant Compare At Price',
  'Variant Requires Shipping',
  'Variant Taxable',
  'Image Src',
  'Image Position',
  'Image Alt Text',
  'Status',
];

const rows = [HEADERS.map(csvEscape).join(',')];

for (const prod of PRODUCTS_TO_UPLOAD) {
  const maxRows = Math.max(prod.sizes.length, prod.images.length);
  for (let i = 0; i < maxRows; i++) {
    const isFirst = i === 0;
    const size = prod.sizes[i];
    const img = prod.images[i];
    const row = [
      prod.handle,
      isFirst ? prod.title : '',
      isFirst ? prod.descriptionHtml : '',
      isFirst ? prod.vendor : '',
      isFirst ? 'Apparel & Accessories > Clothing' : '',
      isFirst ? prod.productType : '',
      isFirst ? prod.tags.join(', ') : '',
      isFirst ? 'TRUE' : '',
      isFirst ? 'Size' : '',
      size || '',
      size ? `ARG-${prod.handle.slice(0, 6).toUpperCase()}-${i + 1}` : '',
      size ? 'shopify' : '',
      size ? '25' : '',
      size ? 'continue' : '',
      size ? 'manual' : '',
      size ? prod.price : '',
      size ? (prod.compareAtPrice || '') : '',
      size ? 'TRUE' : '',
      size ? 'TRUE' : '',
      img ? `${SITE_BASE_URL}${img}` : '',
      img ? String(i + 1) : '',
      img ? prod.title : '',
      isFirst ? 'active' : '',
    ];
    rows.push(row.map(csvEscape).join(','));
  }
}

const outPath = path.join(process.cwd(), 'shopify-products-import.csv');
fs.writeFileSync(outPath, rows.join('\n'), 'utf-8');
console.log(`Generated ${outPath} with ${PRODUCTS_TO_UPLOAD.length} products (${rows.length - 1} variant/image rows).`);
