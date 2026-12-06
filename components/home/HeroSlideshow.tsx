'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface HeroSlide {
  id: string;
  subtitle: string;
  title: string;
  ctaLabel: string;
  href: string;
  image: string;
  ctaBg: string;
  ctaColor: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'autumn-in',
    subtitle: 'NEW IN',
    title: 'AUTUMN COLLECTION',
    ctaLabel: 'DISCOVER NOW',
    href: '/collections/autumn-winter-26',
    image: '/catalog/hero-1.jpg',
    ctaBg: '#6E4235',
    ctaColor: '#FFFFFF',
  },
  {
    id: 'autumn-drop',
    subtitle: 'NEW DROP',
    title: 'AUTUMN COLLECTION',
    ctaLabel: 'DISCOVER NOW',
    href: '/collections/autumn-winter-26',
    image: '/catalog/hero-2.jpg',
    ctaBg: '#FFBCD6',
    ctaColor: '#000000',
  },
  {
    id: 'celebration',
    subtitle: 'NEW DROP',
    title: 'CELEBRATION',
    ctaLabel: 'DISCOVER NOW',
    href: '/collections/new-in',
    image: '/catalog/hero-3.jpg',
    ctaBg: '#FFFFFF',
    ctaColor: '#000000',
  },
];

export function HeroSlideshow() {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeIdx];

  return (
    <section
      aria-label="Featured Seasonal Collections"
      className="relative w-full h-[520px] sm:h-[600px] lg:h-[670px] overflow-hidden bg-[#D8D3CC] group"
    >
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === activeIdx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          <img
            src={slide.image}
            alt={slide.title}
            className="w-full h-full object-cover object-center"
          />
          {/* Subtle bottom scrim so white overlay copy always stays ultra crisp */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
        </div>
      ))}

      {/* Centered Bottom Overlay Typography & CTA matching Copenhagen Colors */}
      <div className="absolute inset-x-0 bottom-10 sm:bottom-14 z-20 flex flex-col items-center text-center px-4">
        <p className="text-[13px] sm:text-[15.4px] font-light uppercase tracking-[0.3em] text-white mb-2 drop-shadow-xs">
          {current.subtitle}
        </p>
        <h1 className="text-[30px] sm:text-[40px] font-semibold uppercase tracking-[0.04em] text-white leading-tight mb-5 drop-shadow-xs">
          {current.title}
        </h1>
        <Link
          href={current.href}
          className="inline-block px-6 py-[11px] text-[13px] font-bold uppercase tracking-[0.3em] rounded-[3px] transition-opacity hover:opacity-90"
          style={{
            backgroundColor: current.ctaBg,
            color: current.ctaColor,
          }}
        >
          {current.ctaLabel}
        </Link>
      </div>

      {/* Subtle Left / Right Slide Arrows */}
      <button
        type="button"
        onClick={() =>
          setActiveIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
        }
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/75 hover:bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
      >
        <ChevronLeft size={20} strokeWidth={1.6} />
      </button>
      <button
        type="button"
        onClick={() => setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length)}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/75 hover:bg-white text-black flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
      >
        <ChevronRight size={20} strokeWidth={1.6} />
      </button>

      {/* Slide Dots */}
      <div className="absolute bottom-4 inset-x-0 z-20 flex items-center justify-center gap-2">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            aria-label={`Go to slide ${idx + 1}`}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              idx === activeIdx ? 'w-6 bg-white' : 'w-2 bg-white/55 hover:bg-white/80'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
