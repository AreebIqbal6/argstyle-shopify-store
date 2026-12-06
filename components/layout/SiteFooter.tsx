'use client';

import React, { useActionState } from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import { FOOTER_COLUMNS } from '@/lib/data/navigation';
import { submitNewsletterAction } from '@/app/actions';

const PAKISTAN_PAYMENT_METHODS = [
  'Cash on Delivery',
  'JazzCash',
  'Easypaisa',
  'Visa',
  'Mastercard',
  'Raast / Bank Transfer',
];

export function SiteFooter() {
  const [newsletterState, formAction, isPending] = useActionState(submitNewsletterAction, null);

  return (
    <footer
      className="w-full text-white pt-[60px] pb-12"
      style={{ backgroundColor: '#7C94B4' }}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* 5-Column Storefront Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Col 1: Shop */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-white mb-5">
              {FOOTER_COLUMNS.information.title}
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_COLUMNS.information.links.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[13px] font-light text-white/95 hover:underline underline-offset-4 transition-opacity"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 2: ARG Style */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-white mb-5">
              {FOOTER_COLUMNS.aboutUs.title}
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_COLUMNS.aboutUs.links.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[13px] font-light text-white/95 hover:underline underline-offset-4 transition-opacity"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Customer Care */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-white mb-5">
              {FOOTER_COLUMNS.customerService.title}
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_COLUMNS.customerService.links.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[13px] font-light text-white/95 hover:underline underline-offset-4 transition-opacity"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Newsletter + Social Icons */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-white mb-5">
              SIGN UP TO OUR NEWSLETTER
            </h3>
            <p className="text-[13px] font-light text-white/95 leading-relaxed mb-5">
              Subscribe for new Pakistan drops, seasonal offers, and exclusive member deals.
            </p>

            <form action={formAction} className="relative border-b border-white/85 pb-2 mb-3">
              <div className="flex items-center gap-2">
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="Enter your email"
                  aria-label="Enter your email"
                  className="w-full bg-transparent text-[13px] font-light text-white placeholder:text-white/75 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={isPending}
                  aria-label="Subscribe"
                  className="p-1 text-white hover:opacity-75 transition-opacity cursor-pointer"
                >
                  <Mail size={18} strokeWidth={1.5} />
                </button>
              </div>
            </form>

            {newsletterState?.success && (
              <p className="text-[12px] text-white bg-white/15 px-3 py-2 rounded-[3px] mb-4">
                {newsletterState.message}
              </p>
            )}
            {newsletterState?.error && (
              <p className="text-[12px] text-white bg-black/20 px-3 py-2 rounded-[3px] mb-4">
                {newsletterState.error}
              </p>
            )}

            <div className="flex items-center gap-4 mt-5 text-white">
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:opacity-75 transition-opacity"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:opacity-75 transition-opacity"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="hover:opacity-75 transition-opacity"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 5: Brand Bio (Pakistan Only) */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-white mb-5">
              ARG STYLE PAKISTAN
            </h3>
            <p className="text-[13px] font-light text-white/95 leading-relaxed mb-4">
              Contemporary everyday clothing and footwear for men, women, and youth.
            </p>
            <p className="text-[13px] font-light text-white/90 leading-relaxed">
              Nationwide Delivery Across Pakistan
              <br />
              TCS · Leopards · PostEx
              <br />
              +92 314 591 0161
              <br />
              support@argstyle.com
            </p>
          </div>
        </div>

        {/* Bottom Pakistan-Only Store Badge + Pakistani Payment Methods */}
        <div className="mt-14 pt-8 border-t border-white/20 flex flex-col items-center gap-5">
          <div className="inline-flex items-center gap-2 px-4 py-2 text-[12px] font-normal text-white border border-white/40 rounded-[3px]">
            <span>🇵🇰</span>
            <span>Pakistan (PKR · Rs.)</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {PAKISTAN_PAYMENT_METHODS.map((pm) => (
              <span
                key={pm}
                className="inline-flex items-center justify-center px-3 py-1.5 h-[26px] rounded-[3px] bg-white text-[#1C1D1D] text-[10px] font-semibold tracking-tight shadow-xs"
              >
                {pm}
              </span>
            ))}
          </div>

          <p className="text-[11px] font-light text-white/85">
            © {new Date().getFullYear()} ARG Style Pakistan. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
