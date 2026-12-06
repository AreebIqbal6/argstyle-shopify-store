import React from 'react';
import type { SustainabilityBadgeKey } from '@/lib/types';

export interface SustainabilityBadgeMeta {
  key: SustainabilityBadgeKey;
  label: string;
}

export const ALL_SUSTAINABILITY_BADGES: SustainabilityBadgeMeta[] = [
  { key: 'non-toxic', label: 'NON TOXIC CHEMICALS' },
  { key: 'flexibility', label: 'FLEXIBILITY PROVED' },
  { key: 'pure-organic', label: 'PURE ORGANIC' },
  { key: 'breathable', label: 'BREATHABLE' },
  { key: 'ecological', label: 'ECOLOGICAL AND SOCIAL CRITERIA' },
  { key: 'all-processing', label: 'ALL PROCESSING STAGES' },
  { key: 'third-party', label: 'THIRD-PARTY CERTIFICATION' },
];

export function SustainabilityIcon({
  type,
  size = 86,
}: {
  type: SustainabilityBadgeKey;
  size?: number;
}) {
  switch (type) {
    case 'non-toxic':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path d="M40 16h20v6l-3 2v16l17 31c3 6-1 13-8 13H34c-7 0-11-7-8-13l17-31V24l-3-2v-6z" fill="#D4E2D1" />
          <path d="M51 54c-9 2-15 10-14 20 10 1 18-5 20-14 1-4-2-7-6-6z" fill="#2E7D4B" />
          <path d="M55 62c6-3 12-1 15 5-4 6-11 8-17 5" fill="#1E6B3A" />
          <circle cx="48" cy="36" r="3" fill="#2E7D4B" opacity="0.55" />
          <circle cx="55" cy="44" r="2.2" fill="#2E7D4B" opacity="0.45" />
        </svg>
      );
    case 'flexibility':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <circle cx="52" cy="24" r="7" fill="#9BC3A3" />
          <path
            d="M28 24c8 8 17 15 24 23 7-9 14-18 22-28 2-2 5 0 3 3-7 11-14 22-18 32 1 11 4 21 8 30 1 3-3 5-5 2-6-9-9-18-11-26-5 8-11 16-18 23-2 2-6-1-4-3 7-9 13-18 17-27-6-8-14-16-22-24-2-2 1-7 4-5z"
            fill="#2E7D4B"
          />
        </svg>
      );
    case 'pure-organic':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path d="M50 78C31 74 18 58 17 34c18 4 30 15 33 44z" fill="#2E7D4B" />
          <path d="M50 78c19-4 32-20 33-44-18 4-30 15-33 44z" fill="#2E7D4B" />
          <path d="M50 78c-7-17-6-35 0-50 6 15 7 33 0 50z" fill="#FFFFFF" />
          <path d="M50 76c-12-10-21-22-26-34" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M50 76c12-10 21-22 26-34" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'breathable':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path d="M22 68c16-4 40-4 56 0" stroke="#2E7D4B" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M26 78c14-3 34-3 48 0" stroke="#9BC3A3" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M35 56c-4-7 4-13 0-21s4-11 1-16" stroke="#C5D7C2" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M50 54c-4-7 4-13 0-21s4-11 1-16" stroke="#C5D7C2" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M65 56c-4-7 4-13 0-21s4-11 1-16" stroke="#C5D7C2" strokeWidth="5.5" strokeLinecap="round" />
        </svg>
      );
    case 'ecological':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path d="M16 32c28-2 54 11 68 38-28 5-56-8-68-38z" fill="#2E7D4B" />
          <circle cx="48" cy="48" r="5" fill="#9BC3A3" />
          <path d="M40 62c0-5 4-8 8-8s8 3 8 8v4H40v-4z" fill="#9BC3A3" />
          <circle cx="62" cy="52" r="4" fill="#D4E2D1" />
          <path d="M56 64c0-4 3-6 6-6s6 2 6 6v3H56v-3z" fill="#D4E2D1" />
        </svg>
      );
    case 'all-processing':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path d="M50 18a32 32 0 0 1 28 16l-10 6a20 20 0 0 0-18-10V18z" fill="#2E7D4B" />
          <path d="M78 34a32 32 0 0 1 0 32l-10-6a20 20 0 0 0 0-20l10-6z" fill="#9BC3A3" />
          <path d="M78 66a32 32 0 0 1-28 16V70a20 20 0 0 0 18-10l10 6z" fill="#2E7D4B" />
          <path d="M50 82a32 32 0 0 1-28-16l10-6a20 20 0 0 0 18 10v12z" fill="#C5D7C2" />
          <path d="M22 66a32 32 0 0 1 0-32l10 6a20 20 0 0 0 0 20l-10 6z" fill="#9BC3A3" />
          <path d="M22 34A32 32 0 0 1 50 18v12a20 20 0 0 0-18 10l-10-6z" fill="#C5D7C2" />
        </svg>
      );
    case 'third-party':
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
          <path d="M50 14l28 10v24c0 18-12 31-28 38-16-7-28-20-28-38V24l28-10z" fill="#E6EFE4" stroke="#C5D7C2" strokeWidth="2.5" />
          <path d="M35 49l11 12 24-28" stroke="#2E7D4B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}
