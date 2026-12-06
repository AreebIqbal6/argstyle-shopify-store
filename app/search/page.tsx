'use client';

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { useStore } from '@/lib/context/store-context';
import { ProductGrid } from '@/components/product/ProductGrid';

function SearchContent() {
  const searchParams = useSearchParams();
  const initialQ = searchParams.get('q') || '';
  const [query, setQuery] = useState(initialQ);
  const { allProducts } = useStore();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allProducts;
    return allProducts.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.productType.toLowerCase().includes(q) ||
        p.material.toLowerCase().includes(q) ||
        p.colorName.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q))
    );
  }, [query, allProducts]);

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-14 bg-white">
      <div className="max-w-[640px] mx-auto text-center mb-12">
        <nav aria-label="Breadcrumb" className="text-[12px] font-light text-neutral-500 mb-2">
          <Link href="/" className="hover:underline">
            Home
          </Link>{' '}
          /
        </nav>
        <h1 className="text-[28px] font-semibold uppercase tracking-[0.08em] text-black mb-6">
          Search
        </h1>

        <div className="relative flex items-center border border-[#E8E8E1] rounded-[3px] focus-within:border-[#7C94B4]">
          <Search size={18} strokeWidth={1.5} className="ml-4 text-neutral-400 shrink-0" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search our store..."
            aria-label="Search products"
            className="w-full h-[46px] px-3 text-[14px] font-light text-black focus:outline-none"
          />
        </div>
        <p className="text-[12px] font-light text-neutral-500 mt-3">
          {results.length} {results.length === 1 ? 'result' : 'results'}
          {query.trim() ? ` for "${query.trim()}"` : ' across our catalog'}
        </p>
      </div>

      {results.length === 0 ? (
        <div className="py-12 text-center">
          <p className="text-[14px] font-light text-neutral-600 mb-5">
            No items matched your search. Try searching for &ldquo;denim&rdquo;, &ldquo;quilted&rdquo;,
            &ldquo;boots&rdquo;, or &ldquo;baby lift&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => setQuery('')}
            className="px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.2em] text-white rounded-[3px] cursor-pointer"
            style={{ backgroundColor: '#7C94B4' }}
          >
            Show All Products
          </button>
        </div>
      ) : (
        <ProductGrid products={results} columns={4} />
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="py-24 text-center text-[13px]">Loading search...</div>}>
      <SearchContent />
    </Suspense>
  );
}
