import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="max-w-[680px] mx-auto px-6 py-28 text-center">
      <p className="text-[12px] font-light uppercase tracking-[0.28em] text-[#7C94B4] mb-3">
        404 — Page Not Found
      </p>
      <h1 className="text-[28px] sm:text-[34px] font-semibold uppercase tracking-[0.08em] text-black mb-4">
        This page could not be found
      </h1>
      <p className="text-[14px] font-light text-neutral-600 mb-8">
        The link you followed may have moved or the seasonal item may be archived. Explore our latest
        organic collection below.
      </p>
      <Link
        href="/collections/autumn-winter-26"
        className="inline-block px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.24em] text-white rounded-[3px] hover:opacity-90 transition-opacity"
        style={{ backgroundColor: '#7C94B4' }}
      >
        Explore New Collection
      </Link>
    </div>
  );
}
