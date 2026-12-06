'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { User, Search, ShoppingCart, Menu, X, ChevronDown } from 'lucide-react';
import { TOP_NAV_ITEMS, type TopNavItem } from '@/lib/data/navigation';
import { useStore } from '@/lib/context/store-context';

export function SiteHeader() {
  const { cartCount, openCart, openSearch } = useStore();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  const handleMouseEnter = (label: string) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setOpenMenu(label);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => setOpenMenu(null), 150);
  };

  const activeNavItem: TopNavItem | undefined = TOP_NAV_ITEMS.find(
    (item) => item.label === openMenu
  );

  // Match Copenhagen Colors 2-row centered desktop navigation: 7 items on row 1, 1 item ("LIFE WITH KIDS") on row 2
  const row1Items = TOP_NAV_ITEMS.slice(0, 7);
  const row2Items = TOP_NAV_ITEMS.slice(7);

  return (
    <header
      className="sticky top-0 z-40 w-full bg-white border-b border-[#E8E8E1]/60"
      onMouseLeave={handleMouseLeave}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[72px] lg:h-[139px] flex items-center justify-between gap-4">
        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="lg:hidden p-2 -ml-2 text-[#321004] hover:opacity-70"
        >
          <Menu size={22} strokeWidth={1.5} />
        </button>

        {/* Brand Logo (ARG Style) */}
        <Link
          href="/"
          className="flex items-center shrink-0"
          aria-label="ARG Style Home"
        >
          <Image
            src="/arg-style-logo.png"
            alt="ARG Style"
            width={160}
            height={52}
            priority
            className="h-9 sm:h-11 lg:h-12 w-auto object-contain"
          />
        </Link>

        {/* Centered 2-Row Desktop Navigation (Exact Copenhagen Colors Typography & Spacing) */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex flex-col items-center justify-center flex-1 gap-1.5"
        >
          <ul className="flex items-center justify-center flex-wrap gap-x-6 xl:gap-x-8">
            {row1Items.map((item) => (
              <li
                key={item.label}
                className="relative"
                onMouseEnter={() =>
                  item.type !== 'link' ? handleMouseEnter(item.label) : setOpenMenu(null)
                }
              >
                {item.type === 'link' && item.href ? (
                  <Link
                    href={item.href}
                    className="inline-block py-2 text-[13px] xl:text-[14px] font-light uppercase tracking-[0.2em] text-[#321004] hover:opacity-65 transition-opacity"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      setOpenMenu((prev) => (prev === item.label ? null : item.label))
                    }
                    aria-expanded={openMenu === item.label}
                    className={`inline-block py-2 text-[13px] xl:text-[14px] font-light uppercase tracking-[0.2em] text-[#321004] hover:opacity-65 transition-opacity cursor-pointer ${
                      openMenu === item.label ? 'underline underline-offset-8 decoration-[#7C94B4]' : ''
                    }`}
                  >
                    {item.label}
                  </button>
                )}
              </li>
            ))}
          </ul>

          <ul className="flex items-center justify-center gap-x-8">
            {row2Items.map((item) => (
              <li key={item.label} onMouseEnter={() => setOpenMenu(null)}>
                <Link
                  href={item.href || '/'}
                  className="inline-block py-1 text-[13px] xl:text-[14px] font-light uppercase tracking-[0.2em] text-[#321004] hover:opacity-65 transition-opacity"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right Utility Icons (Account, Search, Cart) */}
        <div className="flex items-center gap-4 sm:gap-5 text-[#1C1D1D] shrink-0">
          <Link
            href="/account"
            aria-label="Log in"
            className="hidden sm:flex items-center justify-center p-1 hover:opacity-65 transition-opacity"
          >
            <User size={21} strokeWidth={1.4} />
          </Link>

          <button
            type="button"
            onClick={openSearch}
            aria-label="Search"
            className="flex items-center justify-center p-1 hover:opacity-65 transition-opacity cursor-pointer"
          >
            <Search size={21} strokeWidth={1.4} />
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label="Cart"
            className="relative flex items-center justify-center p-1 hover:opacity-65 transition-opacity cursor-pointer"
          >
            <ShoppingCart size={21} strokeWidth={1.4} />
            {cartCount > 0 && (
              <span
                className="absolute -top-1 -right-1.5 min-w-[17px] h-[17px] px-1 rounded-full text-[10px] font-medium text-white flex items-center justify-center"
                style={{ backgroundColor: '#0EC795' }}
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Mega Menu / Dropdown Panel */}
      {activeNavItem && activeNavItem.type !== 'link' && (
        <div
          onMouseEnter={() => {
            if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
          }}
          onMouseLeave={handleMouseLeave}
          className="hidden lg:block absolute left-0 right-0 top-full bg-white border-t border-b border-[#E8E8E1] shadow-[0_14px_30px_rgba(0,0,0,0.06)] z-50"
        >
          {activeNavItem.type === 'megamenu' && activeNavItem.columns ? (
            <div className="max-w-[1320px] mx-auto px-10 py-9 grid grid-cols-5 gap-8">
              {activeNavItem.columns.map((col) => (
                <div key={col.heading}>
                  <Link
                    href={col.headingHref}
                    onClick={() => setOpenMenu(null)}
                    className="block text-[12px] font-semibold uppercase tracking-[0.2em] text-[#321004] mb-4 hover:text-[#7C94B4] transition-colors"
                  >
                    {col.heading}
                  </Link>
                  <ul className="space-y-2.5">
                    {col.links.map((link) => (
                      <li key={`${col.heading}-${link.label}`}>
                        <Link
                          href={link.href}
                          onClick={() => setOpenMenu(null)}
                          className="block text-[12px] font-light uppercase tracking-[0.14em] text-[#321004]/85 hover:text-[#7C94B4] transition-colors"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : (
            <div className="max-w-[1320px] mx-auto px-10 py-7 flex flex-wrap justify-center gap-x-10 gap-y-3">
              {activeNavItem.links?.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setOpenMenu(null)}
                  className="text-[12px] font-light uppercase tracking-[0.18em] text-[#321004] hover:text-[#7C94B4] transition-colors py-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-[86%] max-w-[360px] h-full bg-white overflow-y-auto flex flex-col">
            <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E8E1]">
              <Image
                src="/arg-style-logo.png"
                alt="ARG Style"
                width={120}
                height={38}
                className="h-8 w-auto object-contain"
              />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation"
                className="p-2 text-[#321004]"
              >
                <X size={20} strokeWidth={1.5} />
              </button>
            </div>

            <nav className="flex-1 px-5 py-4 divide-y divide-[#E8E8E1]">
              {TOP_NAV_ITEMS.map((item) => {
                const isExpanded = mobileExpanded === item.label;
                if (item.type === 'link' && item.href) {
                  return (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3.5 text-[13px] font-light uppercase tracking-[0.2em] text-[#321004]"
                    >
                      {item.label}
                    </Link>
                  );
                }

                const flatLinks =
                  item.type === 'megamenu'
                    ? (item.columns || []).flatMap((col) => [
                        { label: col.heading, href: col.headingHref },
                        ...col.links,
                      ])
                    : item.links || [];

                return (
                  <div key={item.label} className="py-1">
                    <button
                      type="button"
                      onClick={() =>
                        setMobileExpanded(isExpanded ? null : item.label)
                      }
                      className="w-full flex items-center justify-between py-2.5 text-[13px] font-light uppercase tracking-[0.2em] text-[#321004]"
                    >
                      <span>{item.label}</span>
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                    {isExpanded && (
                      <ul className="pl-3 pb-3 space-y-2">
                        {flatLinks.map((sub, i) => (
                          <li key={`${sub.href}-${i}`}>
                            <Link
                              href={sub.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-1 text-[12px] font-light uppercase tracking-[0.14em] text-[#321004]/80 hover:text-[#7C94B4]"
                            >
                              {sub.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="p-5 border-t border-[#E8E8E1] space-y-3 bg-[#FAFAFA]">
              <Link
                href="/account"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 text-[12px] uppercase tracking-[0.18em] text-[#321004]"
              >
                <User size={16} strokeWidth={1.5} />
                <span>Log in</span>
              </Link>
              <Link
                href="/cart"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 text-[12px] uppercase tracking-[0.18em] text-[#321004]"
              >
                <ShoppingCart size={16} strokeWidth={1.5} />
                <span>Cart ({cartCount})</span>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
