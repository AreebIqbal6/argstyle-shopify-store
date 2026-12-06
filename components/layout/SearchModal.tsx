'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search, X } from 'lucide-react';
import { useStore } from '@/lib/context/store-context';

export function SearchModal() {
  const { isSearchOpen, closeSearch, allProducts, formatPrice } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [isSearchOpen]);

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allProducts.slice(0, 5);
    return allProducts
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.productType.toLowerCase().includes(q) ||
          p.material.toLowerCase().includes(q) ||
          p.colorName.toLowerCase().includes(q)
      )
      .slice(0, 6);
  }, [query, allProducts]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeSearch();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <div className="fixed inset-0 z-50">
      <div className="fixed inset-0 bg-black/50" onClick={closeSearch} />
      <div className="relative z-10 w-full bg-white border-b border-[#E8E8E1] shadow-xl">
        <div className="max-w-[1160px] mx-auto px-6 py-7">
          <form onSubmit={handleSubmit} className="flex items-center gap-4 border-b border-[#1C1D1D] pb-3">
            <Search size={20} strokeWidth={1.5} className="text-neutral-500 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search organic cotton, denim, boots, baby lift..."
              className="w-full text-[16px] font-light text-black placeholder:text-neutral-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={closeSearch}
              aria-label="Close search"
              className="p-1.5 text-neutral-600 hover:text-black cursor-pointer"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </form>

          <div className="mt-6">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[11px] font-medium uppercase tracking-[0.22em] text-neutral-500">
                {query.trim() ? `Matching products (${matches.length})` : 'Popular Picks'}
              </span>
              {query.trim() && (
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="text-[12px] underline underline-offset-4 text-[#7C94B4] cursor-pointer"
                >
                  View all results
                </button>
              )}
            </div>

            {matches.length === 0 ? (
              <p className="py-6 text-[13px] text-neutral-500">
                No products found matching &ldquo;{query}&rdquo;.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {matches.map((p) => (
                  <Link
                    key={p.handle}
                    href={`/products/${p.handle}`}
                    onClick={closeSearch}
                    className="group text-center"
                  >
                    <div className="aspect-[2/3] bg-[#FAFAFA] overflow-hidden mb-2">
                      <img
                        src={p.images[0]}
                        alt={p.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <p className="text-[12px] font-light text-black line-clamp-2 leading-snug">
                      {p.title}
                    </p>
                    <p className="text-[11px] font-light text-[#1C1D1D] mt-1">
                      {formatPrice(p.price)}
                    </p>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
