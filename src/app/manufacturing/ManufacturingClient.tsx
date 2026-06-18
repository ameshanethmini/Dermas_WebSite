"use client";

import { useEffect, useRef, useState } from "react";
import { Cog, Zap, Users, ShieldCheck, BarChart3, Clock, ChevronRight, CheckCircle, ArrowRight } from "lucide-react";
import FactorySlider from "@/components/FactorySlider";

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
function Counter({ to, suffix = "", prefix = "" }: { to: number; suffix?: string; prefix?: string }) {
  const [count, setCount] = useState(0);
  const { ref, visible } = useReveal(0.3);
  useEffect(() => {
    if (!visible) return;
    let n = 0;
    const step = Math.ceil(to / 60);
    const t = setInterval(() => { n += step; if (n >= to) { setCount(to); clearInterval(t); } else setCount(n); }, 25);
    return () => clearInterval(t);
  }, [visible, to]);
  return <span ref={ref}>{prefix}{count}{suffix}</span>;
}

/* ── SVGs ── */
function LightBeam({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 600" fill="none" preserveAspectRatio="none">
      <defs>
        <linearGradient id="mb1" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#dc2626" stopOpacity="0.18" /><stop offset="1" stopColor="#dc2626" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="mb2" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#2563eb" stopOpacity="0.14" /><stop offset="1" stopColor="#2563eb" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="100,0 165,600 35,600" fill="url(#mb1)" />
      <polygon points="100,0 210,600 70,600" fill="url(#mb2)" opacity="0.5" />
    </svg>
  );
}
function OrbitRings({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 300" fill="none">
      <defs>
        <linearGradient id="mog" x1="0" y1="0" x2="300" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#dc2626" stopOpacity="0.7" /><stop offset="1" stopColor="#2563eb" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <circle cx="150" cy="150" r="130" stroke="url(#mog)" strokeWidth="1"   strokeDasharray="12 8" />
      <circle cx="150" cy="150" r="95"  stroke="url(#mog)" strokeWidth="0.7" strokeDasharray="6 10" opacity="0.5" />
      <circle cx="150" cy="150" r="58"  stroke="url(#mog)" strokeWidth="0.5" strokeDasharray="4 12" opacity="0.3" />
    </svg>
  );
}
const Tri = ({ className, color="#dc2626" }: { className?:string; color?:string }) => (
  <svg className={className} viewBox="0 0 60 52" fill="none"><path d="M30 2 L58 50 H2 Z" stroke={color} strokeWidth="1.5" fill={`${color}10`}/></svg>
);
const Hex = ({ className, color="#2563eb" }: { className?:string; color?:string }) => (
  <svg className={className} viewBox="0 0 60 70" fill="none"><path d="M30 2 L58 17 L58 53 L30 68 L2 53 L2 17 Z" stroke={color} strokeWidth="1.5" fill={`${color}08`}/></svg>
);
const PlusIcon = ({ className, color="#fff" }: { className?:string; color?:string }) => (
  <svg className={className} viewBox="0 0 30 30" fill="none">
    <line x1="15" y1="2" x2="15" y2="28" stroke={color} strokeWidth="1.5"/>
    <line x1="2" y1="15" x2="28" y2="15" stroke={color} strokeWidth="1.5"/>
  </svg>
);

/* ── process steps ── */
const process = [
  { step: "01", title: "Order Intake & Consultation", desc: "We begin by understanding your exact requirements — fabric type, quantity, design specifications, delivery timeline and quality expectations.", color: "#dc2626" },
  { step: "02", title: "Sample Development",          desc: "Our sample team creates accurate prototypes for your approval before committing to full production — minimising risk and maximising accuracy.", color: "#2563eb" },
  { step: "03", title: "Fabric & Trim Sourcing",      desc: "We source high-quality fabrics and trims that meet your specifications, conducting intake inspection before any material enters the production line.", color: "#dc2626" },
  { step: "04", title: "Cutting & Marker Making",     desc: "Precision pattern cutting using industrial machinery ensures accurate sizing, minimal fabric wastage and consistency across all units.", color: "#2563eb" },
  { step: "05", title: "Sewing & Assembly",           desc: "Our team of skilled sewers on JUKI industrial machines assemble each garment to spec — with line supervisors monitoring quality at every station.", color: "#dc2626" },
  { step: "06", title: "Quality Control & Finishing", desc: "Every garment passes through our multi-stage QC process — checking measurements, stitching, finishing and appearance before packing.", color: "#2563eb" },
  { step: "07", title: "Packing & Dispatch",          desc: "Finished garments are packed per buyer specifications and prepared for export dispatch — on time, every time.", color: "#dc2626" },
];

