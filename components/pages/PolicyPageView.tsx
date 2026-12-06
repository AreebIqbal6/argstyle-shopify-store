import React from 'react';
import Link from 'next/link';
import type { PolicyPageData } from '@/lib/data/pages';

export function PolicyPageView({ policy }: { policy: PolicyPageData }) {
  return (
    <article className="max-w-[780px] mx-auto px-6 py-14 bg-white">
      <nav aria-label="Breadcrumb" className="text-[12px] font-light text-neutral-500 mb-3 text-center">
        <Link href="/" className="hover:underline">
          Home
        </Link>{' '}
        /
      </nav>
      <h1 className="text-[28px] sm:text-[32px] font-semibold uppercase tracking-[0.08em] text-black text-center">
        {policy.title}
      </h1>
      <p className="text-center text-[12px] font-light text-neutral-500 mt-2 mb-12">
        {policy.updatedAt}
      </p>

      <div className="space-y-9">
        {policy.sections.map((sec, idx) => (
          <section key={idx}>
            <h2 className="text-[16px] font-semibold uppercase tracking-[0.1em] text-black mb-3">
              {sec.heading}
            </h2>
            <div className="space-y-3 text-[14px] font-light text-[#1C1D1D] leading-[1.8]">
              {sec.paragraphs.map((p, pi) => (
                <p key={pi}>{p}</p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
