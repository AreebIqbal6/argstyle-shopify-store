'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useStore } from '@/lib/context/store-context';
import { SustainabilityIcon, ALL_SUSTAINABILITY_BADGES } from '@/components/icons/SustainabilityIcons';
import { ProductGrid } from './ProductGrid';

export function ProductDetailView({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const { addToCart, formatPrice, recentlyViewed, trackRecentlyViewed, allProducts } = useStore();
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);
  const firstAvailableSize =
    product.sizes.find((s) => !product.outOfStockSizes?.includes(s)) || product.sizes[0];
  const [selectedSize, setSelectedSize] = useState(firstAvailableSize);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    trackRecentlyViewed(product.handle);
  }, [product.handle, trackRecentlyViewed]);

  const recentProducts = recentlyViewed
    .filter((h) => h !== product.handle)
    .map((h) => allProducts.find((p) => p.handle === h))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 5);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const accordions = [
    { key: 'materials', title: 'MATERIALS', content: product.materialsDetail },
    { key: 'cleaning', title: 'CLEANING INSTRUCTIONS', content: product.cleaningInstructions },
    { key: 'sizeguide', title: 'SIZEGUIDE', content: product.sizeGuideNote },
    { key: 'certification', title: 'CERTIFICATION', content: product.certification },
    { key: 'origin', title: 'COUNTRY OF ORIGIN', content: product.countryOfOrigin },
  ];

  const badgeMetaMap = new Map(ALL_SUSTAINABILITY_BADGES.map((b) => [b.key, b.label]));

  return (
    <div className="w-full bg-white">
      {/* Main PDP Grid matching copenhagen_pdp.png */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Gallery (Vertical Thumbnails + Main Image) */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails Column */}
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible sm:w-[76px] shrink-0">
              {product.images.map((img, idx) => (
                <button
                  key={`${img}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  aria-label={`View image ${idx + 1}`}
                  className={`w-[68px] h-[90px] sm:w-[76px] sm:h-[102px] rounded-[6px] overflow-hidden border transition-all shrink-0 cursor-pointer bg-white ${
                    selectedImageIdx === idx
                      ? 'border-black ring-1 ring-black'
                      : 'border-[#E8E8E1] hover:border-neutral-400'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} view ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>

            {/* Primary Studio Image */}
            <div className="flex-1 bg-white overflow-hidden">
              <div className="aspect-[4/5] w-full bg-white overflow-hidden">
                <img
                  src={product.images[selectedImageIdx] || product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Product Info Column */}
          <div className="lg:col-span-5 pt-1">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="text-[12px] font-light text-neutral-500 mb-3">
              <Link href="/" className="hover:underline">
                Home
              </Link>{' '}
              /
            </nav>

            {/* Title */}
            <h1 className="text-[20px] sm:text-[22px] font-semibold uppercase tracking-[0.04em] text-black leading-snug">
              {product.title}
            </h1>

            {/* Price & Tax Note */}
            <div className="mt-2.5">
              <div className="flex items-center gap-3">
                <span className="text-[16px] font-light text-[#1C1D1D]">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <span className="text-[14px] font-light line-through text-neutral-400">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                )}
              </div>
              <p className="text-[11px] font-light text-neutral-500 mt-0.5">Tax included.</p>
            </div>

            {/* Visual Color Variant Thumbnail Box */}
            {product.swatches && product.swatches.length > 0 && (
              <div className="mt-4 flex items-center gap-2.5">
                {product.swatches.map((sw) => {
                  const isCurrent = sw.productHandle === product.handle;
                  return (
                    <Link
                      key={sw.name}
                      href={sw.productHandle ? `/products/${sw.productHandle}` : '#'}
                      title={sw.name}
                      className={`w-[58px] h-[72px] rounded-[6px] overflow-hidden border p-1 flex items-center justify-center bg-white transition-all ${
                        isCurrent ? 'border-black' : 'border-[#E8E8E1] hover:border-neutral-400'
                      }`}
                    >
                      {isCurrent ? (
                        <img
                          src={product.images[0]}
                          alt={sw.name}
                          className="w-full h-full object-cover rounded-[3px]"
                        />
                      ) : (
                        <span
                          className="w-8 h-8 rounded-full border border-black/10"
                          style={{ backgroundColor: sw.hex }}
                        />
                      )}
                    </Link>
                  );
                })}
              </div>
            )}

            {/* Size Selector Pills */}
            <div className="mt-5 flex flex-wrap gap-2">
              {product.sizes.map((size) => {
                const isOos = product.outOfStockSizes?.includes(size);
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    disabled={isOos}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[60px] h-[36px] px-3 text-[12px] rounded-[4px] border transition-colors ${
                      isOos
                        ? 'border-[#F2F2F2] text-neutral-300 line-through cursor-not-allowed bg-[#FAFAFA]'
                        : isSelected
                        ? 'border-black text-black font-medium cursor-pointer bg-white'
                        : 'border-[#E8E8E1] text-[#1C1D1D] font-light hover:border-neutral-400 cursor-pointer bg-white'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {/* Full-Width #7C94B4 ADD TO CART Button (46px, 3px radius) */}
            <button
              type="button"
              onClick={handleAddToCart}
              className="mt-5 w-full h-[46px] text-[12px] font-semibold uppercase tracking-[0.28em] text-white rounded-[3px] hover:opacity-90 transition-opacity cursor-pointer"
              style={{ backgroundColor: '#7C94B4' }}
            >
              {added ? 'ADDED TO CART ✓' : 'ADD TO CART'}
            </button>

            {/* Product Description */}
            <p className="mt-5 text-[13px] font-light text-[#1C1D1D] leading-[1.65]">
              {product.description}
            </p>

            {/* 5 Sustainability Badges Strip */}
            <div className="mt-7 pb-6 grid grid-cols-5 gap-2 border-b border-[#E8E8E1]">
              {product.sustainabilityBadges.slice(0, 5).map((badgeKey) => (
                <div key={badgeKey} className="flex flex-col items-center text-center gap-1.5">
                  <SustainabilityIcon type={badgeKey} size={50} />
                  <span className="text-[8.5px] font-medium uppercase tracking-[0.06em] text-[#1C1D1D] leading-tight">
                    {badgeMetaMap.get(badgeKey) || badgeKey}
                  </span>
                </div>
              ))}
            </div>

            {/* 5 Collapsible Accordions matching copenhagen_pdp.png */}
            <div className="divide-y divide-[#E8E8E1] border-b border-[#E8E8E1]">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.key;
                return (
                  <div key={acc.key}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : acc.key)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between text-center cursor-pointer"
                    >
                      <span className="flex-1 text-[11px] font-medium uppercase tracking-[0.25em] text-[#1C1D1D]">
                        {acc.title}
                      </span>
                      <ChevronDown
                        size={15}
                        strokeWidth={1.6}
                        className={`text-black transition-transform duration-200 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="pb-4 px-2 text-[13px] font-light text-neutral-700 leading-relaxed text-center">
                        {acc.content}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* You May Also Like */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-14 border-t border-[#E8E8E1]">
        <h2 className="text-center text-[18px] font-medium uppercase tracking-[0.16em] text-black mb-10">
          You may also like
        </h2>
        <ProductGrid products={relatedProducts.slice(0, 5)} columns={5} />
      </section>

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pb-16 pt-8 border-t border-[#E8E8E1]">
          <h2 className="text-center text-[18px] font-medium uppercase tracking-[0.16em] text-black mb-10">
            Recently viewed
          </h2>
          <ProductGrid products={recentProducts} columns={5} />
        </section>
      )}
    </div>
  );
}
