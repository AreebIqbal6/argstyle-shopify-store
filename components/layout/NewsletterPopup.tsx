'use client';

import React, { useActionState } from 'react';
import { X } from 'lucide-react';
import { useStore } from '@/lib/context/store-context';
import { submitNewsletterAction } from '@/app/actions';

export function NewsletterPopup() {
  const {
    isNewsletterOpen,
    openNewsletter,
    closeNewsletter,
    showNewsletterPill,
    dismissNewsletterPill,
  } = useStore();
  const [state, formAction, isPending] = useActionState(submitNewsletterAction, null);

  return (
    <>
      {/* Bottom-left Floating "GET 10% OFF!" Pill (Exact Copenhagen Colors Teaser) */}
      {showNewsletterPill && !isNewsletterOpen && (
        <div className="fixed bottom-4 left-4 z-30 flex items-center">
          <button
            type="button"
            onClick={openNewsletter}
            className="bg-white text-black text-[12px] font-bold uppercase tracking-[0.08em] px-5 py-3 shadow-[0_4px_20px_rgba(0,0,0,0.12)] border border-[#E8E8E1] hover:bg-[#FAFAFA] transition-colors cursor-pointer"
          >
            GET 10% OFF!
          </button>
          <button
            type="button"
            onClick={dismissNewsletterPill}
            aria-label="Dismiss offer"
            className="-ml-2 -mt-9 w-5 h-5 rounded-full bg-black text-white flex items-center justify-center shadow-sm hover:opacity-80 cursor-pointer"
          >
            <X size={11} strokeWidth={2.5} />
          </button>
        </div>
      )}

      {/* Exact Split-Image Copenhagen Colors Newsletter Modal */}
      {isNewsletterOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/55" onClick={closeNewsletter} />
          <div
            role="dialog"
            aria-label="Newsletter signup"
            className="relative z-10 w-full max-w-[780px] bg-white rounded-[8px] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
          >
            <button
              type="button"
              onClick={closeNewsletter}
              aria-label="Close modal"
              className="absolute top-3.5 right-3.5 z-20 w-7 h-7 rounded-full border border-[#7C94B4] text-[#7C94B4] bg-white flex items-center justify-center hover:bg-[#7C94B4] hover:text-white transition-colors cursor-pointer"
            >
              <X size={14} strokeWidth={2} />
            </button>

            {/* Left Editorial Photo */}
            <div className="hidden md:block relative min-h-[420px] bg-[#F2F2F2]">
              <img
                src="/catalog/hero-2.jpg"
                alt="ARG Style Collection"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Form */}
            <div className="px-8 py-12 flex flex-col justify-center text-center">
              <h2 className="text-[20px] font-semibold text-black leading-snug">
                Sign up for our newsletter and
                <span className="block font-serif italic font-normal mt-0.5">
                  get 10% off on your first order.
                </span>
              </h2>
              <p className="text-[13px] font-light text-neutral-700 mt-3 mb-7">
                Receive news, stock updates and unique offers.
              </p>

              {state?.success ? (
                <div className="p-4 rounded-[3px] bg-[#D8E4D4] text-[#1C1D1D] text-[13px] leading-relaxed">
                  {state.message}
                </div>
              ) : (
                <form action={formAction} className="space-y-3 text-left">
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Email"
                    className="w-full h-[44px] px-3.5 text-[13px] border border-[#E8E8E1] rounded-[3px] focus:outline-none focus:border-[#7C94B4]"
                  />
                  {state?.error && (
                    <p className="text-[12px] text-[#C20000]">{state.error}</p>
                  )}
                  <button
                    type="submit"
                    disabled={isPending}
                    className="w-full h-[44px] text-[12px] font-semibold uppercase tracking-[0.22em] text-white rounded-[3px] hover:opacity-90 transition-opacity cursor-pointer"
                    style={{ backgroundColor: '#7C94B4' }}
                  >
                    {isPending ? 'SIGNING UP...' : 'SIGN ME UP'}
                  </button>
                  <button
                    type="button"
                    onClick={closeNewsletter}
                    className="w-full h-[44px] text-[12px] font-normal text-[#1C1D1D] bg-[#F2F2F2] hover:bg-[#E8E8E1] rounded-[3px] transition-colors cursor-pointer"
                  >
                    No, Thank You.
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
