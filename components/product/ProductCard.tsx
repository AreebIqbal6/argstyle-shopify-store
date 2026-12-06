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
    addToCart(product, size, 1, { openDrawer: false });
    setAddedFeedback(size || 'Added');
    setTimeout(() => setAddedFeedback(null), 1300);
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[2/3] w-full overflow-hidden rounded-[4px] bg-[#FAF9F7]">
        <Link href={href} className="block w-full h-full relative">
          <img
            src={primaryImg}
            alt={product.title}
            width={600}
            height={900}
            className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
          {secondaryImg !== primaryImg && (
            <img
              src={secondaryImg}
              alt={`${product.title} alternate view`}
              width={600}
              height={900}
              className="product-card-img-secondary absolute inset-0 w-full h-full object-cover object-center"
            />
          )}
        </Link>

        {/* Refined Sale Tag */}
        {hasDiscount && (
          <span
            className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-[2px] text-[10px] font-medium uppercase tracking-[0.14em] text-white"
            style={{ backgroundColor: '#D12631' }}
          >
            Sale
          </span>
        )}

        {/* Fine-Pointer Hover Quick-Add Bar with Instant Sonner Toast */}
        <div className="product-card-quickadd absolute inset-x-2 bottom-2 z-10 rounded-[4px] bg-white/95 backdrop-blur-sm border border-[#E8E8E1] px-2.5 py-2 shadow-[0_8px_20px_-8px_rgba(28,29,29,0.16)]">
          {product.quickAddMode === 'single' || product.sizes.length <= 1 ? (
            <button
              type="button"
              onClick={(e) => handleQuickAdd(e, product.sizes[0])}
              className="btn-tactile w-full py-1 text-[11px] font-medium uppercase tracking-[0.16em] text-[#1C1D1D] hover:text-[#7C94B4] transition-colors cursor-pointer"
            >
              {addedFeedback ? 'Added to Bag ✓' : 'Quick Add'}
            </button>
          ) : (
            <div className="space-y-1">
              <p className="text-[9.5px] uppercase tracking-[0.16em] text-neutral-500 text-center">
                {addedFeedback ? `Added size ${addedFeedback} ✓` : 'Quick add size'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1">
                {product.sizes.slice(0, 10).map((size) => {
                  const isOos = product.outOfStockSizes?.includes(size);
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={isOos}
                      onClick={(e) => handleQuickAdd(e, size)}
                      className={`btn-tactile tabular-nums text-[11px] px-1.5 py-0.5 rounded-[2px] transition-colors ${
                        isOos
                          ? 'text-neutral-300 line-through cursor-not-allowed'
                          : 'text-[#1C1D1D] hover:bg-[#7C94B4] hover:text-white cursor-pointer'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Centered Product Meta */}
      <div className="pt-3 pb-2 text-center px-1">
        <Link
          href={href}
          className="block text-[13px] sm:text-[13.5px] font-light text-[#141413] leading-[1.35] hover:text-[#7C94B4] transition-colors"
        >
          {product.title}
        </Link>

        <div className="tabular-nums mt-1 flex items-center justify-center gap-2 text-[12px] font-normal text-[#1C1D1D]">
          <span>
            {product.pricePrefix || ''}
            {formatPrice(product.price)}
          </span>
          {hasDiscount && product.compareAtPrice && (
            <span className="line-through text-neutral-400 font-light">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* Swatch Dots */}
        {product.swatches && product.swatches.length > 1 && (
          <div className="mt-2 flex items-center justify-center gap-1.5">
            {product.swatches.map((sw) => (
              <Link
                key={sw.name}
                href={sw.productHandle ? `/products/${sw.productHandle}` : href}
                title={sw.name}
                aria-label={`Color ${sw.name}`}
                className="w-3 h-3 rounded-full border border-black/15 hover:scale-115 transition-transform"
                style={{ backgroundColor: sw.hex }}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
