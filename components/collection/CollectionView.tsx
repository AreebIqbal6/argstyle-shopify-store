'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ChevronDown, SlidersHorizontal, X } from 'lucide-react';
import type { CollectionMeta, Product } from '@/lib/types';
import { ProductGrid } from '@/components/product/ProductGrid';

type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'title-asc';

export function CollectionView({
  collection,
  products,
}: {
  collection: CollectionMeta;
  products: Product[];
}) {
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState<number>(15000);
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    color: false,
    size: false,
    type: false,
    price: false,
  });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const availableColors = useMemo(
    () => Array.from(new Set(products.map((p) => p.colorName))).sort(),
    [products]
  );
  const availableSizes = useMemo(
    () => Array.from(new Set(products.flatMap((p) => p.sizes))),
    [products]
  );
  const availableTypes = useMemo(
    () => Array.from(new Set(products.map((p) => p.productType))).sort(),
    [products]
  );

  const filteredProducts = useMemo(() => {
    let list = products.filter((p) => {
      if (selectedColors.length > 0 && !selectedColors.includes(p.colorName)) return false;
      if (selectedSizes.length > 0 && !p.sizes.some((s) => selectedSizes.includes(s))) return false;
      if (selectedTypes.length > 0 && !selectedTypes.includes(p.productType)) return false;
      if (p.price > maxPrice) return false;
      return true;
    });

    if (sortBy === 'price-asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') list = [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'title-asc') list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [products, selectedColors, selectedSizes, selectedTypes, maxPrice, sortBy]);

  const toggleItem = (
    val: string,
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter((prev) => (prev.includes(val) ? prev.filter((x) => x !== val) : [...prev, val]));
  };

  const hasFilters =
    selectedColors.length > 0 ||
    selectedSizes.length > 0 ||
    selectedTypes.length > 0 ||
    maxPrice < 15000;

  const clearAllFilters = () => {
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedTypes([]);
    setMaxPrice(15000);
  };

  const renderFilterSidebar = () => (
    <div className="divide-y divide-[#E8E8E1]">
      {/* COLOR */}
      <div className="py-4">
        <button
          type="button"
          onClick={() => setOpenGroups((g) => ({ ...g, color: !g.color }))}
          className="w-full flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.24em] text-[#1C1D1D] cursor-pointer"
        >
          <span>COLOR</span>
          <ChevronDown
            size={15}
            className={`transition-transform ${openGroups.color ? 'rotate-180' : ''}`}
          />
        </button>
        {openGroups.color && (
          <div className="mt-3 space-y-2 max-h-52 overflow-y-auto pr-1">
            {availableColors.map((color) => (
              <label key={color} className="flex items-center gap-2.5 text-[12px] font-light cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedColors.includes(color)}
                  onChange={() => toggleItem(color, setSelectedColors)}
                  className="accent-[#7C94B4]"
                />
                <span>{color}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* SIZE */}
      <div className="py-4">
        <button
          type="button"
          onClick={() => setOpenGroups((g) => ({ ...g, size: !g.size }))}
          className="w-full flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.24em] text-[#1C1D1D] cursor-pointer"
        >
          <span>SIZE</span>
          <ChevronDown
            size={15}
            className={`transition-transform ${openGroups.size ? 'rotate-180' : ''}`}
          />
        </button>
        {openGroups.size && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {availableSizes.map((size) => {
              const active = selectedSizes.includes(size);
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => toggleItem(size, setSelectedSizes)}
                  className={`px-2.5 py-1 text-[11px] border rounded-[3px] cursor-pointer transition-colors ${
                    active
                      ? 'border-[#7C94B4] bg-[#7C94B4] text-white'
                      : 'border-[#E8E8E1] text-[#1C1D1D] hover:border-neutral-400'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* PRODUCT TYPE */}
      <div className="py-4">
        <button
          type="button"
          onClick={() => setOpenGroups((g) => ({ ...g, type: !g.type }))}
          className="w-full flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.24em] text-[#1C1D1D] cursor-pointer"
        >
          <span>PRODUCT TYPE</span>
          <ChevronDown
            size={15}
            className={`transition-transform ${openGroups.type ? 'rotate-180' : ''}`}
          />
        </button>
        {openGroups.type && (
          <div className="mt-3 space-y-2">
            {availableTypes.map((type) => (
              <label key={type} className="flex items-center gap-2.5 text-[12px] font-light cursor-pointer">
                <input
                  type="checkbox"
                  checked={selectedTypes.includes(type)}
                  onChange={() => toggleItem(type, setSelectedTypes)}
                  className="accent-[#7C94B4]"
                />
                <span>{type}</span>
              </label>
            ))}
          </div>
        )}
      </div>

      {/* PRICE */}
      <div className="py-4">
        <button
          type="button"
          onClick={() => setOpenGroups((g) => ({ ...g, price: !g.price }))}
          className="w-full flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.24em] text-[#1C1D1D] cursor-pointer"
        >
          <span>PRICE</span>
          <ChevronDown
            size={15}
            className={`transition-transform ${openGroups.price ? 'rotate-180' : ''}`}
          />
        </button>
        {openGroups.price && (
          <div className="mt-4 space-y-2">
            <input
              type="range"
              min={1000}
              max={15000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#7C94B4]"
            />
            <div className="flex justify-between text-[11px] text-neutral-600 tabular-nums">
              <span>Rs. 1,000</span>
              <span>Up to Rs. {maxPrice.toLocaleString('en-PK')}</span>
            </div>
          </div>
        )}
      </div>

      {hasFilters && (
        <div className="pt-4">
          <button
            type="button"
            onClick={clearAllFilters}
            className="text-[12px] underline underline-offset-4 text-[#7C94B4] hover:text-black cursor-pointer"
          >
            Clear all filters
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="w-full bg-white pb-20">
      {/* Centered Collection Header */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-10 pb-8 text-center">
        <nav aria-label="Breadcrumb" className="text-[12px] font-light text-neutral-600 mb-2">
          <Link href="/" className="hover:underline">
            Home
          </Link>{' '}
          /
        </nav>
        <h1 className="text-[24px] sm:text-[28px] font-semibold uppercase tracking-[0.06em] text-black">
          {collection.title}
        </h1>
        {collection.description && (
          <p className="max-w-[640px] mx-auto mt-2.5 text-[13px] font-light text-neutral-600 leading-relaxed">
            {collection.description}
          </p>
        )}
      </div>

      {/* Main Layout: Left Sidebar Filters + Right Sort/Grid */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        {/* Desktop Sidebar */}
        <aside className="hidden lg:block lg:col-span-2">{renderFilterSidebar()}</aside>

        {/* Right Products Area */}
        <div className="lg:col-span-10">
          {/* Toolbar */}
          <div className="flex items-center justify-between gap-4 mb-7">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileFilterOpen(true)}
                className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 border border-[#E8E8E1] rounded-[3px] text-[12px] uppercase tracking-[0.14em]"
              >
                <SlidersHorizontal size={14} />
                <span>Filter</span>
              </button>
              <span className="tabular-nums text-[13px] font-light text-[#1C1D1D]">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </span>
            </div>

            <div className="relative">
              <select
                aria-label="Sort products"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortKey)}
                className="h-[42px] pl-4 pr-10 border border-[#E8E8E1] bg-white text-[13px] font-light text-black rounded-[3px] focus:outline-none focus:border-[#7C94B4] cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price, low to high</option>
                <option value="price-desc">Price, high to low</option>
                <option value="title-asc">Alphabetically, A–Z</option>
              </select>
            </div>
          </div>

          {/* Active Filter Pills Strip */}
          {hasFilters && (
            <div className="flex flex-wrap items-center gap-2 mb-6">
              {selectedColors.map((c) => (
                <button
                  key={`c-${c}`}
                  type="button"
                  onClick={() => toggleItem(c, setSelectedColors)}
                  className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] bg-[#FAF9F7] border border-[#E8E8E1] text-[#1C1D1D] hover:border-[#7C94B4] cursor-pointer"
                >
                  <span>Color: {c}</span>
                  <X size={11} />
                </button>
              ))}
              {selectedSizes.map((s) => (
                <button
                  key={`s-${s}`}
                  type="button"
                  onClick={() => toggleItem(s, setSelectedSizes)}
                  className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] bg-[#FAF9F7] border border-[#E8E8E1] text-[#1C1D1D] hover:border-[#7C94B4] cursor-pointer"
                >
                  <span>Size: {s}</span>
                  <X size={11} />
                </button>
              ))}
              {selectedTypes.map((t) => (
                <button
                  key={`t-${t}`}
                  type="button"
                  onClick={() => toggleItem(t, setSelectedTypes)}
                  className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] bg-[#FAF9F7] border border-[#E8E8E1] text-[#1C1D1D] hover:border-[#7C94B4] cursor-pointer"
                >
                  <span>{t}</span>
                  <X size={11} />
                </button>
              ))}
              {maxPrice < 15000 && (
                <button
                  type="button"
                  onClick={() => setMaxPrice(15000)}
                  className="btn-tactile inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] bg-[#FAF9F7] border border-[#E8E8E1] text-[#1C1D1D] hover:border-[#7C94B4] cursor-pointer"
                >
                  <span>Under Rs. {maxPrice.toLocaleString('en-PK')}</span>
                  <X size={11} />
                </button>
              )}
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-[11px] underline underline-offset-4 text-[#7C94B4] hover:text-black ml-1 cursor-pointer"
              >
                Clear all
              </button>
            </div>
          )}

          {filteredProducts.length === 0 ? (
            <div className="py-16 text-center border border-[#E8E8E1] rounded-[3px]">
              <p className="text-[14px] font-light text-neutral-600 mb-4">
                No products match your selected filters.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-white rounded-[3px] cursor-pointer"
                style={{ backgroundColor: '#7C94B4' }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <ProductGrid
              products={filteredProducts}
              columns={4}
              collectionHandle={collection.handle}
            />
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/50" onClick={() => setMobileFilterOpen(false)} />
          <div className="relative z-10 w-[85%] max-w-[340px] bg-white h-full overflow-y-auto p-6">
            <div className="flex items-center justify-between pb-4 border-b border-[#E8E8E1]">
              <span className="text-[13px] font-semibold uppercase tracking-[0.2em]">Filter</span>
              <button
                type="button"
                onClick={() => setMobileFilterOpen(false)}
                aria-label="Close filters"
              >
                <X size={20} />
              </button>
            </div>
            {renderFilterSidebar()}
          </div>
        </div>
      )}
    </div>
  );
}
