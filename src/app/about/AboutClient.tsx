"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronRight, Award, Users, Factory, Globe, Target, Heart, Zap } from "lucide-react";

/* ─────────────────────────────────────────
   SCROLL REVEAL HOOK
───────────────────────────────────────── */
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, visible };
}

/* ─────────────────────────────────────────
   COUNTER ANIMATION
───────────────────────────────────────── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, visible } = useReveal(0.3);
  useEffect(() => {
    if (!visible) return;
    let start = 0;
    const step = Math.ceil(to / 50);
    const timer = setInterval(() => {
      start += step;
      if (start >= to) { setCount(to); clearInterval(timer); }
      else setCount(start);
    }, 30);
    return () => clearInterval(timer);
  }, [visible, to]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ─────────────────────────────────────────
   SVG DECORATIONS
───────────────────────────────────────── */
function OrbitRings({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 300" fill="none">
      <defs>
        <linearGradient id="aog" x1="0" y1="0" x2="300" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#dc2626" stopOpacity="0.7" />
          <stop offset="1" stopColor="#2563eb" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <circle cx="150" cy="150" r="130" stroke="url(#aog)" strokeWidth="1" strokeDasharray="12 8" />
      <circle cx="150" cy="150" r="95"  stroke="url(#aog)" strokeWidth="0.7" strokeDasharray="6 10" opacity="0.5" />
      <circle cx="150" cy="150" r="58"  stroke="url(#aog)" strokeWidth="0.5" strokeDasharray="4 12" opacity="0.3" />
    </svg>
  );
}
function Triangle({ className, color = "#dc2626" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 52" fill="none">
      <path d="M30 2 L58 50 H2 Z" stroke={color} strokeWidth="1.5" fill={`${color}10`} />
    </svg>
  );
}
function Hex({ className, color = "#2563eb" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 70" fill="none">
      <path d="M30 2 L58 17 L58 53 L30 68 L2 53 L2 17 Z" stroke={color} strokeWidth="1.5" fill={`${color}08`} />
    </svg>
  );
}
function Plus({ className, color = "#fff" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 30 30" fill="none">
      <line x1="15" y1="2" x2="15" y2="28" stroke={color} strokeWidth="1.5" />
      <line x1="2"  y1="15" x2="28" y2="15" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}
function LightBeam({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 600" fill="none" preserveAspectRatio="none">
      <defs>
        <linearGradient id="ab1" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#dc2626" stopOpacity="0.18" />
          <stop offset="1" stopColor="#dc2626" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="ab2" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#2563eb" stopOpacity="0.14" />
          <stop offset="1" stopColor="#2563eb" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="100,0 165,600 35,600" fill="url(#ab1)" />
      <polygon points="100,0 210,600 70,600" fill="url(#ab2)" opacity="0.5" />
    </svg>
  );
}

/* ─────────────────────────────────────────
   SECTION LABEL
───────────────────────────────────────── */
function SectionLabel({ color = "red", children }: { color?: "red" | "blue"; children: React.ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-semibold tracking-[0.2em] uppercase mb-4
      ${color === "red"
        ? "border-red-200 bg-red-50 text-red-600"
        : "border-blue-200 bg-blue-50 text-blue-700"}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${color === "red" ? "bg-red-500" : "bg-blue-600"} animate-pulse`} />
      {children}
    </span>
  );
}

/* ─────────────────────────────────────────
   PHOTO CARD — with corner accent
───────────────────────────────────────── */
function PhotoCard({ src, alt, caption, sub, wide = false }: {
  src: string; alt: string; caption: string; sub?: string; wide?: boolean;
}) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl shadow-xl ${wide ? "aspect-[16/10]" : "aspect-[4/5]"}`}>
      <Image src={src} alt={alt} fill className="object-cover object-top transition-transform duration-700 group-hover:scale-105" sizes="(max-width:768px) 100vw, 50vw" />
      {/* dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
      {/* corner accent */}
      <div className="absolute top-0 left-0 h-10 w-10 border-t-2 border-l-2 border-red-500 rounded-tl-2xl" />
      <div className="absolute bottom-0 right-0 h-10 w-10 border-b-2 border-r-2 border-blue-500 rounded-br-2xl" />
      {/* caption */}
      <div className="absolute bottom-0 left-0 right-0 px-5 py-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-400">
        <p className="text-white font-bold text-sm">{caption}</p>
        {sub && <p className="text-gray-400 text-xs mt-0.5">{sub}</p>}
      </div>
      {/* always-visible bottom strip */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-red-600 via-red-500 to-blue-600" />
    </div>
  );
}

/* ═══════════════════════════════════════════
   PAGE
═══════════════════════════════════════════ */
export default function AboutClient() {

  const storyReveal   = useReveal(0.08);
  const statsReveal   = useReveal(0.15);
  const valuesReveal  = useReveal(0.08);
  const dirReveal     = useReveal(0.08);
  const teamReveal    = useReveal(0.08);
  const gallReveal    = useReveal(0.08);

  return (
    <main className="w-full">

      {/* ══════════════════════════════
          HERO
      ══════════════════════════════ */}
      <section className="relative bg-[#060608] overflow-hidden pt-28 pb-24">
        {/* bg gradients */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_15%_-10%,_rgba(220,38,38,0.16),_transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_110%,_rgba(37,99,235,0.13),_transparent)]" />

        {/* light beams */}
        <LightBeam className="absolute top-0 left-1/3 w-48 h-full opacity-50 pointer-events-none" />
        <LightBeam className="absolute top-0 right-1/4 w-32 h-full opacity-25 pointer-events-none scale-x-[-1]" />

        {/* floating vectors */}
        <OrbitRings className="absolute -right-16 -top-16 w-80 h-80 opacity-20 about-spin pointer-events-none" />
        <OrbitRings className="absolute -left-20 bottom-4 w-60 h-60 opacity-12 about-spin-r pointer-events-none" />
        <Triangle className="absolute top-20 left-[8%]  w-9 h-9  opacity-25 about-f1 pointer-events-none" color="#dc2626" />
        <Triangle className="absolute bottom-16 right-[10%] w-7 h-7 opacity-20 about-f3 pointer-events-none" color="#2563eb" />
        <Hex      className="absolute top-14 right-[18%] w-11 h-11 opacity-20 about-f2 pointer-events-none" color="#2563eb" />
        <Hex      className="absolute bottom-14 left-[22%] w-8 h-8 opacity-18 about-f4 pointer-events-none" color="#dc2626" />
        <Plus     className="absolute top-1/3 left-[4%]  w-7 h-7 opacity-18 about-f2 pointer-events-none" />
        <Plus     className="absolute top-1/4 right-[6%] w-5 h-5 opacity-14 about-f1 pointer-events-none" color="#dc2626" />

        {/* scan line */}
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/20 to-transparent about-scan pointer-events-none" />

        {/* wave bottom */}
        <svg className="absolute bottom-0 left-0 right-0 w-full pointer-events-none" viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path d="M0,35 C240,70 480,0 720,35 C960,70 1200,10 1440,35 L1440,70 L0,70 Z" fill="white" />
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-600/30 bg-red-600/8 px-5 py-1.5 about-fade-d">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.25em] text-red-400 uppercase">Our Story</span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight about-fade-u">
            <span className="text-white">About </span>
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-blue-500 bg-clip-text text-transparent">
                Dermas Apparel
              </span>
              <span className="absolute inset-0 overflow-hidden pointer-events-none">
                <span className="absolute inset-0 about-shine"
                  style={{ background: "linear-gradient(105deg,transparent 35%,rgba(255,255,255,0.32) 50%,transparent 65%)", backgroundSize: "200% 100%" }} />
              </span>
            </span>
          </h1>

          <p className="max-w-xl text-gray-400 text-base leading-relaxed about-fade-u2">
            A family-driven garment export company born in the highlands of Sri Lanka — built on passion, precision, and the promise of world-class quality.
          </p>

          <div className="flex items-center gap-2 text-xs text-gray-600 about-fade-u2">
            <a href="/" className="hover:text-white transition">Home</a>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-400">About Us</span>
          </div>

          <div className="flex items-center gap-3 mt-1">
            <div className="h-px w-14 bg-gradient-to-r from-transparent to-red-600/60" />
            <div className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse" />
            <div className="h-px w-8  bg-gradient-to-r from-red-600/50 to-blue-600/50" />
            <div className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" style={{ animationDelay: "0.5s" }} />
            <div className="h-px w-14 bg-gradient-to-l from-transparent to-blue-600/60" />
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          OUR STORY
      ══════════════════════════════ */}
      <section className="bg-white py-24">
        <div ref={storyReveal.ref} className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* image side */}
          <div style={{ opacity: storyReveal.visible ? 1 : 0, transform: storyReveal.visible ? "translateX(0)" : "translateX(-40px)", transition: "all 0.7s ease" }}>
            <PhotoCard src="/founders.png" alt="Dermas Apparel Founders" caption="Founding Family" sub="Opening Ceremony · 22 January 2026" wide />
          </div>

          {/* text side */}
          <div className="flex flex-col gap-6"
            style={{ opacity: storyReveal.visible ? 1 : 0, transform: storyReveal.visible ? "translateX(0)" : "translateX(40px)", transition: "all 0.7s ease 0.15s" }}>
            <SectionLabel color="red">Who We Are</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-snug">
              A Vision Born From <br />
              <span className="text-red-600">Passion & Purpose</span>
            </h2>
            <div className="h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
            <p className="text-gray-600 leading-relaxed">
              Dermas Apparel (Pvt) Ltd was founded in 2026 with a bold vision — to establish a world-class garment manufacturing facility in the heart of Sri Lanka's Uva Province. Located in Kolathenna, Bandarawela, our factory combines modern machinery with the skilled hands of a dedicated local workforce.
            </p>
            <p className="text-gray-600 leading-relaxed">
              We are a family-led company with strong values rooted in integrity, quality, and community. From our very first day of operations, we have been committed to delivering export-standard garments while empowering the people of our region with meaningful employment.
            </p>

            <div className="flex gap-6 pt-2">
              {[
                { icon: <Award className="w-4 h-4" />, label: "Export Quality" },
                { icon: <Users className="w-4 h-4" />, label: "100+ Workforce" },
                { icon: <Factory className="w-4 h-4" />, label: "Modern Factory" },
              ].map((f) => (
                <div key={f.label} className="flex items-center gap-2 text-sm font-semibold text-gray-700">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-red-600">{f.icon}</span>
                  {f.label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          STATS
      ══════════════════════════════ */}
      <section className="bg-black py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(220,38,38,0.07),_transparent_70%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-600/20 to-transparent" />

        <div ref={statsReveal.ref} className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { to: 2026, suffix: "", label: "Year Founded", color: "#dc2626" },
              { to: 100,  suffix: "+", label: "Team Members", color: "#2563eb" },
              { to: 50,   suffix: "+", label: "Daily Output (pieces)", color: "#dc2626" },
              { to: 1,    suffix: "", label: "Factory Location", color: "#2563eb" },
            ].map((s, i) => (
              <div key={s.label}
                className="flex flex-col items-center gap-2 text-center"
                style={{
                  opacity: statsReveal.visible ? 1 : 0,
                  transform: statsReveal.visible ? "translateY(0)" : "translateY(30px)",
                  transition: `all 0.6s ease ${i * 100}ms`,
                }}
              >
                <span className="text-4xl sm:text-5xl font-extrabold" style={{ color: s.color }}>
                  <Counter to={s.to} suffix={s.suffix} />
                </span>
                <span className="text-xs text-gray-500 uppercase tracking-widest">{s.label}</span>
                <div className="h-px w-8 rounded-full mt-1" style={{ background: s.color, opacity: 0.4 }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          DIRECTOR
      ══════════════════════════════ */}
      <section className="bg-gray-50 py-24">
        <div ref={dirReveal.ref} className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* text */}
          <div className="flex flex-col gap-6 order-2 lg:order-1"
            style={{ opacity: dirReveal.visible ? 1 : 0, transform: dirReveal.visible ? "translateX(0)" : "translateX(-40px)", transition: "all 0.7s ease" }}>
            <SectionLabel color="red">Director's Message</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-snug">
              Leadership With <br />
              <span className="text-red-600">Vision & Integrity</span>
            </h2>
            <div className="h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />

            <blockquote className="border-l-4 border-red-600 pl-5 italic text-gray-600 leading-relaxed text-base">
              "Our mission is to position Dermas Apparel as a benchmark for quality garment manufacturing in Sri Lanka — not just for today, but for generations to come."
            </blockquote>

            <p className="text-gray-600 leading-relaxed">
              Our director leads with a hands-on approach, walking the factory floor daily, engaging with every team member, and ensuring that the standards of quality are never compromised. His vision is to grow Dermas Apparel into a globally recognized export powerhouse while staying true to our roots.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <div className="h-12 w-12 rounded-full bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center text-white font-extrabold text-lg">D</div>
              <div>
                <p className="font-bold text-gray-900 text-sm">Director</p>
                <p className="text-xs text-gray-500">Dermas Apparel (Pvt) Ltd</p>
              </div>
            </div>
          </div>

          {/* photo */}
          <div className="order-1 lg:order-2"
            style={{ opacity: dirReveal.visible ? 1 : 0, transform: dirReveal.visible ? "translateX(0)" : "translateX(40px)", transition: "all 0.7s ease 0.15s" }}>
            <div className="relative">
              <PhotoCard src="/director.png" alt="Dermas Apparel Director" caption="Executive Director" sub="Dermas Apparel (Pvt) Ltd · 2026" />
              {/* floating badge */}
              <div className="absolute -bottom-4 -left-4 bg-gradient-to-br from-red-600 to-red-700 text-white rounded-xl px-5 py-3 shadow-lg shadow-red-200 z-10">
                <p className="text-lg font-extrabold leading-none">Est.</p>
                <p className="text-2xl font-extrabold leading-none">2026</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          VALUES
      ══════════════════════════════ */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          <div ref={valuesReveal.ref} className="flex flex-col items-center text-center mb-14">
            <SectionLabel color="blue">What We Stand For</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Our Core Values</h2>
            <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
          </div>

          <div ref={valuesReveal.ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Award    className="w-6 h-6" />, title: "Quality First",  desc: "Every stitch, every seam — held to the highest export standards.", color: "#dc2626" },
              { icon: <Heart    className="w-6 h-6" />, title: "People First",   desc: "We invest in our team, our community, and our relationships.",    color: "#2563eb" },
              { icon: <Target   className="w-6 h-6" />, title: "Precision",      desc: "Accurate, consistent, on-time — every order, every time.",          color: "#dc2626" },
              { icon: <Globe    className="w-6 h-6" />, title: "Global Vision",  desc: "Local roots, international standards and global ambitions.",          color: "#2563eb" },
              { icon: <Zap      className="w-6 h-6" />, title: "Innovation",     desc: "Modern machinery and forward-thinking processes.",                  color: "#dc2626" },
              { icon: <Factory  className="w-6 h-6" />, title: "Capacity",       desc: "Scalable operations to meet bulk order demands efficiently.",        color: "#2563eb" },
              { icon: <Users    className="w-6 h-6" />, title: "Teamwork",       desc: "A cohesive team working together toward one shared goal.",           color: "#dc2626" },
              { icon: <Award    className="w-6 h-6" />, title: "Integrity",      desc: "Honest business, transparent processes, trusted partnerships.",      color: "#2563eb" },
            ].map((v, i) => (
              <div key={v.title}
                className="group flex flex-col gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                style={{
                  opacity: valuesReveal.visible ? 1 : 0,
                  transform: valuesReveal.visible ? "translateY(0)" : "translateY(36px)",
                  transition: `all 0.55s ease ${i * 70}ms`,
                }}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ background: `${v.color}12`, border: `1px solid ${v.color}25`, color: v.color }}>
                  {v.icon}
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm mb-1">{v.title}</p>
                  <p className="text-xs text-gray-500 leading-relaxed">{v.desc}</p>
                </div>
                <div className="mt-auto h-0.5 w-0 rounded-full group-hover:w-full transition-all duration-500"
                  style={{ background: `linear-gradient(90deg, ${v.color}, transparent)` }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          MANAGEMENT TEAM
      ══════════════════════════════ */}
      <section className="bg-gray-50 py-24">
        <div ref={teamReveal.ref} className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">

          {/* photo */}
          <div style={{ opacity: teamReveal.visible ? 1 : 0, transform: teamReveal.visible ? "translateX(0)" : "translateX(-40px)", transition: "all 0.7s ease" }}>
            <PhotoCard src="/management.png" alt="Dermas Apparel Management Team" caption="Management Team" sub="Opening Ceremony · January 2026" wide />
          </div>

          {/* text */}
          <div className="flex flex-col gap-6"
            style={{ opacity: teamReveal.visible ? 1 : 0, transform: teamReveal.visible ? "translateX(0)" : "translateX(40px)", transition: "all 0.7s ease 0.15s" }}>
            <SectionLabel color="blue">Leadership</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-snug">
              The Team Behind <br />
              <span className="text-blue-700">Our Success</span>
            </h2>
            <div className="h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
            <p className="text-gray-600 leading-relaxed">
              Our management team brings together expertise in garment manufacturing, supply chain, quality assurance, and business development. Together, they drive the strategic vision of Dermas Apparel while maintaining a hands-on presence across all operations.
            </p>
            <p className="text-gray-600 leading-relaxed">
              With a flat structure and open-door policy, our leaders are accessible, decisive, and deeply committed to the company's growth and the welfare of every employee.
            </p>

            <a href="/contact"
              className="self-start flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-700 px-6 py-3 text-sm font-bold text-white uppercase tracking-wide shadow-md shadow-red-200 hover:from-red-500 hover:to-red-600 transition">
              Work With Us <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          PHOTO GALLERY
      ══════════════════════════════ */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          <div className="flex flex-col items-center text-center mb-14">
            <SectionLabel color="red">Opening Ceremony 2026</SectionLabel>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">A Historic Day</h2>
            <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
            <p className="mt-4 text-gray-500 text-sm max-w-lg">
              On 22nd January 2026, Dermas Apparel (Pvt) Ltd officially opened its doors — marking the beginning of a new chapter in Sri Lanka's garment industry.
            </p>
          </div>

          <div ref={gallReveal.ref} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* large left */}
            <div className="md:col-span-2"
              style={{ opacity: gallReveal.visible ? 1 : 0, transform: gallReveal.visible ? "translateY(0)" : "translateY(40px)", transition: "all 0.65s ease 0ms" }}>
              <PhotoCard src="/speech.png" alt="Director delivering speech" caption="Director's Address" sub="Setting the vision for Dermas Apparel" wide />
            </div>
            {/* right */}
            <div style={{ opacity: gallReveal.visible ? 1 : 0, transform: gallReveal.visible ? "translateY(0)" : "translateY(40px)", transition: "all 0.65s ease 120ms" }}>
              <PhotoCard src="/inspection.png" alt="Quality inspection" caption="Production Inspection" sub="Reviewing garment quality on Day 1" />
            </div>
            {/* bottom row */}
            <div style={{ opacity: gallReveal.visible ? 1 : 0, transform: gallReveal.visible ? "translateY(0)" : "translateY(40px)", transition: "all 0.65s ease 200ms" }}>
              <PhotoCard src="/team.png" alt="Dermas Apparel team" caption="Our Team" sub="100+ dedicated garment workers" />
            </div>
            <div className="md:col-span-2"
              style={{ opacity: gallReveal.visible ? 1 : 0, transform: gallReveal.visible ? "translateY(0)" : "translateY(40px)", transition: "all 0.65s ease 300ms" }}>
              <PhotoCard src="/factory-sign.png" alt="Dermas Apparel signage" caption="Dermas Apparel (Pvt) Ltd" sub="Kolathenna, Bandarawela" wide />
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          CTA STRIP
      ══════════════════════════════ */}
      <section className="relative bg-black py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(220,38,38,0.08),_transparent_70%)]" />
        <Triangle className="absolute right-10 top-6 w-10 h-10 opacity-15 about-f2 pointer-events-none" color="#dc2626" />
        <Hex      className="absolute left-8 bottom-6 w-10 h-10 opacity-12 about-f3 pointer-events-none" color="#2563eb" />

        <div className="relative mx-auto max-w-3xl px-6 text-center flex flex-col items-center gap-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Ready to Partner With Us?</h2>
          <p className="text-gray-400 text-base leading-relaxed max-w-xl">
            Join the growing list of clients who trust Dermas Apparel for quality, reliability, and service. Let's build something great together.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="/contact"
              className="rounded-full bg-gradient-to-r from-red-600 to-red-700 px-8 py-3.5 text-sm font-bold text-white uppercase tracking-wide shadow-lg shadow-red-900/30 hover:from-red-500 hover:to-red-600 transition">
              Get a Quote
            </a>
            <a href="/manufacturing"
              className="rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-bold text-white uppercase tracking-wide hover:bg-white/10 transition">
              Our Capabilities
            </a>
          </div>
        </div>
      </section>

      {/* ── keyframes ── */}
      <style>{`
        @keyframes aboutSpin        { to { transform: rotate(360deg); } }
        @keyframes aboutSpinR       { to { transform: rotate(-360deg); } }
        @keyframes aboutFloat1 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-13px) rotate(7deg)} }
        @keyframes aboutFloat2 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-9px) rotate(-5deg)} }
        @keyframes aboutFloat3 { 0%,100%{transform:translateY(0) rotate(0deg)} 33%{transform:translateY(-7px) rotate(4deg)} 66%{transform:translateY(4px) rotate(-3deg)} }
        @keyframes aboutFloat4 { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-11px) scale(1.06)} }
        @keyframes aboutScan  { 0%{top:0%;opacity:0} 8%{opacity:1} 92%{opacity:0.5} 100%{top:100%;opacity:0} }
        @keyframes aboutFadeD { from{opacity:0;transform:translateY(-14px)} to{opacity:1;transform:translateY(0)} }
        @keyframes aboutFadeU { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes aboutShine { 0%{background-position:-200% center} 100%{background-position:200% center} }

        .about-spin   { animation: aboutSpin   22s linear infinite; }
        .about-spin-r { animation: aboutSpinR  16s linear infinite; }
        .about-f1     { animation: aboutFloat1  5s ease-in-out infinite; }
        .about-f2     { animation: aboutFloat2  6.5s ease-in-out infinite; }
        .about-f3     { animation: aboutFloat3  7s ease-in-out infinite; }
        .about-f4     { animation: aboutFloat4  5.5s ease-in-out infinite; }
        .about-scan   { animation: aboutScan 6s linear infinite; }
        .about-fade-d { animation: aboutFadeD 0.7s ease forwards; }
        .about-fade-u { animation: aboutFadeU 0.7s ease 0.1s both; }
        .about-fade-u2{ animation: aboutFadeU 0.7s ease 0.25s both; }
        .about-shine  { animation: aboutShine 2.8s ease-in-out infinite; background-size:200% 100%; }
      `}</style>
    </main>
  );
}
