import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllCatalogProducts, getProductByHandle } from '@/lib/data/products';
import { ProductDetailView } from '@/components/product/ProductDetailView';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string; productHandle: string }>;
}): Promise<Metadata> {
  const { productHandle } = await params;
  const allProducts = await getAllCatalogProducts();
  const product = getProductByHandle(allProducts, productHandle);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: product.title,
    description: product.description,
  };
}

export default async function CollectionProductPage({
  params,
}: {
  params: Promise<{ handle: string; productHandle: string }>;
}) {
  const { productHandle } = await params;
  const allProducts = await getAllCatalogProducts();
  const product = getProductByHandle(allProducts, productHandle);
  if (!product) notFound();

  const related = allProducts
    .filter((p) => p.handle !== product.handle)
    .slice(0, 5);

  return <ProductDetailView product={product} relatedProducts={related} />;
}
