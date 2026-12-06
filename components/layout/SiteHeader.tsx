'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { User, Search, ShoppingCart, Menu, X, ChevronDown } from 'lucide-react';
import { TOP_NAV_ITEMS, type TopNavItem } from '@/lib/data/navigation';
import { useStore } from '@/lib/context/store-context';

const EASE_OUT_EXPO: [number, number, number, number] = [0.23, 1, 0.32, 1];
const EASE_DRAWER: [number, number, number, number] = [0.32, 0.72, 0, 1];

export function SiteHeader() {
  const { cartCount, openCart, openSearch, user } = useStore();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const handleMouseEnter = (label: string) => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setOpenMenu(label);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => setOpenMenu(null), 140);
  };

  const activeNavItem: TopNavItem | undefined = TOP_NAV_ITEMS.find(
    (item) => item.label === openMenu
  );

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-[background-color,box-shadow,border-color] duration-200 ${
        scrolled
          ? 'bg-white/94 backdrop-blur-md border-b border-[#E8E8E1] shadow-[0_4px_20px_-10px_rgba(28,29,29,0.08)]'
          : 'bg-white border-b border-[#E8E8E1]/70'
      }`}
      onMouseLeave={handleMouseLeave}
    >
      {/* Crisp Single-Row Executive Header */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 h-[76px] lg:h-[92px] flex items-center justify-between gap-4">
        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
          className="btn-tactile lg:hidden p-2 -ml-2 text-[#321004] hover:opacity-70 cursor-pointer"
        >
          <Menu size={22} strokeWidth={1.5} />
        </button>

        {/* Brand Logo (Enlarged ARG Style Mark) */}
        <Link
          href="/"
          className="flex items-center shrink-0"
          aria-label="ARG Style Home"
        >
          <Image
            src="/arg-style-logo.png"
            alt="ARG Style"
            width={260}
            height={130}
            priority
            className="h-[58px] sm:h-[68px] lg:h-[80px] w-auto object-contain"
          />
        </Link>

        {/* Single-Row Balanced Desktop Navigation */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center justify-center flex-1 min-w-0"
        >
          <ul className="flex items-center justify-center gap-x-4 xl:gap-x-7">
            {TOP_NAV_ITEMS.map((item) => {
              const isOpen = openMenu === item.label;
              return (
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
                      className="whitespace-nowrap inline-block py-2 text-[11.5px] xl:text-[12.5px] font-normal uppercase tracking-[0.15em] xl:tracking-[0.17em] text-[#321004] hover:text-[#7C94B4] transition-colors"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenMenu((prev) => (prev === item.label ? null : item.label))
                      }
                      aria-expanded={isOpen}
                      className={`whitespace-nowrap relative inline-flex items-center gap-1 py-2 text-[11.5px] xl:text-[12.5px] font-normal uppercase tracking-[0.15em] xl:tracking-[0.17em] transition-colors cursor-pointer ${
                        isOpen ? 'text-[#7C94B4]' : 'text-[#321004] hover:text-[#7C94B4]'
                      }`}
                    >
                      <span>{item.label}</span>
                      {isOpen && (
                        <motion.span
                          layoutId="nav-active-underline"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-x-0 bottom-0 h-[1.5px] bg-[#7C94B4]"
                        />
                      )}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Utility Icons (Account, Search with ⌘K hint, Cart with spring count) */}
        <div className="flex items-center gap-3 sm:gap-4 text-[#1C1D1D] shrink-0">
          <Link
            href={user?.role === 'admin' ? '/admin' : '/account'}
            aria-label={user ? `Account (${user.name})` : 'Account'}
            className="btn-tactile hidden sm:flex items-center gap-1.5 px-2 py-1.5 rounded-full hover:bg-[#FAF9F7] transition-colors"
          >
            <User size={19} strokeWidth={1.5} />
            {user && (
              <span className="hidden xl:inline-block text-[11px] font-medium text-[#321004] max-w-[90px] truncate">
                {user.name.split(' ')[0]}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openSearch}
            aria-label="Search products"
            className="btn-tactile flex items-center gap-1.5 p-1.5 xl:px-2.5 xl:py-1.5 rounded-full xl:border xl:border-[#E8E8E1] xl:bg-[#FAF9F7]/80 hover:border-[#7C94B4]/60 transition-colors cursor-pointer"
          >
            <Search size={18} strokeWidth={1.5} />
            <kbd className="hidden xl:inline-block text-[10px] font-normal tracking-wider text-neutral-500">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={openCart}
            aria-label={`Shopping bag with ${cartCount} items`}
            className="btn-tactile relative flex items-center justify-center p-1.5 rounded-full hover:bg-[#FAF9F7] transition-colors cursor-pointer"
          >
            <ShoppingCart size={19} strokeWidth={1.5} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.7, opacity: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                  className="tabular-nums absolute -top-0.5 -right-1 min-w-[17px] h-[17px] px-1 rounded-full text-[10px] font-semibold text-white flex items-center justify-center"
                  style={{ backgroundColor: '#7C94B4' }}
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Desktop Origin-Aware Mega Menu / Dropdown Panel */}
      <AnimatePresence>
        {activeNavItem && activeNavItem.type !== 'link' && (
          <motion.div
            key={activeNavItem.label}
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_OUT_EXPO }}
            onMouseEnter={() => {
              if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
            }}
            onMouseLeave={handleMouseLeave}
            className="hidden lg:block absolute left-0 right-0 top-full bg-white/98 backdrop-blur-md border-t border-b border-[#E8E8E1] shadow-[0_18px_40px_-14px_rgba(28,29,29,0.12)] z-50"
          >
            {activeNavItem.type === 'megamenu' && activeNavItem.columns ? (
              <div className="max-w-[1320px] mx-auto px-10 py-9 grid grid-cols-5 gap-8">
                {activeNavItem.columns.map((col) => (
                  <div key={col.heading}>
                    <Link
                      href={col.headingHref}
                      onClick={() => setOpenMenu(null)}
                      className="block text-[11.5px] font-semibold uppercase tracking-[0.2em] text-[#321004] mb-3.5 hover:text-[#7C94B4] transition-colors"
                    >
                      {col.heading}
                    </Link>
                    <ul className="space-y-2">
                      {col.links.map((link) => (
                        <li key={`${col.heading}-${link.label}`}>
                          <Link
                            href={link.href}
                            onClick={() => setOpenMenu(null)}
                            className="block text-[12px] font-light uppercase tracking-[0.13em] text-[#321004]/80 hover:text-[#7C94B4] transition-colors"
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
              <div className="max-w-[1320px] mx-auto px-10 py-6 flex flex-wrap justify-center gap-x-9 gap-y-2.5">
                {activeNavItem.links?.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={() => setOpenMenu(null)}
                    className="text-[12px] font-light uppercase tracking-[0.16em] text-[#321004] hover:text-[#7C94B4] transition-colors py-1"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Navigation Drawer with iOS Drawer Curve */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 bg-black/45 backdrop-blur-[2px]"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.34, ease: EASE_DRAWER }}
              className="relative z-10 w-[86%] max-w-[360px] h-full bg-white overflow-y-auto flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[#E8E8E1]">
                <Image
                  src="/arg-style-logo.png"
                  alt="ARG Style"
                  width={168}
                  height={54}
                  className="h-10 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation"
                  className="btn-tactile p-2 text-[#321004] cursor-pointer"
                >
                  <X size={20} strokeWidth={1.5} />
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="flex-1 px-5 py-3 divide-y divide-[#E8E8E1]">
                {TOP_NAV_ITEMS.map((item) => {
                  const isExpanded = mobileExpanded === item.label;
                  if (item.type === 'link' && item.href) {
                    return (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block py-3.5 text-[12.5px] font-normal uppercase tracking-[0.18em] text-[#321004]"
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
                        aria-expanded={isExpanded}
                        className="w-full flex items-center justify-between py-2.5 text-[12.5px] font-normal uppercase tracking-[0.18em] text-[#321004] cursor-pointer"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isExpanded && (
                        <ul className="pl-3 pb-3 space-y-2">
                          {flatLinks.map((sub, i) => (
                            <li key={`${sub.href}-${i}`}>
                              <Link
                                href={sub.href}
                                onClick={() => setMobileOpen(false)}
                                className="block py-1 text-[12px] font-light uppercase tracking-[0.13em] text-[#321004]/80 hover:text-[#7C94B4]"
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

              <div className="p-5 border-t border-[#E8E8E1] space-y-3 bg-[#FAF9F7]">
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 text-[12px] uppercase tracking-[0.16em] text-[#321004]"
                >
                  <User size={16} strokeWidth={1.5} />
                  <span>Account</span>
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openCart();
                  }}
                  className="flex items-center gap-2.5 text-[12px] uppercase tracking-[0.16em] text-[#321004] cursor-pointer"
                >
                  <ShoppingCart size={16} strokeWidth={1.5} />
                  <span className="tabular-nums">Shopping Bag ({cartCount})</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
}
