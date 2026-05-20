"use client";

import type { PathCardData } from "./data";
import { ArrowRightIcon } from "./icons";

export function PathCard({ card }: { card: PathCardData }) {
  const content = (
    <>
      <div className="absolute inset-0 bg-theme-bg/5 backdrop-blur-sm -z-10 group-hover:bg-theme-bg/10 transition-colors duration-300" />
      <div className="flex items-center justify-between mb-2 md:mb-4">
        <span className="font-serif italic text-lg md:text-2xl opacity-70 group-hover:opacity-100 transition-opacity">
          {card.number}
        </span>
        <ArrowRightIcon className="w-5 h-5 md:w-6 md:h-6 opacity-40 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
        {card.badge ? (
          <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            <span className="font-serif italic text-xs md:text-sm text-theme-brand bg-theme-bg px-2.5 py-1 rounded-full border border-theme-brand/20 shadow-sm whitespace-nowrap leading-none">
              {card.badge}
            </span>
          </div>
        ) : null}
      </div>
      <span className="font-mondwest text-2xl md:text-5xl tracking-tight group-hover:italic transition-all block text-right self-end mt-auto">
        {card.label}
      </span>
    </>
  );

  const className =
    "flex-1 max-h-[18vh] sm:max-h-none py-4 short:py-3 md:py-10 px-6 hover:bg-theme-bg hover:text-theme-brand border border-theme-bg/20 rounded-3xl transition-all duration-300 flex flex-col justify-between min-h-[90px] short:min-h-[70px] md:min-h-[190px] group relative overflow-hidden cursor-pointer hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 gap-2 md:gap-4";

  if (card.asButton) {
    return (
      <button
        type="button"
        onClick={() => document.querySelector(card.href)?.scrollIntoView({ behavior: "smooth" })}
        className={`${className} text-left`}
      >
        {content}
      </button>
    );
  }

  return (
    <a className={className} href={card.href}>
      {content}
    </a>
  );
}
