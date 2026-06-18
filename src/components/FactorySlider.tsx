"use client";

import Image from "next/image";
import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const slides = [
  { src: "/factory-1.png",  label: "Full Production Floor" },
  { src: "/factory-2.png",  label: "JUKI Machine Operations" },
  { src: "/factory-3.png",  label: "Skilled Sewers at Work" },
  { src: "/factory-4.png",  label: "Active Production Line" },
  { src: "/inspection.png", label: "Director Quality Inspection" },
];

export default function FactorySlider() {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev]       = useState<number | null>(null);
  const [dir, setDir]         = useState<"left" | "right">("right");
  const [animating, setAnimating] = useState(false);

  const goTo = useCallback((next: number, direction: "left" | "right" = "right") => {
    if (animating || next === current) return;
    setDir(direction);
    setPrev(current);
    setAnimating(true);
    setCurrent(next);
    setTimeout(() => { setPrev(null); setAnimating(false); }, 550);
  }, [animating, current]);

  const next = useCallback(() => goTo((current + 1) % slides.length, "right"), [current, goTo]);
  const back = useCallback(() => goTo((current - 1 + slides.length) % slides.length, "left"), [current, goTo]);

  useEffect(() => {
    const t = setInterval(next, 4000);
    return () => clearInterval(t);
  }, [next]);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl shadow-2xl bg-black" style={{ height: "520px" }}>

      {/* slides */}
      {slides.map((slide, i) => {
        const isCurrent = i === current;
        const isPrev    = i === prev;
        if (!isCurrent && !isPrev) return null;

        let enterClass = "";
        let exitClass  = "";
        if (animating) {
          enterClass = isCurrent
            ? dir === "right" ? "fs-enter-right" : "fs-enter-left"
            : "";
          exitClass  = isPrev
            ? dir === "right" ? "fs-exit-left"  : "fs-exit-right"
            : "";
        }

        return (
          <div key={slide.src}
            className={`absolute inset-0 ${enterClass} ${exitClass}`}
            style={{ zIndex: isCurrent ? 2 : 1 }}
          >
            <Image src={slide.src} alt={slide.label} fill
              className="object-cover object-center" sizes="100vw" priority={i === 0} />

            {/* gradient overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/30 to-transparent" />

            {/* label */}
            <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between px-7 py-6">
              <div>
                <p className="text-white font-extrabold text-lg tracking-wide drop-shadow">{slide.label}</p>
                <p className="text-gray-400 text-xs mt-0.5">Dermas Apparel (Pvt) Ltd · Bandarawela</p>
              </div>
              {/* slide count */}
              <span className="rounded-full border border-white/20 bg-black/40 backdrop-blur-sm px-3 py-1 text-xs font-bold text-white">
                {String(i + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
              </span>
            </div>

            {/* top-left corner accent */}
            <div className="absolute top-0 left-0 h-10 w-10 border-t-2 border-l-2 border-red-500 rounded-tl-3xl" />
            <div className="absolute top-0 right-0 h-10 w-10 border-t-2 border-r-2 border-blue-500 rounded-tr-3xl" />
          </div>
        );
      })}

      {/* progress bar */}
      <div className="absolute top-0 left-0 right-0 h-[3px] bg-white/10 z-10">
        <div key={current} className="h-full bg-gradient-to-r from-red-600 to-blue-500 rounded-full"
          style={{ animation: "fsProg 4s linear forwards" }} />
      </div>

      {/* prev / next buttons */}
      <button onClick={back} aria-label="Previous"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 border border-white/15 text-white backdrop-blur-sm transition hover:bg-black/70 hover:border-white/30">
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button onClick={next} aria-label="Next"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 border border-white/15 text-white backdrop-blur-sm transition hover:bg-black/70 hover:border-white/30">
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* dot indicators */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 flex gap-2">
        {slides.map((_, i) => (
          <button key={i} onClick={() => goTo(i, i > current ? "right" : "left")} aria-label={`Slide ${i + 1}`}
            className={`rounded-full transition-all duration-300 ${
              i === current ? "w-7 h-2 bg-red-500" : "w-2 h-2 bg-white/35 hover:bg-white/60"
            }`} />
        ))}
      </div>

      {/* thumbnail strip */}
      <div className="absolute bottom-0 left-0 right-0 z-10 flex gap-2 px-7 pb-3 overflow-x-auto scrollbar-none">
        {slides.map((s, i) => (
          <button key={i} onClick={() => goTo(i, i > current ? "right" : "left")}
            className={`relative flex-shrink-0 h-14 w-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
              i === current ? "border-red-500 opacity-100 scale-105" : "border-transparent opacity-50 hover:opacity-75"
            }`}>
            <Image src={s.src} alt={s.label} fill className="object-cover object-center" sizes="80px" />
          </button>
        ))}
      </div>

      <style>{`
        @keyframes fsProg { from{width:0%} to{width:100%} }

        @keyframes fsEnterRight { from{transform:translateX(100%);opacity:0} to{transform:translateX(0);opacity:1} }
        @keyframes fsEnterLeft  { from{transform:translateX(-100%);opacity:0} to{transform:translateX(0);opacity:1} }
        @keyframes fsExitLeft   { from{transform:translateX(0);opacity:1} to{transform:translateX(-100%);opacity:0} }
        @keyframes fsExitRight  { from{transform:translateX(0);opacity:1} to{transform:translateX(100%);opacity:0} }

        .fs-enter-right { animation: fsEnterRight 0.55s cubic-bezier(0.4,0,0.2,1) forwards; }
        .fs-enter-left  { animation: fsEnterLeft  0.55s cubic-bezier(0.4,0,0.2,1) forwards; }
        .fs-exit-left   { animation: fsExitLeft   0.55s cubic-bezier(0.4,0,0.2,1) forwards; }
        .fs-exit-right  { animation: fsExitRight  0.55s cubic-bezier(0.4,0,0.2,1) forwards; }

        .scrollbar-none::-webkit-scrollbar { display:none; }
        .scrollbar-none { -ms-overflow-style:none; scrollbar-width:none; }
      `}</style>
    </div>
  );
}
