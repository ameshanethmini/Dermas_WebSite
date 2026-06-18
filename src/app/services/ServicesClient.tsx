"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  Scissors, Package, Globe, ShieldCheck, Shirt, FlaskConical,
  ChevronRight, CheckCircle, ArrowRight,
} from "lucide-react";

/* ── shared reveal hook ── */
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

/* ── SVG decorations ── */
function LightBeam({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 600" fill="none" preserveAspectRatio="none">
      <defs>
        <linearGradient id="sb1" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#dc2626" stopOpacity="0.18" /><stop offset="1" stopColor="#dc2626" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="sb2" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#2563eb" stopOpacity="0.14" /><stop offset="1" stopColor="#2563eb" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="100,0 165,600 35,600" fill="url(#sb1)" />
      <polygon points="100,0 210,600 70,600" fill="url(#sb2)" opacity="0.5" />
    </svg>
  );
}
function OrbitRings({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 300" fill="none">
      <defs>
        <linearGradient id="sog" x1="0" y1="0" x2="300" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#dc2626" stopOpacity="0.7" /><stop offset="1" stopColor="#2563eb" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <circle cx="150" cy="150" r="130" stroke="url(#sog)" strokeWidth="1"   strokeDasharray="12 8" />
      <circle cx="150" cy="150" r="95"  stroke="url(#sog)" strokeWidth="0.7" strokeDasharray="6 10" opacity="0.5" />
      <circle cx="150" cy="150" r="58"  stroke="url(#sog)" strokeWidth="0.5" strokeDasharray="4 12" opacity="0.3" />
    </svg>
  );
}
const Tri = ({ className, color = "#dc2626" }: { className?: string; color?: string }) => (
  <svg className={className} viewBox="0 0 60 52" fill="none"><path d="M30 2 L58 50 H2 Z" stroke={color} strokeWidth="1.5" fill={`${color}10`} /></svg>
);
const Hex = ({ className, color = "#2563eb" }: { className?: string; color?: string }) => (
  <svg className={className} viewBox="0 0 60 70" fill="none"><path d="M30 2 L58 17 L58 53 L30 68 L2 53 L2 17 Z" stroke={color} strokeWidth="1.5" fill={`${color}08`} /></svg>
);
const PlusIcon = ({ className, color = "#fff" }: { className?: string; color?: string }) => (
  <svg className={className} viewBox="0 0 30 30" fill="none">
    <line x1="15" y1="2" x2="15" y2="28" stroke={color} strokeWidth="1.5" />
    <line x1="2"  y1="15" x2="28" y2="15" stroke={color} strokeWidth="1.5" />
  </svg>
);

/* ── services data ── */
const services = [
  {
    icon: Scissors,
    title: "Cut & Sew Manufacturing",
    tagline: "Precision from fabric to finished garment",
    desc: "Our core competency — we handle every step of the cut and sew process in-house. From pattern cutting to final stitching, our skilled team ensures precision and consistency across every unit.",
    features: ["In-house pattern cutting", "Industrial JUKI sewing machines", "Quality checked at each stage", "Consistent batch output"],
    accent: "#dc2626",
    photo: "/factory-2.png",
  },
  {
    icon: Package,
    title: "Bulk Order Production",
    tagline: "Scale with confidence",
    desc: "Whether you need 500 or 50,000 units, Dermas Apparel has the capacity and infrastructure to handle large-scale production runs while maintaining strict quality standards throughout.",
    features: ["High-volume capacity", "Consistent quality at scale", "On-time delivery guarantee", "Production tracking & reporting"],
    accent: "#2563eb",
    photo: "/factory-1.png",
  },
  {
    icon: Globe,
    title: "Export Garments",
    tagline: "Sri Lanka quality for global markets",
    desc: "We manufacture garments that meet international export standards, ensuring compliance with buyer specifications, quality audits, and delivery timelines for global clients.",
    features: ["International quality compliance", "Export documentation support", "Buyer specification adherence", "Global delivery ready"],
    accent: "#dc2626",
    photo: "/factory-4.png",
  },
  {
    icon: ShieldCheck,
    title: "Quality Control",
    tagline: "Zero compromise on standards",
    desc: "Every garment undergoes multi-stage quality inspection — from fabric intake through to final packaging. Our QC team ensures defect-free output before any order leaves our facility.",
    features: ["Multi-stage QC checkpoints", "Defect rate monitoring", "Fabric & trim inspection", "Final audit before dispatch"],
    accent: "#2563eb",
    photo: "/inspection.png",
  },
  {
    icon: Shirt,
    title: "Custom Uniforms",
    tagline: "Branded workwear built to last",
    desc: "From corporate uniforms to industrial workwear, we design and produce custom branded garments tailored to your organization's identity, comfort requirements, and durability needs.",
    features: ["Custom logo embroidery", "Brand colour matching", "Durable fabric selection", "Bulk sizing options"],
    accent: "#dc2626",
    photo: "/team.png",
  },
  {
    icon: FlaskConical,
    title: "Sample Development",
    tagline: "Perfect your design before production",
    desc: "Before committing to a full production run, our skilled sample team works closely with clients to develop accurate, production-ready prototypes that match your exact specifications.",
    features: ["Quick turnaround samples", "Specification-accurate prototypes", "Revision rounds available", "Pre-production approval"],
    accent: "#2563eb",
    photo: "/factory-3.png",
  },
];