/* ── capabilities ── */
const capabilities = [
  { icon: Cog,        title: "JUKI Industrial Machines",   desc: "Premium JUKI sewing machines delivering consistent, high-quality stitching at scale.", accent: "#dc2626" },
  { icon: Users,      title: "100+ Skilled Workers",       desc: "A trained, dedicated local workforce experienced in all aspects of garment manufacturing.", accent: "#2563eb" },
  { icon: Zap,        title: "Fast Turnaround",            desc: "Efficient production planning and workflow management ensures tight timelines are met.", accent: "#dc2626" },
  { icon: ShieldCheck,title: "Multi-Stage QC",             desc: "Quality checkpoints throughout the production line — from fabric to final packed garment.", accent: "#2563eb" },
  { icon: BarChart3,  title: "Scalable Capacity",          desc: "Flexible production capacity that scales up to meet bulk order demands efficiently.", accent: "#dc2626" },
  { icon: Clock,      title: "On-Time Delivery",           desc: "We take delivery commitments seriously — planning backwards from your deadline.", accent: "#2563eb" },
];

/* ═══════ PROCESS SECTION ═══════ */
function ProcessSection() {
  const { ref, visible } = useReveal(0.04);

  return (
    <section className="bg-white py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">

        {/* heading */}
        <div className="flex flex-col items-center text-center mb-16">
          <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-red-600 uppercase mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />How We Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Production Process</h2>
          <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
          <p className="mt-4 text-gray-500 text-sm max-w-lg">
            From your first enquiry to the final dispatch — every step is managed with precision and care.
          </p>
        </div>

        {/* cards grid */}
        <div ref={ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {process.map((p, i) => (
            <div
              key={p.step}
              className="group relative flex flex-col gap-4 rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-400"
              style={{
                opacity:   visible ? 1 : 0,
                transform: visible ? "translateY(0) scale(1)" : "translateY(40px) scale(0.97)",
                transition: `opacity 0.55s ease ${i * 75}ms, transform 0.55s ease ${i * 75}ms, box-shadow 0.3s ease, translate 0.3s ease`,
              }}
            >
              {/* top accent line */}
              <div className="absolute top-0 left-6 right-6 h-[3px] rounded-b-full"
                style={{ background: `linear-gradient(90deg, ${p.color}, ${p.color === "#dc2626" ? "#2563eb" : "#dc2626"})` }} />

              {/* step number bubble */}
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl font-extrabold text-sm text-white shadow-md"
                  style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}bb)` }}>
                  {p.step}
                </div>
                {/* connector dots for visual flow */}
                {i < process.length - 1 && (
                  <div className="hidden xl:flex gap-1 ml-auto opacity-30">
                    <span className="h-1 w-1 rounded-full" style={{ background: p.color }} />
                    <span className="h-1 w-1 rounded-full" style={{ background: p.color }} />
                    <span className="h-1 w-1 rounded-full" style={{ background: p.color }} />
                  </div>
                )}
              </div>

              {/* text */}
              <div className="flex flex-col gap-1.5">
                <h3 className="font-extrabold text-gray-900 text-sm leading-snug">{p.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{p.desc}</p>
              </div>

              {/* bottom hover bar */}
              <div className="absolute bottom-0 left-0 w-0 group-hover:w-full h-[3px] rounded-b-2xl transition-all duration-500"
                style={{ background: `linear-gradient(90deg, ${p.color}, ${p.color === "#dc2626" ? "#2563eb" : "#dc2626"})` }} />

              {/* bg number watermark */}
              <span className="absolute bottom-3 right-4 text-5xl font-extrabold select-none pointer-events-none opacity-[0.04]"
                style={{ color: p.color }}>{p.step}</span>
            </div>
          ))}
        </div>

        {/* flow arrow line — desktop */}
        <div className="hidden lg:flex items-center justify-center mt-10 gap-2 text-xs text-gray-400 font-semibold uppercase tracking-widest">
          <span className="h-px flex-1 bg-gradient-to-r from-red-300 to-blue-300 opacity-40" />
          <span className="px-4 py-1.5 rounded-full border border-gray-200 bg-gray-50">End-to-End Production Flow</span>
          <span className="h-px flex-1 bg-gradient-to-l from-red-300 to-blue-300 opacity-40" />
        </div>
      </div>
    </section>
  );
}

/* ═══════ PAGE ═══════ */
export default function ManufacturingClient() {
  const processReveal = useReveal(0.05);
  const capReveal     = useReveal(0.08);
  const ctaReveal     = useReveal(0.1);

  return (
    <main className="w-full">

      {/* HERO */}
      <section className="relative bg-[#060608] overflow-hidden pt-28 pb-24">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_-10%,_rgba(220,38,38,0.16),_transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_85%_110%,_rgba(37,99,235,0.13),_transparent)]" />
        <LightBeam className="absolute top-0 left-1/3 w-48 h-full opacity-50 pointer-events-none" />
        <OrbitRings className="absolute -right-16 -top-16 w-80 h-80 opacity-20 mfg-spin pointer-events-none" />
        <OrbitRings className="absolute -left-20 bottom-4  w-60 h-60 opacity-12 mfg-spin-r pointer-events-none" />
        <Tri className="absolute top-20 left-[8%]   w-9 h-9  opacity-25 mfg-f1 pointer-events-none" color="#dc2626" />
        <Hex className="absolute top-14 right-[18%] w-11 h-11 opacity-20 mfg-f2 pointer-events-none" color="#2563eb" />
        <Tri className="absolute bottom-20 right-[10%] w-7 h-7 opacity-18 mfg-f3 pointer-events-none" color="#2563eb" />
        <PlusIcon className="absolute top-1/3 left-[5%] w-6 h-6 opacity-15 mfg-f2 pointer-events-none" />
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/20 to-transparent mfg-scan pointer-events-none" />

        <svg className="absolute bottom-0 left-0 right-0 w-full pointer-events-none" viewBox="0 0 1440 70" preserveAspectRatio="none">
          <path d="M0,35 C240,70 480,0 720,35 C960,70 1200,10 1440,35 L1440,70 L0,70 Z" fill="white" />
        </svg>

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center flex flex-col items-center gap-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-red-600/30 bg-red-600/8 px-5 py-1.5 mfg-fade-d">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.25em] text-red-400 uppercase">Inside Our Factory</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight mfg-fade-u">
            <span className="text-white">Our </span>
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-blue-500 bg-clip-text text-transparent">Manufacturing</span>
              <span className="absolute inset-0 overflow-hidden pointer-events-none">
                <span className="absolute inset-0 mfg-shine" style={{ background: "linear-gradient(105deg,transparent 35%,rgba(255,255,255,0.3) 50%,transparent 65%)", backgroundSize:"200% 100%" }} />
              </span>
            </span>
          </h1>
          <p className="max-w-xl text-gray-400 text-base leading-relaxed mfg-fade-u2">
            A modern, purpose-built garment factory in the highlands of Sri Lanka — equipped with industrial machines, skilled workers, and end-to-end production capabilities.
          </p>
          <div className="flex items-center gap-2 text-xs text-gray-600 mfg-fade-u2">
            <a href="/" className="hover:text-white transition">Home</a>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-400">Manufacturing</span>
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

      {/* FACTORY GALLERY SLIDER */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          <div className="flex flex-col items-center text-center mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-red-600 uppercase mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />Inside the Factory
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Our Facility</h2>
            <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
          </div>
          <FactorySlider />
        </div>
      </section>

      {/* CAPABILITIES */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          <div className="flex flex-col items-center text-center mb-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-blue-700 uppercase mb-4">
              <span className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" />What We Can Do
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">Core Capabilities</h2>
            <div className="mt-4 h-1 w-14 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
          </div>

          <div ref={capReveal.ref} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((c, i) => {
              const Icon = c.icon;
              return (
                <div key={c.title}
                  className="group flex flex-col gap-4 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm hover:-translate-y-1 hover:shadow-lg transition-all duration-300"
                  style={{ opacity: capReveal.visible ? 1 : 0, transform: capReveal.visible ? "translateY(0)" : "translateY(32px)", transition: `all 0.55s ease ${i * 80}ms` }}>
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ background: `${c.accent}12`, border: `1px solid ${c.accent}25`, color: c.accent }}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-gray-900 text-sm mb-1">{c.title}</h3>
                    <p className="text-xs text-gray-500 leading-relaxed">{c.desc}</p>
                  </div>
                  <div className="h-px w-0 group-hover:w-full transition-all duration-500 rounded-full"
                    style={{ background: `linear-gradient(90deg, ${c.accent}, transparent)` }} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCTION PROCESS */}
      <ProcessSection />

      {/* STATS */}
      <section className="bg-black py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(220,38,38,0.06),_transparent_70%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-600/20 to-transparent" />
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { to: 100, suffix: "+",        label: "Skilled Workers",  color: "#dc2626" },
            { to: 50,  suffix: "+",        label: "JUKI Machines",    color: "#2563eb" },
            { to: 7,   suffix: "",         label: "Production Steps", color: "#dc2626" },
            { to: 5,   suffix: " days/wk", label: "Operating Days",   color: "#2563eb" },
          ].map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-2">
              <span className="text-4xl sm:text-5xl font-extrabold" style={{ color: s.color }}>
                <Counter to={s.to} suffix={s.suffix} />
              </span>
              <span className="text-xs text-gray-500 uppercase tracking-widest">{s.label}</span>
              <div className="h-px w-8 rounded-full mt-1" style={{ background: s.color, opacity: 0.4 }} />
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaReveal.ref} className="relative bg-black py-20 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(220,38,38,0.08),_transparent_70%)]" />
        <Tri className="absolute right-10 top-6 w-10 h-10 opacity-15 mfg-f2 pointer-events-none" color="#dc2626" />
        <Hex className="absolute left-8 bottom-6 w-10 h-10 opacity-12 mfg-f3 pointer-events-none" color="#2563eb" />
        <div className="relative mx-auto max-w-3xl px-6 text-center flex flex-col items-center gap-6"
          style={{ opacity: ctaReveal.visible ? 1 : 0, transform: ctaReveal.visible ? "translateY(0)" : "translateY(30px)", transition: "all 0.65s ease" }}>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">See Our Factory in Action</h2>
          <p className="text-gray-400 text-base leading-relaxed max-w-xl">
            Interested in visiting our facility or learning more about our production capabilities? Get in touch and we'll arrange everything.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <a href="/contact" className="rounded-full bg-gradient-to-r from-red-600 to-red-700 px-8 py-3.5 text-sm font-bold text-white uppercase tracking-wide shadow-lg shadow-red-900/30 hover:from-red-500 hover:to-red-600 transition">
              Schedule a Visit
            </a>
            <a href="/services" className="rounded-full border border-white/15 bg-white/5 px-8 py-3.5 text-sm font-bold text-white uppercase tracking-wide hover:bg-white/10 transition">
              Our Services
            </a>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes mfgSpin  { to { transform: rotate(360deg); } }
        @keyframes mfgSpinR { to { transform: rotate(-360deg); } }
        @keyframes mfgF1 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-13px) rotate(7deg)} }
        @keyframes mfgF2 { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-9px) rotate(-5deg)} }
        @keyframes mfgF3 { 0%,100%{transform:translateY(0) rotate(0deg)} 33%{transform:translateY(-7px) rotate(4deg)} 66%{transform:translateY(4px) rotate(-3deg)} }
        @keyframes mfgScan { 0%{top:0%;opacity:0} 8%{opacity:1} 92%{opacity:0.5} 100%{top:100%;opacity:0} }
        @keyframes mfgFadeD { from{opacity:0;transform:translateY(-14px)} to{opacity:1;transform:translateY(0)} }
        @keyframes mfgFadeU { from{opacity:0;transform:translateY(18px)} to{opacity:1;transform:translateY(0)} }
        @keyframes mfgShine { 0%{background-position:-200% center} 100%{background-position:200% center} }
        .mfg-spin   { animation: mfgSpin   22s linear infinite; }
        .mfg-spin-r { animation: mfgSpinR  16s linear infinite; }
        .mfg-f1     { animation: mfgF1  5s ease-in-out infinite; }
        .mfg-f2     { animation: mfgF2  6.5s ease-in-out infinite; }
        .mfg-f3     { animation: mfgF3  7s ease-in-out infinite; }
        .mfg-scan   { animation: mfgScan 6s linear infinite; }
        .mfg-fade-d { animation: mfgFadeD 0.7s ease forwards; }
        .mfg-fade-u { animation: mfgFadeU 0.7s ease 0.1s both; }
        .mfg-fade-u2{ animation: mfgFadeU 0.7s ease 0.25s both; }
        .mfg-shine  { animation: mfgShine 2.8s ease-in-out infinite; background-size:200% 100%; }
      `}</style>
    </main>
  );
}
