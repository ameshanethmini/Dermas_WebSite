"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  Award, Users, Factory, Globe, Scissors, Package,
  ShieldCheck, Shirt, MapPin, Clock, Phone, Mail,
  ChevronRight, ArrowRight, CheckCircle,
} from "lucide-react";
import HeroSlider from "@/components/HeroSlider";

/* ── reveal hook ── */
function useReveal(threshold = 0.1) {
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

/* ── counter ── */
function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const [n, setN] = useState(0);
  const { ref, visible } = useReveal(0.3);
  useEffect(() => {
    if (!visible) return;
    let cur = 0; const step = Math.ceil(to / 55);
    const t = setInterval(() => { cur += step; if (cur >= to) { setN(to); clearInterval(t); } else setN(cur); }, 28);
    return () => clearInterval(t);
  }, [visible, to]);
  return <span ref={ref}>{n}{suffix}</span>;
}

const services = [
  { icon: Scissors,    title: "Cut & Sew Manufacturing", desc: "End-to-end cutting and sewing on premium JUKI industrial machines with precision at every station.", color: "#dc2626" },
  { icon: Package,     title: "Bulk Order Production",   desc: "High-volume production runs with consistent quality and on-time delivery for global buyers.",          color: "#2563eb" },
  { icon: Globe,       title: "Export Garments",         desc: "International export-standard garments, compliant with buyer specs and ready for global dispatch.",     color: "#dc2626" },
  { icon: ShieldCheck, title: "Quality Control",         desc: "Multi-stage QC checkpoints throughout production — zero compromise on our defect standards.",           color: "#2563eb" },
  { icon: Shirt,       title: "Custom Uniforms",         desc: "Branded workwear tailored to your identity — logo, colour match, durable fabrics, bulk sizing.",       color: "#dc2626" },
  { icon: Award,       title: "Sample Development",      desc: "Accurate pre-production prototypes developed fast so you can approve before committing to full run.",    color: "#2563eb" },
];

