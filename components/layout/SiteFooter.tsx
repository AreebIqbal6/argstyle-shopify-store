'use client';

import React, { useActionState, useState } from 'react';
import Link from 'next/link';
import { Mail, ChevronDown } from 'lucide-react';
import { FOOTER_COLUMNS, CURRENCIES } from '@/lib/data/navigation';
import { useStore } from '@/lib/context/store-context';
import { submitNewsletterAction } from '@/app/actions';

const PAYMENT_METHODS = [
  'AMEX',
  'Apple Pay',
  'Bancontact',
  'Diners',
  'G Pay',
  'iDEAL',
  'Klarna',
  'Mastercard',
  'Maestro',
  'Shop Pay',
  'UnionPay',
  'VISA',
];

export function SiteFooter() {
  const { currency, setCurrency } = useStore();
  const [countryOpen, setCountryOpen] = useState(false);
  const [newsletterState, formAction, isPending] = useActionState(submitNewsletterAction, null);

  return (
    <footer
      className="w-full text-white pt-[60px] pb-12"
      style={{ backgroundColor: '#7C94B4' }}
    >
      <div className="max-w-[1360px] mx-auto px-6 lg:px-10">
        {/* Exact 5-Column Copenhagen Colors Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Col 1: Information */}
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

          {/* Col 2: About Us */}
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

          {/* Col 3: Customer Service */}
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

          {/* Col 4: Sign Up To Our Newsletter + Social Icons */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-white mb-5">
              SIGN UP TO OUR NEWSLETTER
            </h3>
            <p className="text-[13px] font-light text-white/95 leading-relaxed mb-5">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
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

            {/* Social Icons Row */}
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
                href="https://www.pinterest.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="hover:opacity-75 transition-opacity"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.48 2 2 6.48 2 12c0 4.24 2.65 7.86 6.39 9.29-.09-.78-.17-1.98.04-2.83.18-.77 1.18-5.01 1.18-5.01s-.3-.6-.3-1.49c0-1.4.81-2.44 1.82-2.44.86 0 1.27.64 1.27 1.41 0 .86-.55 2.15-.83 3.34-.24 1 .5 1.81 1.48 1.81 1.78 0 3.14-1.88 3.14-4.59 0-2.4-1.72-4.08-4.18-4.08-2.85 0-4.52 2.14-4.52 4.35 0 .86.33 1.78.75 2.28.08.1.09.19.07.29-.08.31-.25 1-.28 1.14-.04.18-.15.22-.34.13-1.25-.58-2.03-2.41-2.03-3.88 0-3.16 2.3-6.06 6.63-6.06 3.48 0 6.18 2.48 6.18 5.79 0 3.46-2.18 6.24-5.21 6.24-1.02 0-1.97-.53-2.3-1.15l-.63 2.38c-.23.87-.84 1.97-1.25 2.64.94.29 1.94.45 2.98.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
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
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:opacity-75 transition-opacity"
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Col 5: Brand Bio */}
          <div>
            <h3 className="text-[11px] font-medium uppercase tracking-[0.25em] text-white mb-5">
              ARG STYLE
            </h3>
            <p className="text-[13px] font-light text-white/95 leading-relaxed mb-4">
              A colorful universe for a wonderful life
            </p>
            <p className="text-[13px] font-light text-white/90 leading-relaxed">
              ARG Style Organics
              <br />
              GOTS &amp; OCS Certified Apparel &amp; Nursery
              <br />
              Worldwide Tracked Shipping
              <br />
              support@argstyle.com
            </p>
          </div>
        </div>

        {/* Bottom Currency Selector + Payment Badges */}
        <div className="mt-14 pt-8 flex flex-col items-center gap-5">
          {/* Country / Currency Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setCountryOpen((o) => !o)}
              className="inline-flex items-center gap-2 px-4 py-2 text-[12px] font-light text-white border border-white/40 rounded-[3px] hover:border-white transition-colors cursor-pointer"
            >
              <span>{currency.flag}</span>
              <span>
                {currency.country} ({currency.code} {currency.symbol.trim()})
              </span>
              <ChevronDown size={13} />
            </button>

            {countryOpen && (
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-60 max-h-64 overflow-y-auto bg-white text-[#1C1D1D] rounded-[3px] shadow-xl border border-[#E8E8E1] py-1 z-30">
                {CURRENCIES.map((c) => (
                  <button
                    key={c.country}
                    type="button"
                    onClick={() => {
                      setCurrency(c);
                      setCountryOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-[12px] flex items-center gap-2 hover:bg-[#F5F5F5] cursor-pointer ${
                      c.country === currency.country ? 'font-semibold bg-[#F5F5F5]' : 'font-light'
                    }`}
                  >
                    <span>{c.flag}</span>
                    <span>
                      {c.country} ({c.code} {c.symbol.trim()})
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Payment Method Pills */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {PAYMENT_METHODS.map((pm) => (
              <span
                key={pm}
                className="inline-flex items-center justify-center px-2 py-1 min-w-[38px] h-[24px] rounded-[3px] bg-white text-[#1C1D1D] text-[9px] font-semibold tracking-tight shadow-xs"
              >
                {pm}
              </span>
            ))}
          </div>

          <p className="text-[11px] font-light text-white/85">
            © {new Date().getFullYear()} ARG Style. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
