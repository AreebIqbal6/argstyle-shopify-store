'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import NumberFlow from '@number-flow/react';
import { ChevronDown, Minus, Plus, Check } from 'lucide-react';
import type { Product } from '@/lib/types';
import { useStore } from '@/lib/context/store-context';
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
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>('materials');
  const [added, setAdded] = useState(false);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const mainCtaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    trackRecentlyViewed(product.handle);
  }, [product.handle, trackRecentlyViewed]);

  useEffect(() => {
    const target = mainCtaRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowStickyBar(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const recentProducts = recentlyViewed
    .filter((h) => h !== product.handle)
    .map((h) => allProducts.find((p) => p.handle === h))
    .filter((p): p is Product => Boolean(p))
    .slice(0, 5);

  const handleAddToCart = () => {
    addToCart(product, selectedSize, quantity, { openDrawer: true });
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  };

  const lineTotalPkr = Math.round(product.price * quantity);

  const accordions = [
    { key: 'materials', title: 'FABRIC & COMPOSITION', content: product.materialsDetail },
    { key: 'cleaning', title: 'CARE INSTRUCTIONS', content: product.cleaningInstructions },
    { key: 'sizeguide', title: 'SIZE & FIT GUIDE', content: product.sizeGuideNote },
    {
      key: 'delivery',
      title: 'DELIVERY ACROSS PAKISTAN',
      content:
        'Dispatched within 24 hours across Pakistan via TCS, Leopards, or PostEx. Standard delivery Rs. 250 — Free on all orders over Rs. 5,000. Cash on Delivery, JazzCash, Easypaisa, Visa/Mastercard, and Raast accepted.',
    },
    { key: 'origin', title: 'CRAFTED IN', content: product.countryOfOrigin },
  ];

  return (
    <div className="w-full bg-white pb-16 lg:pb-0">
      {/* Main PDP Grid */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-8 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Gallery (Vertical Thumbnails + Main Image) */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            {product.images.length > 1 && (
              <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-visible sm:w-[76px] shrink-0">
                {product.images.map((img, idx) => (
                  <button
                    key={`${img}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImageIdx(idx)}
                    aria-label={`View image ${idx + 1}`}
                    aria-current={selectedImageIdx === idx ? 'true' : undefined}
                    className={`btn-tactile w-[68px] h-[90px] sm:w-[76px] sm:h-[102px] rounded-[6px] overflow-hidden border transition-[border-color,box-shadow] shrink-0 cursor-pointer bg-[#FAF9F7] ${
                      selectedImageIdx === idx
                        ? 'border-[#1C1D1D] ring-1 ring-[#1C1D1D]'
                        : 'border-[#E8E8E1] hover:border-neutral-400'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${product.title} view ${idx + 1}`}
                      width={152}
                      height={204}
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Primary Studio Image */}
            <div className="flex-1 bg-[#FAF9F7] rounded-[6px] overflow-hidden">
              <div className="aspect-[4/5] w-full overflow-hidden">
                <img
                  src={product.images[selectedImageIdx] || product.images[0]}
                  alt={product.title}
                  width={900}
                  height={1125}
                  fetchPriority="high"
                  className="w-full h-full object-cover object-top transition-opacity duration-300"
                />
              </div>
            </div>
          </div>

          {/* Right Product Info Column */}
          <div className="lg:col-span-5 pt-1 lg:sticky lg:top-28">
            <nav aria-label="Breadcrumb" className="text-[12px] font-light text-neutral-500 mb-3">
              <Link href="/" className="hover:underline">
                Home
              </Link>{' '}
              / <span className="text-[#1C1D1D]">{product.productType}</span>
            </nav>

            <h1 className="text-[20px] sm:text-[23px] font-semibold uppercase tracking-[0.04em] text-[#141413] leading-snug">
              {product.title}
            </h1>

            {/* Native PKR Price with NumberFlow */}
            <div className="mt-2.5">
              <div className="tabular-nums flex items-center gap-3">
                <span className="text-[19px] font-semibold text-[#1C1D1D]">
                  Rs.{' '}
                  <NumberFlow
                    value={lineTotalPkr}
                    locales="en-PK"
                    format={{ minimumFractionDigits: 0, maximumFractionDigits: 0 }}
                  />
                </span>
                {product.compareAtPrice && product.compareAtPrice > product.price && (
                  <span className="text-[14px] font-light line-through text-neutral-400">
                    {formatPrice(product.compareAtPrice * quantity)}
                  </span>
                )}
              </div>
              <p className="text-[11px] font-light text-neutral-500 mt-1">
                Inclusive of all taxes · Free delivery across Pakistan over Rs. 5,000.
              </p>
            </div>

            {/* Visual Color Variant Swatches */}
            {product.swatches && product.swatches.length > 0 && (
              <div className="mt-4 flex items-center gap-2.5">
                {product.swatches.map((sw) => {
                  const isCurrent = sw.productHandle === product.handle;
                  return (
                    <Link
                      key={sw.name}
                      href={sw.productHandle ? `/products/${sw.productHandle}` : `/products/${product.handle}`}
                      title={sw.name}
                      className={`btn-tactile w-[58px] h-[72px] rounded-[6px] overflow-hidden border p-1 flex items-center justify-center bg-white transition-colors ${
                        isCurrent ? 'border-[#1C1D1D]' : 'border-[#E8E8E1] hover:border-neutral-400'
                      }`}
                    >
                      {isCurrent ? (
                        <img
                          src={product.images[0]}
                          alt={sw.name}
                          width={100}
                          height={128}
                          className="w-full h-full object-cover object-top rounded-[3px]"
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

            {/* Size Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] uppercase tracking-[0.18em] text-neutral-500">
                  Size: <strong className="text-[#141413] font-medium">{selectedSize}</strong>
                </span>
                <button
                  type="button"
                  onClick={() => setOpenAccordion('sizeguide')}
                  className="text-[11px] underline underline-offset-4 text-[#7C94B4] hover:text-[#321004] cursor-pointer"
                >
                  Size guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const isOos = product.outOfStockSizes?.includes(size);
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={isOos}
                      onClick={() => setSelectedSize(size)}
                      className={`btn-tactile tabular-nums min-w-[56px] h-[38px] px-3 text-[12px] rounded-[4px] border transition-colors ${
                        isOos
                          ? 'border-[#F2F1EC] text-neutral-300 line-through cursor-not-allowed bg-[#FAF9F7]'
                          : isSelected
                          ? 'border-[#1C1D1D] text-white font-medium cursor-pointer bg-[#1C1D1D]'
                          : 'border-[#E8E8E1] text-[#1C1D1D] font-light hover:border-[#7C94B4] cursor-pointer bg-white'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity Stepper + Add to Bag */}
            <div className="mt-5 flex items-center gap-3">
              <div className="inline-flex items-center h-[46px] border border-[#E8E8E1] rounded-[3px] bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="btn-tactile px-3 h-full hover:bg-[#FAF9F7] cursor-pointer"
                >
                  <Minus size={14} />
                </button>
                <span className="tabular-nums w-9 text-center text-[13px] font-medium">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="btn-tactile px-3 h-full hover:bg-[#FAF9F7] cursor-pointer"
                >
                  <Plus size={14} />
                </button>
              </div>

              <button
                ref={mainCtaRef}
                type="button"
                onClick={handleAddToCart}
                className="btn-tactile flex-1 h-[46px] inline-flex items-center justify-center gap-2 text-[12px] font-semibold uppercase tracking-[0.24em] text-white rounded-[3px] hover:opacity-92 cursor-pointer"
                style={{ backgroundColor: '#7C94B4' }}
              >
                {added ? (
                  <>
                    <Check size={15} strokeWidth={2} />
                    <span>ADDED TO BAG</span>
                  </>
                ) : (
                  <span>ADD TO BAG</span>
                )}
              </button>
            </div>

            {/* Product Description */}
            <p className="mt-6 pb-6 border-b border-[#E8E8E1] text-[13.5px] font-light text-[#1C1D1D] leading-[1.68]">
              {product.description}
            </p>

            {/* Clean Collapsible Accordions (Zero Certification Tabs) */}
            <div className="divide-y divide-[#E8E8E1] border-b border-[#E8E8E1]">
              {accordions.map((acc) => {
                const isOpen = openAccordion === acc.key;
                return (
                  <div key={acc.key}>
                    <button
                      type="button"
                      onClick={() => setOpenAccordion(isOpen ? null : acc.key)}
                      aria-expanded={isOpen}
                      className="w-full py-4 flex items-center justify-between text-left cursor-pointer"
                    >
                      <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-[#1C1D1D]">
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
                    <div
                      className="grid transition-[grid-template-rows,opacity] duration-200 ease-out"
                      style={{
                        gridTemplateRows: isOpen ? '1fr' : '0fr',
                        opacity: isOpen ? 1 : 0,
                      }}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-4 text-[13px] font-light text-neutral-700 leading-relaxed">
                          {acc.content}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Mobile Add-to-Bag Conversion Bar */}
      {showStickyBar && (
        <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 bg-white border-t border-[#E8E8E1] px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-8px_24px_-12px_rgba(0,0,0,0.14)]">
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-[#141413] truncate">{product.title}</p>
            <p className="tabular-nums text-[12px] text-neutral-600">
              {formatPrice(product.price * quantity)} · Size {selectedSize}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            className="btn-tactile shrink-0 px-5 h-[40px] text-[11px] font-semibold uppercase tracking-[0.2em] text-white rounded-[3px] cursor-pointer"
            style={{ backgroundColor: '#7C94B4' }}
          >
            {added ? 'Added ✓' : 'Add to Bag'}
          </button>
        </div>
      )}

      {/* You May Also Like */}
      <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-14 border-t border-[#E8E8E1]">
        <h2 className="text-center text-[17px] font-medium uppercase tracking-[0.16em] text-[#141413] mb-10">
          You may also like
        </h2>
        <ProductGrid products={relatedProducts.slice(0, 5)} columns={5} />
      </section>

      {/* Recently Viewed */}
      {recentProducts.length > 0 && (
        <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pb-16 pt-8 border-t border-[#E8E8E1]">
          <h2 className="text-center text-[17px] font-medium uppercase tracking-[0.16em] text-[#141413] mb-10">
            Recently viewed
          </h2>
          <ProductGrid products={recentProducts} columns={5} />
        </section>
      )}
    </div>
  );
}
