'use client';

import React, { useActionState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { X, Sparkles } from 'lucide-react';
import { useStore } from '@/lib/context/store-context';
import { submitNewsletterAction } from '@/app/actions';

const EASE_OUT_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];

export function NewsletterPopup() {
  const pathname = usePathname();
  const hideFloatingPill =
    pathname?.startsWith('/checkout') ||
    pathname?.startsWith('/admin') ||
    pathname?.startsWith('/account') ||
    pathname?.startsWith('/track-order');
  const {
    isNewsletterOpen,
    openNewsletter,
    closeNewsletter,
    showNewsletterPill,
    dismissNewsletterPill,
  } = useStore();
  const [state, formAction, isPending] = useActionState(submitNewsletterAction, null);

  useEffect(() => {
    if (!isNewsletterOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeNewsletter();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isNewsletterOpen, closeNewsletter]);

  return (
    <>
      {/* Refined Nordic Pill Teaser (Unobtrusive on desktop, tucked cleanly away on small mobile so it never overlaps cards) */}
      {showNewsletterPill && !isNewsletterOpen && !hideFloatingPill && (
        <div className="hidden sm:inline-flex fixed bottom-5 left-5 z-30 items-center rounded-full bg-white/96 backdrop-blur-md border border-[#E8E8E1] shadow-[0_10px_28px_-10px_rgba(28,29,29,0.2)] overflow-hidden">
          <button
            type="button"
            onClick={openNewsletter}
            className="btn-tactile inline-flex items-center gap-2 pl-4 pr-3 py-2.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#321004] hover:text-[#7C94B4] cursor-pointer"
          >
            <Sparkles size={13} strokeWidth={1.6} className="text-[#7C94B4]" aria-hidden="true" />
            <span>Get 10% Off</span>
          </button>
          <button
            type="button"
            onClick={dismissNewsletterPill}
            aria-label="Dismiss 10% offer"
            className="btn-tactile pr-3.5 pl-1.5 py-2.5 text-neutral-400 hover:text-black border-l border-[#E8E8E1] cursor-pointer"
          >
            <X size={13} strokeWidth={2} />
          </button>
        </div>
      )}

      {/* Split-Image Nordic Newsletter Modal */}
      <AnimatePresence>
        {isNewsletterOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
              onClick={closeNewsletter}
            />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Newsletter signup"
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
              className="relative z-10 w-full max-w-[780px] bg-white rounded-[8px] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
            >
              <button
                type="button"
                onClick={closeNewsletter}
                aria-label="Close modal"
                className="btn-tactile absolute top-3.5 right-3.5 z-20 w-7 h-7 rounded-full border border-[#7C94B4] text-[#7C94B4] bg-white flex items-center justify-center hover:bg-[#7C94B4] hover:text-white transition-colors cursor-pointer"
              >
                <X size={14} strokeWidth={2} />
              </button>

              {/* Left Editorial Photo */}
              <div className="hidden md:block relative min-h-[420px] bg-[#FAF9F7]">
                <img
                  src="/catalog/arg-men-sweatshirt.jpg"
                  alt="ARG Style Pakistan apparel collection"
                  width={780}
                  height={840}
                  className="w-full h-full object-cover object-top"
                />
              </div>

              {/* Right Form */}
              <div className="px-8 py-12 flex flex-col justify-center text-center">
                <h2 className="text-[20px] font-semibold text-[#141413] leading-snug">
                  Sign up for our newsletter and
                  <span className="block font-normal text-[#7C94B4] mt-1">
                    enjoy 10% off your first order
                  </span>
                </h2>
                <p className="text-[13px] font-light text-neutral-700 mt-3 mb-7">
                  Receive new arrival alerts, seasonal lookbooks, and subscriber-only offers across Pakistan.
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
                      placeholder="Email address"
                      aria-label="Email address"
                      className="w-full h-[44px] px-3.5 text-[13px] border border-[#E8E8E1] rounded-[3px] focus:outline-none focus:border-[#7C94B4]"
                    />
                    {state?.error && (
                      <p className="text-[12px] text-[#C20000]">{state.error}</p>
                    )}
                    <button
                      type="submit"
                      disabled={isPending}
                      className="btn-tactile w-full h-[44px] text-[12px] font-semibold uppercase tracking-[0.22em] text-white rounded-[3px] hover:opacity-92 cursor-pointer"
                      style={{ backgroundColor: '#7C94B4' }}
                    >
                      {isPending ? 'SIGNING UP...' : 'SIGN ME UP'}
                    </button>
                    <button
                      type="button"
                      onClick={closeNewsletter}
                      className="btn-tactile w-full h-[44px] text-[12px] font-normal text-[#1C1D1D] bg-[#FAF9F7] hover:bg-[#E8E8E1] rounded-[3px] transition-colors cursor-pointer"
                    >
                      No, Thank You
                    </button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
