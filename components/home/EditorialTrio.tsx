import React from 'react';
import Link from 'next/link';

const EDITORIAL_CARDS = [
  {
    src: '/catalog/editorial-1.jpg',
    alt: 'Organic Multifunctional Baby Lift resting on oak bench',
    href: '/collections/babynest-lifts',
  },
  {
    src: '/catalog/editorial-2.jpg',
    alt: 'Carrying the ARG Style organic cotton baby lift at home',
    href: '/collections/babynest-lifts',
  },
  {
    src: '/catalog/editorial-3.jpg',
    alt: 'Convertible quilted organic playmat unfolded on nursery floor',
    href: '/collections/equipment',
  },
];

export function EditorialTrio() {
  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
        {EDITORIAL_CARDS.map((card, i) => (
          <Link
            key={i}
            href={card.href}
            className="block aspect-[440/640] rounded-[12px] overflow-hidden bg-[#F2F2F2] group"
          >
            <img
              src={card.src}
              alt={card.alt}
              loading="lazy"
              className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-500"
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