export default function HomeClient() {
  const aboutReveal    = useReveal(0.08);
  const statsReveal    = useReveal(0.1);
  const servReveal     = useReveal(0.06);
  const mfgReveal      = useReveal(0.08);
  const dirReveal      = useReveal(0.08);
  const infoReveal     = useReveal(0.06);
  const ctaReveal      = useReveal(0.1);

  return (
    <main className="w-full">

      {/* ════════════════════════════
          HERO
      ════════════════════════════ */}
      <section className="relative min-h-screen bg-black flex items-center overflow-hidden">
        <HeroSlider />
        <div className="relative z-20 mx-auto w-full max-w-7xl px-6 py-32 md:px-12 lg:px-20">
          <div className="flex flex-col gap-7 max-w-2xl">
            <span className="inline-block self-start rounded-full border border-red-600/40 bg-red-600/10 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">
              Est. 2026 · Bandarawela, Sri Lanka
            </span>
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight tracking-tight text-white drop-shadow-xl">
              Dermas Apparel<br />
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-blue-400 bg-clip-text text-transparent">(Pvt) Ltd</span>
            </h1>
            <p className="max-w-lg text-base sm:text-lg leading-relaxed text-gray-300">
              Your trusted garment exporter — crafting world-class apparel with precision, passion, and pride from the heart of Sri Lanka.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <a href="/contact" className="rounded-full bg-gradient-to-r from-red-600 to-red-700 px-8 py-3.5 text-sm font-bold tracking-wide text-white uppercase shadow-xl shadow-red-900/40 transition hover:from-red-500 hover:to-red-600">
                Get a Quote
              </a>
              <a href="#about" className="rounded-full border border-white/20 bg-white/5 backdrop-blur-sm px-8 py-3.5 text-sm font-bold tracking-wide text-white uppercase transition hover:bg-white/10">
                Learn More
              </a>
            </div>
            <div className="flex gap-8 pt-6 border-t border-white/10 mt-2">
              {[{ value: "2026", label: "Founded" }, { value: "100+", label: "Team Members" }, { value: "Export", label: "Quality" }].map((s) => (
                <div key={s.label} className="flex flex-col gap-1">
                  <span className="text-3xl font-extrabold text-white">{s.value}</span>
                  <span className="text-xs text-gray-400 uppercase tracking-widest">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-gray-500 animate-bounce">
          <span className="text-[10px] tracking-widest uppercase">Scroll</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ════════════════════════════
          ABOUT
      ════════════════════════════ */}
      <section id="about" className="bg-white py-24">
        <div ref={aboutReveal.ref} className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* image */}
          <div className="relative"
            style={{ opacity: aboutReveal.visible ? 1 : 0, transform: aboutReveal.visible ? "translateX(0)" : "translateX(-40px)", transition: "all 0.7s ease" }}>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <Image src="/team.png" alt="Dermas Apparel Team" width={640} height={440} className="w-full object-cover" />
            </div>
            <div className="absolute -bottom-5 -right-4 bg-gradient-to-br from-red-600 to-red-700 text-white rounded-xl px-5 py-4 shadow-lg shadow-red-200 z-10">
              <p className="text-2xl font-extrabold leading-none">22.01</p>
              <p className="text-xs font-medium mt-1 opacity-90">Opening 2026</p>
            </div>
            {/* corner accents */}
            <div className="absolute top-0 left-0 h-10 w-10 border-t-2 border-l-2 border-red-500 rounded-tl-2xl" />
            <div className="absolute bottom-0 right-0 h-10 w-10 border-b-2 border-r-2 border-blue-500 rounded-br-2xl" />
          </div>

          {/* text */}
          <div className="flex flex-col gap-6"
            style={{ opacity: aboutReveal.visible ? 1 : 0, transform: aboutReveal.visible ? "translateX(0)" : "translateX(40px)", transition: "all 0.7s ease 0.15s" }}>
            <span className="self-start inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-red-600 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />Who We Are
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-snug">
              A World-Class Garment Factory<br />
              <span className="text-red-600">Right Here in Sri Lanka</span>
            </h2>
            <div className="h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
            <p className="text-gray-600 leading-relaxed">
              Dermas Apparel (Pvt) Ltd is a premium garment exporter based in Kolathenna, Bandarawela. We combine skilled craftsmanship with modern manufacturing to produce export-quality apparel for global markets.
            </p>
            <p className="text-gray-600 leading-relaxed">
              From concept to completion, our dedicated team ensures every piece meets the highest standards of quality, consistency, and ethical production — backed by a family-led vision of excellence.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { icon: <Award className="w-4 h-4" />, text: "Export Quality" },
                { icon: <Users className="w-4 h-4" />, text: "100+ Workforce" },
                { icon: <Factory className="w-4 h-4" />, text: "Modern Factory" },
                { icon: <Globe className="w-4 h-4" />, text: "Global Standards" },
              ].map((f) => (
                <div key={f.text} className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 hover:border-red-200 transition">
                  <span className="text-red-600">{f.icon}</span>
                  <span className="text-sm font-semibold text-gray-700">{f.text}</span>
                </div>
              ))}
            </div>
            <a href="/about" className="self-start inline-flex items-center gap-2 text-sm font-bold text-red-600 hover:gap-3 transition-all">
              Read Our Full Story <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════
          STATS BAND
      ════════════════════════════ */}
      <section className="bg-black py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(220,38,38,0.07),_transparent_70%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-600/20 to-transparent" />
        <div ref={statsReveal.ref} className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { to: 2026, suffix: "",     label: "Year Founded",    color: "#dc2626" },
            { to: 100,  suffix: "+",    label: "Team Members",    color: "#2563eb" },
            { to: 50,   suffix: "+",    label: "Machines",        color: "#dc2626" },
            { to: 7,    suffix: " days",label: "Production Steps",color: "#2563eb" },
          ].map((s, i) => (
            <div key={s.label}
              style={{ opacity: statsReveal.visible ? 1 : 0, transform: statsReveal.visible ? "translateY(0)" : "translateY(24px)", transition: `all 0.55s ease ${i * 100}ms` }}
              className="flex flex-col items-center gap-2">
              <span className="text-4xl sm:text-5xl font-extrabold" style={{ color: s.color }}>
                <Counter to={s.to} suffix={s.suffix} />
              </span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">{s.label}</span>
              <div className="h-px w-8 rounded-full mt-1" style={{ background: s.color, opacity: 0.4 }} />
            </div>
          ))}
        </div>
      </section>

      {/* ════════════════════════════
          SERVICES PREVIEW
      ════════════════════════════ */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          <div className="flex flex-col items-center text-center mb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-red-600 uppercase mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />What We Offer
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Our Services</h2>
            <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
            <p className="mt-4 text-gray-500 text-sm max-w-lg">
              From sampling to bulk export — we cover every step of the garment manufacturing journey.
            </p>
          </div>

          <div ref={servReveal.ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.title}
                  className="group relative flex flex-col gap-4 rounded-2xl border border-gray-100 bg-gray-50 p-6 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                  style={{ opacity: servReveal.visible ? 1 : 0, transform: servReveal.visible ? "translateY(0)" : "translateY(36px)", transition: `all 0.55s ease ${i * 80}ms` }}>
                  {/* top accent */}
                  <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: `linear-gradient(90deg, ${s.color}, transparent)` }} />
                  {/* bg watermark icon */}
                  <div className="absolute -bottom-3 -right-3 opacity-[0.04]" style={{ color: s.color }}>
                    <Icon strokeWidth={1} style={{ width: 80, height: 80 }} />
                  </div>

                  <div className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ background: `${s.color}12`, border: `1px solid ${s.color}25`, color: s.color }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-extrabold text-gray-900 text-sm">{s.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{s.desc}</p>
                  <div className="mt-auto h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                    style={{ background: `linear-gradient(90deg, ${s.color}, transparent)` }} />
                </div>
              );
            })}
          </div>

          <div className="flex justify-center mt-10">
            <a href="/services" className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-7 py-3 text-sm font-bold text-gray-700 hover:border-red-300 hover:text-red-600 transition">
              View All Services <ChevronRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════
          MANUFACTURING PREVIEW
      ════════════════════════════ */}
      <section className="bg-gray-50 py-24">
        <div ref={mfgReveal.ref} className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* text */}
          <div className="flex flex-col gap-6"
            style={{ opacity: mfgReveal.visible ? 1 : 0, transform: mfgReveal.visible ? "translateX(0)" : "translateX(-40px)", transition: "all 0.7s ease" }}>
            <span className="self-start inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-blue-700 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />Our Factory
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-snug">
              Modern Manufacturing<br />
              <span className="text-blue-700">Built for Scale</span>
            </h2>
            <div className="h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
            <p className="text-gray-600 leading-relaxed">
              Our purpose-built factory in Bandarawela runs on premium JUKI industrial sewing machines, operated by a trained workforce of 100+ skilled garment professionals.
            </p>
            <ul className="flex flex-col gap-3">
              {[
                "50+ JUKI industrial sewing machines",
                "Dedicated cutting, sewing & QC floors",
                "Multi-stage quality inspection process",
                "Scalable capacity for bulk orders",
                "On-time delivery commitment",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-sm text-gray-700">
                  <CheckCircle className="w-4 h-4 text-red-600 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
            <a href="/manufacturing" className="self-start inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-700 px-7 py-3 text-sm font-bold text-white uppercase shadow-md hover:from-red-500 hover:to-red-600 transition">
              Explore Our Factory <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          {/* photo grid */}
          <div className="grid grid-cols-2 gap-4"
            style={{ opacity: mfgReveal.visible ? 1 : 0, transform: mfgReveal.visible ? "translateX(0)" : "translateX(40px)", transition: "all 0.7s ease 0.15s" }}>
            {[
              { src: "/factory-1.png", span: "col-span-2", h: "h-52" },
              { src: "/factory-2.png", span: "",           h: "h-44" },
              { src: "/factory-3.png", span: "",           h: "h-44" },
            ].map(({ src, span, h }) => (
              <div key={src} className={`group relative overflow-hidden rounded-xl ${span} ${h} shadow-md`}>
                <Image src={src} alt="Factory" fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:768px) 100vw, 33vw" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════
          DIRECTOR BANNER
      ════════════════════════════ */}
      <section className="relative overflow-hidden bg-black py-0">
        <div ref={dirReveal.ref} className="grid grid-cols-1 lg:grid-cols-2 min-h-[480px]">
          {/* photo */}
          <div className="relative h-72 lg:h-auto"
            style={{ opacity: dirReveal.visible ? 1 : 0, transition: "opacity 0.8s ease" }}>
            <Image src="/speech.png" alt="Director Address" fill className="object-cover object-top" sizes="50vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-black lg:block hidden" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent lg:hidden" />
          </div>

          {/* text */}
          <div className="flex flex-col justify-center gap-6 px-8 md:px-14 py-16"
            style={{ opacity: dirReveal.visible ? 1 : 0, transform: dirReveal.visible ? "translateX(0)" : "translateX(40px)", transition: "all 0.7s ease 0.2s" }}>
            <span className="self-start inline-flex items-center gap-2 rounded-full border border-red-600/30 bg-red-600/10 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />Director's Message
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-snug">
              A Vision of <br />
              <span className="bg-gradient-to-r from-red-500 to-blue-400 bg-clip-text text-transparent">Excellence & Growth</span>
            </h2>
            <blockquote className="border-l-4 border-red-600 pl-5 italic text-gray-300 leading-relaxed text-sm">
              "Our mission is to position Dermas Apparel as a benchmark for quality garment manufacturing in Sri Lanka — not just for today, but for generations to come."
            </blockquote>
            <p className="text-gray-400 text-sm leading-relaxed">
              With a hands-on leadership style and deep commitment to quality, our director leads every aspect of operations — from the factory floor to client relationships.
            </p>
            <a href="/about" className="self-start inline-flex items-center gap-2 text-sm font-bold text-red-400 hover:text-red-300 hover:gap-3 transition-all">
              Meet Our Team <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════
          CONTACT INFO CARDS
      ════════════════════════════ */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          <div className="flex flex-col items-center text-center mb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-blue-700 uppercase mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />Find Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Visit Our Factory</h2>
            <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
          </div>

          <div ref={infoReveal.ref} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: MapPin, label: "Address", dark: false, accent: "#dc2626",
                content: <p className="text-sm font-semibold text-gray-800 leading-relaxed">Kolathenna, Heeloya Road,<br />Bandarawela 90100</p>,
                cta: <a href="https://maps.app.goo.gl/C8bXBTuaqo9Vw6fA6" target="_blank" rel="noreferrer" className="mt-auto text-xs font-bold text-red-600 uppercase tracking-wide hover:underline">View on Map →</a>,
              },
              {
                icon: Clock, label: "Working Hours", dark: false, accent: "#2563eb",
                content: <><p className="text-sm font-semibold text-gray-800">Monday – Saturday</p><p className="text-sm text-gray-600">Open · Closes 5:00 PM</p></>,
                cta: <span className="mt-auto inline-flex items-center gap-2 text-xs font-bold text-green-600"><span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />Currently Open</span>,
              },
              {
                icon: Phone, label: "Phone", dark: false, accent: "#dc2626",
                content: <><p className="text-sm font-semibold text-gray-800">+94 78 200 0479</p><p className="text-sm text-gray-600">+94 77 103 9230</p></>,
                cta: <a href="tel:+94782000479" className="mt-auto text-xs font-bold text-red-600 uppercase tracking-wide hover:underline">Call Now →</a>,
              },
              {
                icon: Mail, label: "Business Enquiries", dark: true, accent: "#dc2626",
                content: <><p className="text-sm font-semibold text-white leading-relaxed">Looking to partner with us?</p><p className="text-xs text-red-200 mt-1">Get export pricing & samples</p></>,
                cta: <a href="/contact" className="mt-auto inline-flex items-center justify-center rounded-full bg-white px-5 py-2 text-xs font-bold text-red-600 uppercase hover:bg-red-50 transition">Get a Quote →</a>,
              },
            ].map(({ icon: Icon, label, dark, accent, content, cta }, i) => (
              <div key={label}
                className={`flex flex-col gap-4 rounded-2xl p-6 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 ${dark ? "bg-gradient-to-br from-red-600 to-red-700" : "bg-white border border-gray-100"}`}
                style={{ opacity: infoReveal.visible ? 1 : 0, transform: infoReveal.visible ? "translateY(0)" : "translateY(32px)", transition: `all 0.55s ease ${i * 90}ms` }}>
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${dark ? "bg-white/15 text-white" : ""}`}
                  style={dark ? {} : { background: `${accent}12`, color: accent }}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <p className={`text-xs font-semibold uppercase tracking-widest mb-1 ${dark ? "text-red-200" : "text-gray-400"}`}>{label}</p>
                  {content}
                </div>
                {cta}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════
          TEAM BANNER
      ════════════════════════════ */}
      <section className="relative h-[480px] overflow-hidden">
        <Image src="/team.png" alt="Dermas Apparel Team" fill className="object-cover object-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center px-8 md:px-20 max-w-2xl">
          <span className="rounded-full border border-red-500/40 bg-red-500/10 self-start px-4 py-1 text-xs font-semibold tracking-[0.2em] text-red-400 uppercase mb-4">
            Our People
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            Powered by <br />Dedicated People
          </h2>
          <p className="text-gray-300 text-base leading-relaxed max-w-md">
            100+ skilled garment workers, quality supervisors, and production managers united by one goal — excellence in every stitch.
          </p>
          <a href="/about" className="mt-6 self-start inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-6 py-2.5 text-sm font-bold text-white uppercase hover:bg-white/20 transition">
            Our Story <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      {/* ════════════════════════════
          CTA
      ════════════════════════════ */}
      <section ref={ctaReveal.ref} className="relative bg-black py-24 overflow-hidden text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(220,38,38,0.08),_transparent_70%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />
        <div className="relative mx-auto max-w-2xl px-6 flex flex-col items-center gap-6"
          style={{ opacity: ctaReveal.visible ? 1 : 0, transform: ctaReveal.visible ? "translateY(0)" : "translateY(30px)", transition: "all 0.65s ease" }}>
          <span className="inline-flex items-center gap-2 rounded-full border border-red-600/30 bg-red-600/10 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-red-400 uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />Start Today
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Ready to Start Your Order?</h2>
          <p className="text-gray-400 text-base leading-relaxed">
            Contact Dermas Apparel today for competitive pricing, fast turnaround, and export-quality garments.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="/contact" className="rounded-full bg-gradient-to-r from-red-600 to-red-700 px-8 py-4 text-sm font-bold text-white uppercase shadow-lg shadow-red-900/30 hover:from-red-500 hover:to-red-600 transition">
              Contact Us Now
            </a>
            <a href="/services" className="rounded-full border border-white/15 bg-white/5 px-8 py-4 text-sm font-bold text-white uppercase hover:bg-white/10 transition">
              Our Services
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
