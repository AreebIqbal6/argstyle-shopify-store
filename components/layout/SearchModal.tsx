'use client';

import React, { useState, useMemo, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X } from 'lucide-react';
import { useStore } from '@/lib/context/store-context';

const QUICK_TERMS = ['Organic Cotton', 'Baby Lift', 'Denim', 'Knitwear', 'Boots'];
const EASE_OUT_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function SearchModal() {
  const { isSearchOpen, closeSearch, allProducts, formatPrice } = useStore();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (!isSearchOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSearch();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isSearchOpen, closeSearch]);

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
      .slice(0, 5);
  }, [query, allProducts]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    closeSearch();
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={closeSearch}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search ARG Style catalog"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
            className="relative z-10 w-full bg-white border-b border-[#E8E8E1] shadow-2xl max-h-[88vh] overflow-y-auto"
          >
            <div className="max-w-[1160px] mx-auto px-5 sm:px-6 py-7">
              <form
                onSubmit={handleSubmit}
                className="flex items-center gap-3.5 border-b border-[#1C1D1D] pb-3"
              >
                <Search size={19} strokeWidth={1.5} className="text-neutral-500 shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search organic cotton, denim, boots, baby lift..."
                  className="w-full text-[15px] sm:text-[16px] font-light text-black placeholder:text-neutral-400 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-[11px] uppercase tracking-[0.14em] text-neutral-400 hover:text-black cursor-pointer"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Close search"
                  className="btn-tactile p-1.5 text-neutral-600 hover:text-black cursor-pointer"
                >
                  <X size={19} strokeWidth={1.5} />
                </button>
              </form>

              {/* Quick Suggestion Chips */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-[10.5px] uppercase tracking-[0.18em] text-neutral-400 mr-1">
                  Popular:
                </span>
                {QUICK_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="btn-tactile px-3 py-1 rounded-full text-[11.5px] font-light border border-[#E8E8E1] bg-[#FAF9F7] text-[#321004] hover:border-[#7C94B4] hover:text-[#7C94B4] cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-neutral-500">
                    {query.trim() ? `Matching products (${matches.length})` : 'Curated Highlights'}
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
                        <div className="aspect-[2/3] rounded-[4px] bg-[#FAF9F7] overflow-hidden mb-2">
                          <img
                            src={p.images[0]}
                            alt={p.title}
                            width={320}
                            height={480}
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        </div>
                        <p className="text-[12px] font-light text-black line-clamp-2 leading-snug">
                          {p.title}
                        </p>
                        <p className="tabular-nums text-[11.5px] font-normal text-[#1C1D1D] mt-1">
                          {formatPrice(p.price)}
                        </p>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
