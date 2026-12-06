'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface EditorialMotionShellProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Hardware-accelerated GSAP ScrollTrigger choreography for desktop editorial lookbook frames.
 * Strictly preserves opacity: 1 at all times so SSR/mobile never stalls or renders blank sections.
 */
export function EditorialMotionShell({ children, className }: EditorialMotionShellProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (typeof window === 'undefined') return;
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
      if (prefersReduced || !isDesktop) return;

      const frames = containerRef.current?.querySelectorAll('[data-gsap-frame]');
      if (!frames || frames.length === 0) return;

      frames.forEach((frame, idx) => {
        gsap.fromTo(
          frame,
          { scale: 0.96, y: 18 },
          {
            scale: 1,
            y: 0,
            duration: 0.75,
            delay: idx * 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: frame,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
