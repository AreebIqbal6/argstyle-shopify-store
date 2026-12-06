'use client';

import React, { useState, useActionState } from 'react';
import Link from 'next/link';
import { ChevronDown, CheckCircle2 } from 'lucide-react';
import type { EditorialPageData } from '@/lib/data/pages';
import { submitInquiryFormAction } from '@/app/actions';

export function EditorialPageView({ page }: { page: EditorialPageData }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formState, formAction, isPending] = useActionState(submitInquiryFormAction, null);

  return (
    <div className="w-full bg-white pb-20">
      {page.heroImage ? (
        <section className="relative w-full h-[300px] sm:h-[380px] lg:h-[440px] overflow-hidden bg-[#D8D3CC]">
          <img
            src={page.heroImage}
            alt={page.heroTitle}
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-black/35 flex flex-col items-center justify-center text-center px-6">
            <h1 className="text-[26px] sm:text-[36px] font-semibold uppercase tracking-[0.14em] text-white">
              {page.heroTitle}
            </h1>
            {page.heroSubtitle && (
              <p className="max-w-[680px] mt-3 text-[13px] sm:text-[15px] font-light tracking-[0.06em] text-white/95">
                {page.heroSubtitle}
              </p>
            )}
          </div>
        </section>
      ) : (
        <section className="max-w-[920px] mx-auto px-6 pt-12 pb-6 text-center">
          <nav aria-label="Breadcrumb" className="text-[12px] font-light text-neutral-500 mb-3">
            <Link href="/" className="hover:underline">
              Home
            </Link>{' '}
            /
          </nav>
          <h1 className="text-[26px] sm:text-[32px] font-semibold uppercase tracking-[0.1em] text-black">
            {page.heroTitle}
          </h1>
          {page.heroSubtitle && (
            <p className="mt-3 text-[14px] font-light text-neutral-600">{page.heroSubtitle}</p>
          )}
        </section>
      )}

      {page.intro && (
        <div className="max-w-[820px] mx-auto px-6 pt-12 text-center">
          <p className="text-[18px] sm:text-[21px] font-light text-[#1C1D1D] leading-relaxed">
            {page.intro}
          </p>
        </div>
      )}

      {page.sections.length > 0 && (
        <div className="max-w-[1100px] mx-auto px-6 py-12 space-y-14">
          {page.sections.map((sec, idx) =>
            sec.image ? (
              <div
                key={idx}
                id={sec.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-14 items-center"
              >
                <div className={sec.imageSide === 'left' ? 'md:order-2' : ''}>
                  <h2 className="text-[20px] sm:text-[24px] font-semibold uppercase tracking-[0.1em] text-black mb-4">
                    {sec.heading}
                  </h2>
                  <div className="space-y-4 text-[14px] font-light text-[#1C1D1D] leading-[1.75]">
                    {sec.paragraphs.map((p, pi) => (
                      <p key={pi}>{p}</p>
                    ))}
                  </div>
                </div>
                <div
                  className={`aspect-[4/3] overflow-hidden rounded-[6px] bg-[#F2F2F2] ${
                    sec.imageSide === 'left' ? 'md:order-1' : ''
                  }`}
                >
                  <img
                    src={sec.image}
                    alt={sec.heading}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            ) : (
              <div
                key={idx}
                id={sec.heading.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                className="max-w-[780px] mx-auto"
              >
                <h2 className="text-[18px] sm:text-[22px] font-semibold uppercase tracking-[0.1em] text-black mb-3">
                  {sec.heading}
                </h2>
                <div className="space-y-3.5 text-[14px] font-light text-[#1C1D1D] leading-[1.8]">
                  {sec.paragraphs.map((p, pi) => (
                    <p key={pi}>{p}</p>
                  ))}
                  {sec.bullets && (
                    <ul className="list-disc pl-5 space-y-2 pt-1">
                      {sec.bullets.map((b, bi) => (
                        <li key={bi}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )
          )}
        </div>
      )}

      {page.faqItems && page.faqItems.length > 0 && (
        <section className="max-w-[820px] mx-auto px-6 py-12">
          <div className="divide-y divide-[#E8E8E1] border-t border-b border-[#E8E8E1]">
            {page.faqItems.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <div>
                      <span className="block text-[10px] font-medium uppercase tracking-[0.2em] text-[#7C94B4] mb-1">
                        {item.category}
                      </span>
                      <span className="text-[15px] font-medium text-black">{item.question}</span>
                    </div>
                    <ChevronDown
                      size={18}
                      strokeWidth={1.5}
                      className={`shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="pb-5 text-[14px] font-light text-neutral-700 leading-[1.75]">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {page.formType && (
        <section className="max-w-[680px] mx-auto px-6 pt-4 pb-8">
          <div className="border border-[#E8E8E1] rounded-[4px] p-6 sm:p-10 bg-[#FAFAFA]">
            <h2 className="text-[18px] font-semibold uppercase tracking-[0.16em] text-black mb-6 text-center">
              {page.formType === 'wholesale' ? 'RETAIL PARTNER APPLICATION' : 'SEND US A MESSAGE'}
            </h2>

            {formState?.success ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 size={38} className="mx-auto text-[#2E7D4B]" strokeWidth={1.5} />
                <p className="text-[14px] font-light text-black leading-relaxed">
                  {formState.message}
                </p>
              </div>
            ) : (
              <form action={formAction} className="space-y-4">
                <input type="hidden" name="formType" value={page.formType} />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
                      {page.formType === 'wholesale' ? 'Contact Name *' : 'Name *'}
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      className="w-full h-[44px] px-3.5 bg-white border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      className="w-full h-[44px] px-3.5 bg-white border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                    />
                  </div>
                </div>

                {page.formType === 'wholesale' && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
                        Store / Company Name *
                      </label>
                      <input
                        type="text"
                        name="company"
                        required
                        className="w-full h-[44px] px-3.5 bg-white border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
                        City in Pakistan
                      </label>
                      <input
                        type="text"
                        name="city"
                        placeholder="e.g. Lahore, Karachi, Islamabad"
                        className="w-full h-[44px] px-3.5 bg-white border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.18em] text-neutral-700 mb-1.5">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    className="w-full p-3.5 bg-white border border-[#E8E8E1] rounded-[3px] text-[13px] focus:outline-none focus:border-[#7C94B4]"
                  />
                </div>

                {formState?.error && (
                  <p className="text-[12px] text-[#C20000]">{formState.error}</p>
                )}

                <button
                  type="submit"
                  disabled={isPending}
                  className="w-full h-[46px] text-[12px] font-semibold uppercase tracking-[0.25em] text-white rounded-[3px] hover:opacity-90 transition-opacity cursor-pointer"
                  style={{ backgroundColor: '#7C94B4' }}
                >
                  {isPending ? 'SENDING...' : 'SEND MESSAGE'}
                </button>
              </form>
            )}
          </div>
        </section>
      )}
    </div>
  );
}
