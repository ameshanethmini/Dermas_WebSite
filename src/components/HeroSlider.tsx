"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";

const slides = [
  {
    src: "/factory-1.png",
    alt: "Dermas Apparel – Factory Floor Overview",
    caption: "State-of-the-Art Manufacturing Floor",
  },
  {
    src: "/factory-2.png",
    alt: "Dermas Apparel – Skilled Seamstress at JUKI Machine",
    caption: "Precision Craftsmanship on Every Piece",
  },
  {
    src: "/factory-3.png",
    alt: "Dermas Apparel – Team at Work",
    caption: "Dedicated Team, Exceptional Quality",
  },
  {
    src: "/factory-4.png",
    alt: "Dermas Apparel – Production Line",
    caption: "Full-Scale Production Capacity",
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goTo = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrent(index);
        setIsTransitioning(false);
      }, 400);
    },
    [isTransitioning]
  );

  const next = useCallback(() => {
    goTo((current + 1) % slides.length);
  }, [current, goTo]);

  useEffect(() => {
    const timer = setInterval(next, 4500);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <>
      {/* Full-screen background slides */}
      {slides.map((slide, i) => (
        <div
          key={slide.src}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            i === current ? "opacity-100 z-0" : "opacity-0 z-0"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            className="object-cover object-center"
            priority={i === 0}
            sizes="100vw"
          />
        </div>
      ))}

      {/* Dark overlay — heavier on left for text readability */}
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/85 via-black/60 to-black/30" />
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-transparent to-black/20" />

      {/* Bottom caption strip */}
      <div className="absolute bottom-20 right-8 z-20 hidden md:flex flex-col items-end gap-1">
        {slides.map((slide, i) => (
          <span
            key={slide.src}
            className={`text-xs font-semibold tracking-wide transition-all duration-500 ${
              i === current ? "text-white opacity-100" : "opacity-0 absolute"
            }`}
          >
            {slide.caption}
          </span>
        ))}
        <span className="text-[11px] text-gray-400">
          Opening Ceremony · 22 January 2026 · Bandarawela
        </span>
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === current
                ? "w-8 h-2 bg-red-500"
                : "w-2 h-2 bg-white/40 hover:bg-white/70"
            }`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 z-20 h-[3px] bg-white/10">
        <div
          key={current}
          className="h-full bg-gradient-to-r from-red-600 to-red-400"
          style={{ animation: "heroProgress 4.5s linear forwards" }}
        />
      </div>

      {/* Prev / Next arrows */}
      <button
        onClick={() => goTo((current - 1 + slides.length) % slides.length)}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 border border-white/10 text-white opacity-60 hover:opacity-100 transition-opacity hover:bg-black/60"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={() => goTo((current + 1) % slides.length)}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-black/40 border border-white/10 text-white opacity-60 hover:opacity-100 transition-opacity hover:bg-black/60"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      <style>{`
        @keyframes heroProgress {
          from { width: 0% }
          to   { width: 100% }
        }
      `}</style>
    </>
  );
}
