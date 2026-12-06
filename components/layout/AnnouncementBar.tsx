'use client';

import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { ANNOUNCEMENT_MESSAGES } from '@/lib/data/navigation';

export function AnnouncementBar() {
  const [paused, setPaused] = useState(false);

  // Repeat items so the marquee loops smoothly without gaps
  const items = [
    ...ANNOUNCEMENT_MESSAGES,
    ...ANNOUNCEMENT_MESSAGES,
    ...ANNOUNCEMENT_MESSAGES,
    ...ANNOUNCEMENT_MESSAGES,
  ];

  return (
    <div
      className="relative w-full h-[37px] flex items-center overflow-hidden select-none"
      style={{ backgroundColor: '#7C94B4', color: '#FFFFFF' }}
    >
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play announcement slideshow' : 'Pause announcement slideshow'}
        className="absolute left-0 top-0 bottom-0 z-10 pl-3.5 pr-3 flex items-center justify-center text-white/85 hover:text-white transition-colors cursor-pointer"
        style={{ backgroundColor: '#7C94B4' }}
      >
        {paused ? <Play size={11} strokeWidth={2} /> : <Pause size={11} strokeWidth={2} />}
      </button>

      <div className="w-full overflow-hidden pl-11 pr-4">
        <div className={`announcement-track ${paused ? 'is-paused' : ''}`}>
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {items.map((msg, i) => (
                <div
                  key={`${dup}-${i}`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap text-[11px] tracking-[0.06em] px-16"
                >
                  <span className="font-semibold uppercase tracking-[0.12em]">{msg.bold}</span>
                  <span className="font-light opacity-95">{msg.regular}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
