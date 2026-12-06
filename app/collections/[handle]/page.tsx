import React from 'react';
import type { Metadata } from 'next';
import { COLLECTIONS_MAP, getCollectionMeta } from '@/lib/data/collections';
import { getAllCatalogProducts, getProductsByCollection } from '@/lib/data/products';
import { CollectionView } from '@/components/collection/CollectionView';

export const revalidate = 60;

export async function generateStaticParams() {
  return Object.keys(COLLECTIONS_MAP).map((handle) => ({ handle }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ handle: string }>;
}): Promise<Metadata> {
  const { handle } = await params;
  const meta = getCollectionMeta(handle);
  return {
    title: meta.title,
    description: meta.description,
  };
}

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ handle: string }>;
}) {
  const { handle } = await params;
  const meta = getCollectionMeta(handle);
  const allProducts = await getAllCatalogProducts();
  const filtered = getProductsByCollection(allProducts, handle);

  return <CollectionView collection={meta} products={filtered} />;
}
