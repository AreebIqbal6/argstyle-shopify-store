import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  CATALOG_PRODUCTS,
  getAllCatalogProducts,
  getProductByHandle,
} from '@/lib/data/products';
import { ProductDetailView } from '@/components/product/ProductDetailView';

export const revalidate = 60;

export async function generateStaticParams() {
  return CATALOG_PRODUCTS.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const allProducts = await getAllCatalogProducts();
  const product = getProductByHandle(allProducts, handle);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: product.title,
    description: product.description,
    alternates: {
      canonical: `https://www.argstyle.com/products/${product.handle}`,
    },
    openGraph: {
      title: `${product.title} – ARG STYLE`,
      description: product.description,
      images: product.images[0] ? [{ url: product.images[0], alt: product.title }] : undefined,
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const allProducts = await getAllCatalogProducts();
  const product = getProductByHandle(allProducts, handle);
  if (!product) notFound();

  const related = allProducts
    .filter((p) => p.handle !== product.handle)
    .slice(0, 5);

  const productSchema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.description,
    image: product.images.map((img) =>
      img.startsWith('http') ? img : `https://www.argstyle.com${img}`
    ),
    brand: {
      '@type': 'Brand',
      name: 'ARG Style',
    },
    offers: {
      '@type': 'Offer',
      url: `https://www.argstyle.com/products/${product.handle}`,
      priceCurrency: 'PKR',
      price: Math.round(product.price).toString(),
      availability: 'https://schema.org/InStock',
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.argstyle.com/' },
      {
        '@type': 'ListItem',
        position: 2,
        name: product.title,
        item: `https://www.argstyle.com/products/${product.handle}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <ProductDetailView product={product} relatedProducts={related} />
    </>
  );
}
