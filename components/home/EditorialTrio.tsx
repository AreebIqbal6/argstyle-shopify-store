import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { EditorialMotionShell } from '@/components/home/EditorialMotionShell';

const EDITORIAL_CARDS = [
  {
    src: '/catalog/editorial-1.jpg',
    alt: 'Organic Multifunctional Baby Lift resting on oak bench',
    eyebrow: 'Nursery Design',
    title: 'Multifunctional Baby Lift',
    href: '/collections/babynest-lifts',
  },
  {
    src: '/catalog/editorial-2.jpg',
    alt: 'Carrying the ARG Style organic cotton baby lift at home',
    eyebrow: 'GOTS Certified',
    title: 'Effortless Everyday Carry',
    href: '/collections/babynest-lifts',
  },
  {
    src: '/catalog/editorial-3.jpg',
    alt: 'Convertible quilted organic playmat unfolded on nursery floor',
    eyebrow: 'Convertible Comfort',
    title: 'Quilted Playmat & Nest',
    href: '/collections/equipment',
  },
];

export function EditorialTrio() {
  return (
    <section
      aria-label="Multifunctional Nursery Lookbook"
      className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-12"
    >
      <EditorialMotionShell className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {EDITORIAL_CARDS.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            data-gsap-frame
            className="relative block aspect-[440/600] rounded-[10px] overflow-hidden bg-[#F2F1EC] group"
          >
            <img
              src={card.src}
              alt={card.alt}
              width={880}
              height={1200}
              className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/52 via-black/8 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3 text-white">
              <div>
                <p className="text-[10.5px] font-normal uppercase tracking-[0.22em] text-white/85">
                  {card.eyebrow}
                </p>
                <h3 className="text-[16px] sm:text-[18px] font-medium tracking-[0.02em] mt-1 leading-snug">
                  {card.title}
                </h3>
              </div>
              <span className="w-8 h-8 rounded-full bg-white/18 backdrop-blur-xs border border-white/25 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
              </span>
            </div>
          </Link>
        ))}
      </EditorialMotionShell>
    </section>
  );
}
