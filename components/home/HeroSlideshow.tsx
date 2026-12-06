'use client';

import React, { useState, useEffect, useCallback } from 'react';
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
    subtitle: 'NEW IN · GOTS ORGANIC',
    title: 'AUTUMN COLLECTION',
    ctaLabel: 'DISCOVER NOW',
    href: '/collections/autumn-winter-26',
    image: '/catalog/hero-1.jpg',
    ctaBg: '#6E4235',
    ctaColor: '#FFFFFF',
  },
  {
    id: 'autumn-drop',
    subtitle: 'NEW DROP · KNITWEAR & DENIM',
    title: 'AUTUMN COLLECTION',
    ctaLabel: 'SHOP THE DROP',
    href: '/collections/autumn-winter-26',
    image: '/catalog/hero-2.jpg',
    ctaBg: '#FFBCD6',
    ctaColor: '#141413',
  },
  {
    id: 'celebration',
    subtitle: 'LIMITED CAPSULE',
    title: 'CELEBRATION',
    ctaLabel: 'EXPLORE CAPSULE',
    href: '/collections/new-in',
    image: '/catalog/hero-3.jpg',
    ctaBg: '#FFFFFF',
    ctaColor: '#141413',
  },
];

export function HeroSlideshow() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const goNext = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(goNext, 6500);
    return () => clearInterval(timer);
  }, [isPaused, goNext]);

  const current = HERO_SLIDES[activeIdx];

  return (
    <section
      aria-label="Featured Seasonal Collections"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full h-[540px] sm:h-[610px] lg:h-[680px] overflow-hidden bg-[#D8D3CC] group"
    >
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === activeIdx;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={slide.image}
              alt={`${slide.title} — ARG Style organic kids collection`}
              width={1920}
              height={1080}
              fetchPriority={idx === 0 ? 'high' : undefined}
              className={`w-full h-full object-cover object-center transition-transform duration-[6500ms] ease-out ${
                isActive ? 'scale-100' : 'scale-[1.04]'
              }`}
            />
            {/* Refined bottom vignette scrim guaranteeing WCAG AA+ contrast for overlay typography */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/48 via-black/14 to-transparent" />
          </div>
        );
      })}

      {/* Centered Bottom Overlay Typography & Tactile CTA (Strictly 2-Line Iron Rule) */}
      <div className="absolute inset-x-0 bottom-12 sm:bottom-16 z-20 flex flex-col items-center text-center px-6">
        <p className="text-[11px] sm:text-[13px] font-normal uppercase tracking-[0.28em] text-white/95 mb-2.5 drop-shadow-xs">
          {current.subtitle}
        </p>
        <h1 className="max-w-5xl text-[clamp(1.7rem,4.4vw,3.15rem)] font-semibold uppercase tracking-[0.05em] text-white leading-[1.08] mb-6 drop-shadow-xs">
          {current.title}
        </h1>
        <Link
          href={current.href}
          className="btn-tactile inline-block px-7 py-3 text-[12px] font-semibold uppercase tracking-[0.26em] rounded-[3px] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.35)] hover:opacity-92"
          style={{
            backgroundColor: current.ctaBg,
            color: current.ctaColor,
          }}
        >
          {current.ctaLabel}
        </Link>
      </div>

      {/* Left / Right Slide Arrows */}
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous slide"
        className="btn-tactile hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-black items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer shadow-sm"
      >
        <ChevronLeft size={19} strokeWidth={1.6} />
      </button>
      <button
        type="button"
        onClick={goNext}
        aria-label="Next slide"
        className="btn-tactile hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/80 hover:bg-white text-black items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer shadow-sm"
      >
        <ChevronRight size={19} strokeWidth={1.6} />
      </button>

      {/* Slide Indicator Dots */}
      <div className="absolute bottom-5 inset-x-0 z-20 flex items-center justify-center gap-2">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveIdx(idx)}
            aria-label={`Go to slide ${idx + 1}: ${s.title}`}
            aria-current={idx === activeIdx ? 'true' : undefined}
            className={`h-1.5 rounded-full transition-[width,background-color] duration-300 cursor-pointer ${
              idx === activeIdx ? 'w-7 bg-white' : 'w-2 bg-white/55 hover:bg-white/85'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