/* ── service card ── */
function ServiceCard({ svc, index, visible }: { svc: typeof services[0]; index: number; visible: boolean }) {
  const [open, setOpen] = useState(false);
  const Icon = svc.icon;
  const isEven = index % 2 === 0;

  return (
    <div
      className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(48px)",
        transition: `all 0.65s ease ${index * 80}ms`,
      }}
    >
      {/* photo */}
      <div className={`relative group overflow-hidden rounded-2xl aspect-[16/10] shadow-xl ${isEven ? "lg:order-1" : "lg:order-2"}`}>
        <Image src={svc.photo} alt={svc.title} fill className="object-cover object-center transition-transform duration-700 group-hover:scale-105" sizes="(max-width:768px) 100vw, 50vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        {/* accent corner */}
        <div className="absolute top-0 left-0 h-10 w-10 border-t-2 border-l-2 rounded-tl-2xl" style={{ borderColor: svc.accent }} />
        <div className="absolute bottom-0 right-0 h-10 w-10 border-b-2 border-r-2 rounded-br-2xl" style={{ borderColor: svc.accent }} />
        {/* badge */}
        <div className="absolute top-4 right-4 rounded-full border px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white" style={{ borderColor: `${svc.accent}50`, background: `${svc.accent}20` }}>
          Service 0{index + 1}
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-1" style={{ background: `linear-gradient(90deg, ${svc.accent}, #2563eb)` }} />
      </div>

      {/* content */}
      <div className={`flex flex-col gap-5 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
        {/* icon + title */}
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl shadow-lg"
            style={{ background: `linear-gradient(135deg, ${svc.accent}22, ${svc.accent}08)`, border: `1px solid ${svc.accent}30`, color: svc.accent }}>
            <Icon className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: svc.accent }}>{svc.tagline}</p>
            <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900">{svc.title}</h3>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-gray-200 to-transparent" />

        <p className="text-gray-600 leading-relaxed text-sm">{svc.desc}</p>

        {/* features */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {svc.features.map((f) => (
            <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
              <CheckCircle className="w-4 h-4 flex-shrink-0" style={{ color: svc.accent }} />
              {f}
            </li>
          ))}
        </ul>

        <div className="flex gap-3 pt-1">
          <a href="/contact"
            className="inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold uppercase tracking-wide text-white shadow-md transition-all hover:shadow-lg"
            style={{ background: `linear-gradient(135deg, ${svc.accent}, ${svc.accent}cc)` }}>
            Request This Service <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

/* ═══════ PAGE ═══════ */
export default function ServicesClient() {
  const heroVisible = useReveal(0.05);
  const { ref: cardsRef, visible: cardsVisible } = useReveal(0.05);
  const ctaReveal = useReveal(0.1);

  return (
    <main className="w-full">

      {/* HERO */}
      <section className="relative bg-[#060608] overflow-hidden pt-28 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_-10%,_rgba(220,38,38,0.16),_transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_110%,_rgba(37,99,235,0.13),_transparent)]" />
        <LightBeam className="absolute top-0 left-1/3 w-48 h-full opacity-50 pointer-events-none" />
        <OrbitRings className="absolute -right-16 -top-16 w-80 h-80 opacity-20 svc-spin pointer-events-none" />
        <OrbitRings className="absolute -left-20 bottom-4 w-60 h-60 opacity-12 svc-spin-r pointer-events-none" />
        <Tri className="absolute top-20 left-[8%] w-9 h-9 opacity-25 svc-f1 pointer-events-none" color="#dc2626" />
        <Hex className="absolute top-14 right-[18%] w-11 h-11 opacity-20 svc-f2 pointer-events-none" color="#2563eb" />
        <Tri className="absolute bottom-20 right-[10%] w-7 h-7 opacity-18 svc-f3 pointer-events-none" color="#2563eb" />
        <PlusIcon className="absolute top-1/3 left-[5%] w-6 h-6 opacity-15 svc-f2 pointer-events-none" />
        <PlusIcon className="absolute bottom-1/3 right-[8%] w-5 h-5 opacity-12 svc-f1 pointer-events-none" color="#dc2626" />
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/20 to-transparent svc-scan pointer-events-none" />

        <svg className="absolute bottom-0 left-0 right-0 w-full pointer-events-none" viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path d="M0,35 C240,70 480,0 720,35 C960,70 1200,10 1440,35 L1440,70 L0,70 Z" fill="white" />
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-600/30 bg-red-600/8 px-5 py-1.5 svc-fade-d">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.25em] text-red-400 uppercase">What We Offer</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight svc-fade-u">
            <span className="text-white">Our </span>
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-blue-500 bg-clip-text text-transparent">Services</span>
              <span className="absolute inset-0 overflow-hidden pointer-events-none">
                <span className="absolute inset-0 svc-shine" style={{ background: "linear-gradient(105deg,transparent 35%,rgba(255,255,255,0.3) 50%,transparent 65%)", backgroundSize: "200% 100%" }} />
              </span>
            </span>
          </h1>
          <p className="max-w-xl text-gray-400 text-base leading-relaxed svc-fade-u2">
            From concept to finished garment — Dermas Apparel delivers end-to-end apparel manufacturing solutions with export-grade quality.
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-600 svc-fade-u2">
            <a href="/" className="hover:text-white transition">Home</a>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-400">Services</span>
          </div>
          <div className="flex items-center gap-3 mt-1">
            <div className="h-px w-14 bg-gradient-to-r from-transparent to-red-600/60" />
            <div className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse" />
            <div className="h-px w-8 bg-gradient-to-r from-red-600/50 to-blue-600/50" />
            <div className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" style={{ animationDelay: "0.5s" }} />
            <div className="h-px w-14 bg-gradient-to-l from-transparent to-blue-600/60" />
          </div>
        </div>
      </section>

      {/* SERVICE OVERVIEW PILLS */}
      <section className="bg-white py-12 border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          <div className="flex flex-wrap justify-center gap-3">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-700 hover:border-red-300 hover:text-red-600 transition cursor-default">
                  <Icon className="w-4 h-4" style={{ color: s.accent }} />
                  {s.title}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SERVICE CARDS */}
      <section className="bg-white py-20">
        <div ref={cardsRef} className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16 flex flex-col gap-24">
          {services.map((svc, i) => (
            <ServiceCard key={svc.title} svc={svc} index={i} visible={cardsVisible} />
          ))}
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          <div className="flex flex-col items-center text-center mb-14">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-red-600 uppercase mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">The Dermas Difference</h2>
            <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { n: "01", title: "Single-Roof Manufacturing", desc: "All processes under one roof — cutting, sewing, QC, packing — for faster turnaround and tighter quality control." },
              { n: "02", title: "JUKI Industrial Machines", desc: "We run on premium JUKI industrial sewing machines, delivering consistent stitch quality across every production run." },
              { n: "03", title: "Skilled Local Workforce", desc: "Our team of 100+ trained garment workers brings expertise, pride, and dedication to every order." },
              { n: "04", title: "Flexible Minimums", desc: "We accommodate both small sample orders and large bulk productions, giving clients the flexibility they need." },
              { n: "05", title: "Export-Ready Output", desc: "All garments are produced and packed to international export standards, ready for direct shipment." },
              { n: "06", title: "Direct Communication", desc: "Work directly with our production team — no middlemen, clear timelines, real-time updates." },
            ].map((item, i) => (
              <div key={item.n} className="group relative flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                <span className="text-4xl font-extrabold text-gray-100 group-hover:text-red-50 transition-colors">{item.n}</span>
                <div className="absolute top-6 left-6 text-4xl font-extrabold text-gray-100 select-none pointer-events-none" aria-hidden>{item.n}</div>
                <h3 className="font-extrabold text-gray-900 text-sm">{item.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                <div className="h-px w-0 group-hover:w-full transition-all duration-500 bg-gradient-to-r from-red-600 to-blue-600" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaReveal.ref} className="relative bg-black py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(220,38,38,0.08),_transparent_70%)]" />
        <Tri className="absolute right-10 top-6 w-10 h-10 opacity-15 svc-f2 pointer-events-none" color="#dc2626" />
        <Hex className="absolute left-8 bottom-6 w-10 h-10 opacity-12 svc-f3 pointer-events-none" color="#2563eb" />
        <div className="relative mx-auto max-w-3xl px-6 text-center flex flex-col items-center gap-6"
          style={{ opacity: ctaReveal.visible ? 1 : 0, transform: ctaReveal.visible ? "translateY(0)" : "translateY(30px)", transition: "all 0.65s ease" }}>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Ready to Place an Order?</h2>
          <p className="text-gray-400 text-base leading-relaxed max-w-xl">
            Tell us your requirements — fabric, quantity, design — and our team will get back to you with a competitive quote within 24 hours.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="/contact" className="rounded-full bg-gradient-to-r from-red-600 to-red-700 px-8 py-3.5 text-sm font-bold text-white uppercase tracking-wide shadow-lg shadow-red-900/30 hover:from-red-500 hover:to-red-600 transition">
              Get a Quote
            </a>
            <a href="/manufacturing" className="rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-bold text-white uppercase tracking-wide hover:bg-white/10 transition">
              Our Factory
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes svcSpin  { to { transform: rotate(360deg); } }
        @keyframes svcSpinR { to { transform: rotate(-360deg); } }
        @keyframes svcF1 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-13px) rotate(7deg)} }
        @keyframes svcF2 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-9px) rotate(-5deg)} }
        @keyframes svcF3 { 0%,100%{transform:translateY(0) rotate(0deg)} 33%{transform:translateY(-7px) rotate(4deg)} 66%{transform:translateY(4px) rotate(-3deg)} }
        @keyframes svcScan { 0%{top:0%;opacity:0} 8%{opacity:1} 92%{opacity:0.5} 100%{top:100%;opacity:0} }
        @keyframes svcFadeD { from{opacity:0;transform:translateY(-14px)} to{opacity:1;transform:translateY(0)} }
        @keyframes svcFadeU { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes svcShine { 0%{background-position:-200% center} 100%{background-position:200% center} }
        .svc-spin   { animation: svcSpin   22s linear infinite; }
        .svc-spin-r { animation: svcSpinR  16s linear infinite; }
        .svc-f1     { animation: svcF1 5s ease-in-out infinite; }
        .svc-f2     { animation: svcF2 6.5s ease-in-out infinite; }
        .svc-f3     { animation: svcF3 7s ease-in-out infinite; }
        .svc-scan   { animation: svcScan 6s linear infinite; }
        .svc-fade-d { animation: svcFadeD 0.7s ease forwards; }
        .svc-fade-u { animation: svcFadeU 0.7s ease 0.1s both; }
        .svc-fade-u2{ animation: svcFadeU 0.7s ease 0.25s both; }
        .svc-shine  { animation: svcShine 2.8s ease-in-out infinite; background-size:200% 100%; }
      `}</style>
    </main>
  );
}
