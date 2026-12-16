"use client";

import React from "react";

export function MarqueeTrack() {
  const items = [
    "Enterprise Systems Delivery",
    "AI Automation & n8n",
    "Sub-500ms Voice Agents",
    "WhatsApp Cloud API (0% Markup)",
    "Technical AEO & GEO",
    "India · UK · US · UAE · EU",
  ];

  return (
    <div
      aria-label="Practice authority track"
      className="overflow-hidden border-y border-[#25221F] bg-[#131210] py-4 sm:py-5"
    >
      <div className="flex w-max items-center">
        {[1, 2].map((trackNum) => (
          <div
            key={trackNum}
            aria-hidden={trackNum === 2 ? "true" : undefined}
            className="animate-marquee flex shrink-0 items-center"
          >
            {items.map((item, idx) => (
              <div key={`track-${trackNum}-${idx}`} className="flex items-center">
                <span className="whitespace-nowrap px-7 sm:px-8 font-['Instrument_Serif'] text-lg sm:text-2xl text-[#F6EFE2] font-normal tracking-wide">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className={idx % 2 === 0 ? "text-[#2563EB] text-xs px-1" : "text-[#B88746] text-xs px-1"}
                >
                  ◆
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default MarqueeTrack;
