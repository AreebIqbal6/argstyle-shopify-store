import React from 'react';
import Link from 'next/link';
import {
  ALL_SUSTAINABILITY_BADGES,
  SustainabilityIcon,
} from '@/components/icons/SustainabilityIcons';

export function GreenerChoiceSection() {
  const topSix = ALL_SUSTAINABILITY_BADGES.slice(0, 6);
  const bottomOne = ALL_SUSTAINABILITY_BADGES[6];

  return (
    <section className="w-full mt-12">
      {/* Full-width Soft Sage Band matching Copenhagen Colors */}
      <div
        className="w-full py-9 px-6 text-center"
        style={{ backgroundColor: '#D8E4D4' }}
      >
        <Link href="/pages/our-sustainable-choice" className="block max-w-[780px] mx-auto group">
          <h2 className="text-[18px] sm:text-[20px] font-semibold uppercase tracking-[0.06em] text-[#1C1D1D] mb-2">
            A GREENER CHOICE
          </h2>
          <p className="text-[14px] sm:text-[15px] font-light text-[#1C1D1D]/90">
            Our products meet several criteria to be more environmentally friendly for us and your family
          </p>
        </Link>
      </div>

      {/* 7-Icon Sustainability Certification Grid (6 Top + 1 Centered Bottom matching reference) */}
      <div className="max-w-[1160px] mx-auto px-6 py-14">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-10 items-start justify-items-center">
          {topSix.map((badge) => (
            <Link
              key={badge.key}
              href="/pages/our-sustainable-choice"
              className="flex flex-col items-center text-center gap-3 max-w-[140px] hover:opacity-80 transition-opacity"
            >
              <SustainabilityIcon type={badge.key} size={96} />
              <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#1C1D1D] leading-snug">
                {badge.label}
              </span>
            </Link>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/pages/our-sustainable-choice"
            className="flex flex-col items-center text-center gap-3 max-w-[150px] hover:opacity-80 transition-opacity"
          >
            <SustainabilityIcon type={bottomOne.key} size={96} />
            <span className="text-[11px] font-semibold uppercase tracking-[0.04em] text-[#1C1D1D] leading-snug">
              {bottomOne.label}
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
