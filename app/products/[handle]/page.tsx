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

  return <ProductDetailView product={product} relatedProducts={related} />;
}
