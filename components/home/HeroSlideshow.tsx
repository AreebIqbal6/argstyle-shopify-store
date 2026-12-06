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
  images: string[];
  ctaBg: string;
  ctaColor: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'arg-signature',
    subtitle: 'NEW ARRIVALS · PAKISTAN',
    title: 'ARG SIGNATURE COLLECTION',
    ctaLabel: 'SHOP NEW ARRIVALS',
    href: '/collections/new-in',
    images: [
      '/catalog/arg-men-sweatshirt.jpg',
      '/catalog/arg-youth-tee-white.jpg',
      '/catalog/arg-boys-flannel-set.jpg',
    ],
    ctaBg: '#141413',
    ctaColor: '#FFFFFF',
  },
  {
    id: 'men-women-layers',
    subtitle: 'MEN · WOMEN · YOUTH',
    title: 'EVERYDAY LAYERS & DENIM',
    ctaLabel: 'EXPLORE CLOTHING',
    href: '/collections/all',
    images: [
      '/catalog/p-jacket-1.jpg',
      '/catalog/p-balloon-denim-1.jpg',
      '/catalog/p-denim-shirt-1.jpg',
    ],
    ctaBg: '#7C94B4',
    ctaColor: '#FFFFFF',
  },
  {
    id: 'seasonal-capsule',
    subtitle: 'FREE DELIVERY OVER RS. 5,000',
    title: 'SEASONAL ESSENTIALS',
    ctaLabel: 'SHOP BESTSELLERS',
    href: '/collections/bestsellers',
    images: [
      '/catalog/p-boots-brown-1.jpg',
      '/catalog/p-sweater-navy-1.jpg',
      '/catalog/p-hoodie-grey-1.jpg',
    ],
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
      className="relative w-full h-[540px] sm:h-[610px] lg:h-[680px] overflow-hidden bg-[#1C1D1D] group"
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
            <div className="w-full h-full grid grid-cols-1 sm:grid-cols-3 gap-0.5 bg-[#141413]">
              {slide.images.map((imgSrc, panelIdx) => (
                <div
                  key={`${slide.id}-${panelIdx}`}
                  className={`relative w-full h-full overflow-hidden ${
                    panelIdx > 0 ? 'hidden sm:block' : 'block'
                  }`}
                >
                  <img
                    src={imgSrc}
                    alt={`${slide.title} look ${panelIdx + 1} — ARG Style Pakistan`}
                    width={960}
                    height={1200}
                    fetchPriority={idx === 0 && panelIdx === 0 ? 'high' : undefined}
                    className={`w-full h-full object-cover object-top transition-transform duration-[6500ms] ease-out ${
                      isActive ? 'scale-100' : 'scale-[1.04]'
                    }`}
                  />
                </div>
              ))}
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/22 to-black/10" />
          </div>
        );
      })}

      {/* Centered Bottom Overlay Copy & CTA */}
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
