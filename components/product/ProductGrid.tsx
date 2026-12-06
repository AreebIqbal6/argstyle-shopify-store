import React from 'react';
import type { Product } from '@/lib/types';
import { ProductCard } from './ProductCard';

export function ProductGrid({
  products,
  columns = 5,
  collectionHandle,
}: {
  products: Product[];
  columns?: 4 | 5;
  collectionHandle?: string;
}) {
  const gridClass =
    columns === 5
      ? 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-4 sm:gap-x-5 gap-y-8'
      : 'grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-5 gap-y-10';

  return (
    <div className={gridClass}>
      {products.map((product) => (
        <ProductCard
          key={product.handle}
          product={product}
          collectionHandle={collectionHandle}
        />
      ))}
    </div>
  );
}
