'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import type { Product } from '@/lib/types';
import { useStore } from '@/lib/context/store-context';

export function ProductCard({
  product,
  collectionHandle,
}: {
  product: Product;
  collectionHandle?: string;
}) {
  const { addToCart, formatPrice } = useStore();
  const [addedFeedback, setAddedFeedback] = useState<string | null>(null);

  const href = collectionHandle
    ? `/collections/${collectionHandle}/products/${product.handle}`
    : `/products/${product.handle}`;

  const primaryImg = product.images[0] || '/catalog/hero-1.jpg';
  const secondaryImg = product.images[1] || primaryImg;
  const hasDiscount = Boolean(product.compareAtPrice && product.compareAtPrice > product.price);

  const handleQuickAdd = (e: React.MouseEvent, size?: string) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, size);
    setAddedFeedback(size || 'Added');
    setTimeout(() => setAddedFeedback(null), 1200);
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[2/3] w-full overflow-hidden bg-white">
        <Link href={href} className="block w-full h-full relative">
          <img
            src={primaryImg}
            alt={product.title}
            loading="lazy"
            className="w-full h-full object-cover object-center transition-transform duration-500"
          />
          {secondaryImg !== primaryImg && (
            <img
              src={secondaryImg}
              alt={`${product.title} alternate view`}
              loading="lazy"
              className="product-card-img-secondary absolute inset-0 w-full h-full object-cover object-center"
            />
          )}
        </Link>

        {/* Sale Tag matching Copenhagen Colors #D12631 */}
        {hasDiscount && (
          <span
            className="absolute top-2 left-2 z-10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-white"
            style={{ backgroundColor: '#D12631' }}
          >
            Sale
          </span>
        )}

        {/* Hover Quick-Add Overlay (Size Bar or Single Add to Cart matching Copenhagen Colors) */}
        <div className="product-card-quickadd absolute inset-x-0 bottom-0 z-10 bg-white/95 backdrop-blur-xs border-t border-[#E8E8E1] px-2 py-2.5">
          {product.quickAddMode === 'single' || product.sizes.length <= 1 ? (
            <button
              type="button"
              onClick={(e) => handleQuickAdd(e, product.sizes[0])}
              className="w-full py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-black hover:text-[#7C94B4] transition-colors cursor-pointer"
            >
              {addedFeedback ? 'Added to Cart ✓' : 'Add to Cart'}
            </button>
          ) : (
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
              {product.sizes.slice(0, 10).map((size) => {
                const isOos = product.outOfStockSizes?.includes(size);
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={isOos}
                    onClick={(e) => handleQuickAdd(e, size)}
                    className={`text-[11px] font-light px-1 py-0.5 transition-colors ${
                      isOos
                        ? 'text-neutral-300 line-through cursor-not-allowed'
                        : 'text-[#1C1D1D] hover:text-[#7C94B4] hover:font-medium cursor-pointer'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Centered Product Meta matching Copenhagen Colors Typography */}
      <div className="pt-3 pb-2 text-center px-1">
        <Link
          href={href}
          className="block text-[13px] sm:text-[14px] font-light text-black leading-[1.35] hover:opacity-70 transition-opacity"
        >
          {product.title}
        </Link>

        <div className="mt-1 flex items-center justify-center gap-2 text-[11.9px] font-light text-[#1C1D1D]">
          <span>
            {product.pricePrefix || ''}
            {formatPrice(product.price)}
          </span>
          {hasDiscount && product.compareAtPrice && (
            <span className="line-through text-neutral-400">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* Optional Swatch Dots */}
        {product.swatches && product.swatches.length > 1 && (
          <div className="mt-2 flex items-center justify-center gap-1.5">
            {product.swatches.map((sw) => (
              <Link
                key={sw.name}
                href={sw.productHandle ? `/products/${sw.productHandle}` : href}
                title={sw.name}
                aria-label={`Color ${sw.name}`}
                className="w-3 h-3 rounded-full border border-black/15 hover:scale-110 transition-transform"
                style={{ backgroundColor: sw.hex }}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
