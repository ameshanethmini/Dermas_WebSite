"use client";

import { useState, useEffect, useRef } from "react";
import { MapPin, Clock, Phone, Mail, Send, CheckCircle, ChevronRight } from "lucide-react";

/* ── scroll reveal hook ── */
function useReveal(threshold = 0.15) {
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

/* ═══════════════════════════════════════════
   DECORATIVE SVG VECTORS
═══════════════════════════════════════════ */

/** animated dashed orbit rings */
function OrbitRings({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 300" fill="none">
      <defs>
        <linearGradient id="og1" x1="0" y1="0" x2="300" y2="300" gradientUnits="userSpaceOnUse">
          <stop stopColor="#dc2626" stopOpacity="0.8" />
          <stop offset="1" stopColor="#2563eb" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <circle cx="150" cy="150" r="130" stroke="url(#og1)" strokeWidth="1" strokeDasharray="12 8" />
      <circle cx="150" cy="150" r="100" stroke="url(#og1)" strokeWidth="0.8" strokeDasharray="6 10" opacity="0.6" />
      <circle cx="150" cy="150" r="68" stroke="url(#og1)" strokeWidth="0.6" strokeDasharray="4 12" opacity="0.35" />
      <circle cx="150" cy="150" r="6" fill="#dc2626" opacity="0.5" />
      {/* orbit dots */}
      <circle cx="280" cy="150" r="4" fill="#dc2626" opacity="0.7" />
      <circle cx="150" cy="20"  r="3" fill="#2563eb" opacity="0.7" />
      <circle cx="22"  cy="150" r="3" fill="#dc2626" opacity="0.5" />
    </svg>
  );
}

/** floating triangle */
function Triangle({ className, color = "#dc2626" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 52" fill="none">
      <path d="M30 2 L58 50 H2 Z" stroke={color} strokeWidth="1.5" fill={`${color}10`} />
    </svg>
  );
}

/** hexagon */
function Hex({ className, color = "#2563eb" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 70" fill="none">
      <path d="M30 2 L58 17 L58 53 L30 68 L2 53 L2 17 Z" stroke={color} strokeWidth="1.5" fill={`${color}08`} />
    </svg>
  );
}

/** cross / plus */
function Plus({ className, color = "#ffffff" }: { className?: string; color?: string }) {
  return (
    <svg className={className} viewBox="0 0 30 30" fill="none">
      <line x1="15" y1="2" x2="15" y2="28" stroke={color} strokeWidth="1.5" />
      <line x1="2" y1="15" x2="28" y2="15" stroke={color} strokeWidth="1.5" />
    </svg>
  );
}

/** light beam / ray */
function LightBeam({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 200 600" fill="none" preserveAspectRatio="none">
      <defs>
        <linearGradient id="beam1" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#dc2626" stopOpacity="0.25" />
          <stop offset="1" stopColor="#dc2626" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="beam2" x1="0" y1="0" x2="0" y2="1" gradientUnits="objectBoundingBox">
          <stop stopColor="#2563eb" stopOpacity="0.2" />
          <stop offset="1" stopColor="#2563eb" stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points="100,0 160,600 40,600" fill="url(#beam1)" />
      <polygon points="100,0 200,600 80,600" fill="url(#beam2)" opacity="0.5" />
    </svg>
  );
}

/** floating particle dots grid */
function ParticleDots({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 400 400" fill="none">
      {Array.from({ length: 8 }).map((_, r) =>
        Array.from({ length: 8 }).map((_, c) => (
          <circle
            key={`${r}-${c}`}
            cx={c * 50 + 25} cy={r * 50 + 25} r="1.5"
            fill="white" opacity={0.04 + (r + c) * 0.005}
          />
        ))
      )}
    </svg>
  );
}

function WaveVector() {
  return (
    <svg className="absolute bottom-0 left-0 right-0 w-full pointer-events-none" viewBox="0 0 1440 70" preserveAspectRatio="none">
      <path d="M0,35 C240,70 480,0 720,35 C960,70 1200,10 1440,35 L1440,70 L0,70 Z" fill="white" />
    </svg>
  );
}

const contactCards = [
  {
    icon: MapPin,
    title: "Our Location",
    lines: ["Kolathenna, Heeloya Road,", "Bandarawela 90100, Sri Lanka"],
    link: { label: "Get Directions", href: "https://maps.app.goo.gl/C8bXBTuaqo9Vw6fA6" },
    accent: "#dc2626",
    gradientFrom: "#991b1b",
    gradientTo: "#1e1e1e",
    badge: "SRI LANKA",
  },
  {
    icon: Phone,
    title: "Call Us",
    lines: ["+94 78 200 0479", "+94 77 103 9230"],
    link: { label: "Call Now", href: "tel:+94782000479" },
    accent: "#2563eb",
    gradientFrom: "#1d3a8a",
    gradientTo: "#0f0f1a",
    badge: "24H RESPONSE",
  },
  {
    icon: Mail,
    title: "Email Us",
    lines: ["contact@dermasapparel.com"],
    link: { label: "Send Email", href: "mailto:contact@dermasapparel.com" },
    accent: "#dc2626",
    gradientFrom: "#7f1d1d",
    gradientTo: "#0f0f0f",
    badge: "QUICK REPLY",
  },
  {
    icon: Clock,
    title: "Working Hours",
    lines: ["Monday – Saturday", "8:00 AM – 5:00 PM"],
    link: null,
    accent: "#64748b",
    gradientFrom: "#1e293b",
    gradientTo: "#0a0a0a",
    badge: "OPEN NOW",
  },
];

function ContactCards() {
  const { ref, visible } = useReveal(0.1);

  return (
    <section className="bg-white py-20 overflow-hidden">
      <div ref={ref} className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {contactCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <div
                key={card.title}
                className="group relative overflow-hidden rounded-2xl text-white cursor-default"
                style={{
                  background: `linear-gradient(145deg, ${card.gradientFrom}, ${card.gradientTo})`,
                  opacity: visible ? 1 : 0,
                  transform: visible ? "translateY(0)" : "translateY(48px)",
                  transition: `opacity 0.6s ease ${i * 120}ms, transform 0.6s ease ${i * 120}ms`,
                  boxShadow: visible
                    ? `0 20px 60px -10px ${card.accent}55, 0 4px 20px rgba(0,0,0,0.4)`
                    : "none",
                }}
              >
                {/* shimmer sweep on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.08) 50%, transparent 70%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmer 1.5s ease infinite",
                  }}
                />

                {/* accent top border */}
                <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-2xl"
                  style={{ background: `linear-gradient(90deg, ${card.accent}, transparent)` }} />

                {/* large faded bg icon */}
                <div className="absolute -bottom-4 -right-4 opacity-[0.07] pointer-events-none"
                  style={{ color: card.accent }}>
                  <Icon strokeWidth={1} style={{ width: 110, height: 110 }} />
                </div>

                <div className="relative z-10 flex flex-col gap-4 p-6">
                  {/* badge */}
                  <span className="self-start rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-widest uppercase"
                    style={{ background: `${card.accent}25`, color: card.accent, border: `1px solid ${card.accent}40` }}>
                    {card.badge}
                  </span>

                  {/* icon with animated ring */}
                  <div className="relative w-fit">
                    <div className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-60 transition-all duration-500"
                      style={{ boxShadow: `0 0 0 8px ${card.accent}30` }} />
                    <div className="flex h-12 w-12 items-center justify-center rounded-full"
                      style={{ background: `${card.accent}20`, border: `1px solid ${card.accent}40` }}>
                      <Icon className="w-5 h-5" style={{ color: card.accent }} />
                    </div>
                  </div>

                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] mb-2" style={{ color: `${card.accent}cc` }}>
                      {card.title}
                    </p>
                    {card.lines.map((l) => (
                      <p key={l} className="text-sm font-semibold text-white leading-relaxed">{l}</p>
                    ))}
                  </div>

                  {card.link ? (
                    <a
                      href={card.link.href}
                      target={card.link.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide transition-all duration-200 group-hover:gap-2.5"
                      style={{ color: card.accent }}
                    >
                      {card.link.label}
                      <ChevronRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
                    </a>
                  ) : (
                    <span className="mt-auto inline-flex items-center gap-2 text-xs font-bold"
                      style={{ color: card.accent }}>
                      <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: "#22c55e" }} />
                      Currently Open
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function ContactClient() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSent(true);
  }

  const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-sm text-gray-800 outline-none transition-all duration-200 placeholder:text-gray-400";
  const inputStyle = (name: string) =>
    `${inputBase} ${focused === name ? "border-red-500 shadow-md shadow-red-100 ring-2 ring-red-100" : "border-gray-200 hover:border-gray-300"}`;

  return (
    <main className="w-full">

      {/* ── HERO ── */}
      <section className="relative bg-[#060608] overflow-hidden pt-24 pb-20">

        {/* ── layered bg gradients ── */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_-10%,_rgba(220,38,38,0.18),_transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_80%_110%,_rgba(37,99,235,0.15),_transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_50%_50%,_rgba(255,255,255,0.02),_transparent)]" />

        {/* ── light beams ── */}
        <LightBeam className="absolute top-0 left-1/4 w-48 h-full opacity-60 pointer-events-none" />
        <LightBeam className="absolute top-0 right-1/4 w-32 h-full opacity-30 pointer-events-none scale-x-[-1]" />

        {/* ── particle dots ── */}
        <ParticleDots className="absolute inset-0 w-full h-full pointer-events-none" />

        {/* ── orbit rings ── */}
        <OrbitRings className="absolute -right-20 -top-20 w-96 h-96 opacity-25 animate-spin-slow pointer-events-none" />
        <OrbitRings className="absolute -left-28 bottom-0 w-72 h-72 opacity-15 animate-spin-slow-reverse pointer-events-none" />

        {/* ── floating geometric shapes ── */}
        <Triangle className="absolute top-20 left-[8%] w-10 h-10 opacity-30 animate-float-1 pointer-events-none" color="#dc2626" />
        <Triangle className="absolute bottom-24 right-[12%] w-7 h-7 opacity-20 animate-float-3 pointer-events-none" color="#2563eb" />
        <Hex className="absolute top-16 right-[18%] w-12 h-12 opacity-25 animate-float-2 pointer-events-none" color="#2563eb" />
        <Hex className="absolute bottom-20 left-[20%] w-8 h-8 opacity-20 animate-float-4 pointer-events-none" color="#dc2626" />
        <Plus className="absolute top-1/3 left-[5%] w-7 h-7 opacity-20 animate-float-2 pointer-events-none" color="#ffffff" />
        <Plus className="absolute top-1/4 right-[7%] w-5 h-5 opacity-15 animate-float-1 pointer-events-none" color="#dc2626" />
        <Plus className="absolute bottom-1/3 right-[22%] w-6 h-6 opacity-20 animate-float-3 pointer-events-none" color="#ffffff" />

        {/* ── horizontal scan line ── */}
        <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent animate-scan pointer-events-none" />

        {/* ── content ── */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center flex flex-col items-center gap-6">

          {/* animated badge */}
          <div className="relative inline-flex items-center gap-2 rounded-full border border-red-600/30 bg-red-600/8 px-5 py-1.5 animate-fade-down">
            <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.25em] text-red-400 uppercase">Get In Touch</span>
          </div>

          {/* heading with shine sweep */}
          <h1 className="relative text-5xl sm:text-6xl md:text-7xl font-extrabold leading-tight animate-fade-up">
            <span className="text-white">Contact </span>
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-red-500 via-red-400 to-blue-500 bg-clip-text text-transparent">
                Dermas Apparel
              </span>
              {/* shine sweep over gradient text */}
              <span className="absolute inset-0 overflow-hidden rounded-sm pointer-events-none">
                <span className="absolute inset-0 animate-text-shine"
                  style={{
                    background: "linear-gradient(105deg, transparent 35%, rgba(255,255,255,0.35) 50%, transparent 65%)",
                    backgroundSize: "200% 100%",
                  }}
                />
              </span>
            </span>
          </h1>

          <p className="max-w-lg text-gray-400 text-base leading-relaxed animate-fade-up-delay">
            Have a question or ready to start your order? Reach out — our team responds within 24 hours.
          </p>

          {/* breadcrumb */}
          <div className="flex items-center gap-2 text-xs text-gray-600 animate-fade-up-delay">
            <a href="/" className="hover:text-white transition">Home</a>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-400">Contact Us</span>
          </div>

          {/* animated divider */}
          <div className="flex items-center gap-3 mt-2">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-red-600/60 animate-grow-right" />
            <div className="h-1.5 w-1.5 rounded-full bg-red-600 animate-pulse" />
            <div className="h-px w-8 bg-gradient-to-r from-red-600/60 to-blue-600/60" />
            <div className="h-1.5 w-1.5 rounded-full bg-blue-600 animate-pulse" style={{ animationDelay: "0.5s" }} />
            <div className="h-px w-16 bg-gradient-to-r from-blue-600/60 to-transparent animate-grow-right" style={{ animationDelay: "0.3s" }} />
          </div>
        </div>

        <WaveVector />
      </section>

      {/* ── CARDS ── */}
      <ContactCards />

      {/* ── FORM + MAP ── */}
      <section className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16">
          {/* Section heading */}
          <div className="flex flex-col items-center text-center mb-14">
            <span className="rounded-full border border-red-200 bg-red-50 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-red-600 uppercase mb-4">
              Send a Message
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
              We'd Love to Hear From You
            </h2>
            <div className="mt-4 h-1 w-16 rounded-full bg-gradient-to-r from-red-600 to-blue-600" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

            {/* ── Contact Form ── */}
            <div className="bg-white rounded-3xl shadow-xl p-8 md:p-10 relative overflow-hidden">
              {/* bg decoration */}
              <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-red-50 opacity-60" />
              <div className="absolute -bottom-10 -left-10 w-32 h-32 rounded-full bg-blue-50 opacity-40" />

              {sent ? (
                <div className="relative z-10 flex flex-col items-center justify-center gap-5 py-16 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600 animate-bounce">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-gray-900">Message Sent!</h3>
                  <p className="text-gray-500 text-sm max-w-xs">
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSent(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                    className="rounded-full border border-gray-200 px-6 py-2 text-sm font-semibold text-gray-600 hover:border-red-300 hover:text-red-600 transition"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="relative z-10 flex flex-col gap-5">
                  <h3 className="text-xl font-extrabold text-gray-900 mb-1">Request a Quote</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Full Name *</label>
                      <input
                        name="name" required value={form.name} onChange={handleChange}
                        onFocus={() => setFocused("name")} onBlur={() => setFocused(null)}
                        placeholder="John Silva"
                        className={inputStyle("name")}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Email *</label>
                      <input
                        name="email" type="email" required value={form.email} onChange={handleChange}
                        onFocus={() => setFocused("email")} onBlur={() => setFocused(null)}
                        placeholder="you@example.com"
                        className={inputStyle("email")}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Phone</label>
                      <input
                        name="phone" value={form.phone} onChange={handleChange}
                        onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)}
                        placeholder="+94 7X XXX XXXX"
                        className={inputStyle("phone")}
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Subject *</label>
                      <select
                        name="subject" required value={form.subject} onChange={handleChange}
                        onFocus={() => setFocused("subject")} onBlur={() => setFocused(null)}
                        className={inputStyle("subject") + " cursor-pointer"}
                      >
                        <option value="">Select a topic</option>
                        <option>Request a Quote</option>
                        <option>Bulk Order Enquiry</option>
                        <option>Sample Request</option>
                        <option>Factory Visit</option>
                        <option>General Enquiry</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Message *</label>
                    <textarea
                      name="message" required rows={5} value={form.message} onChange={handleChange}
                      onFocus={() => setFocused("message")} onBlur={() => setFocused(null)}
                      placeholder="Tell us about your requirements — quantity, fabric type, delivery timeline..."
                      className={inputStyle("message") + " resize-none"}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-700 px-8 py-3.5 text-sm font-bold tracking-wide text-white uppercase shadow-lg shadow-red-200 transition hover:from-red-500 hover:to-red-600 disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <><Send className="w-4 h-4" /> Send Message</>
                    )}
                  </button>
                </form>
              )}
            </div>

            {/* ── Google Map ── */}
            <div className="flex flex-col gap-5">
              <div className="rounded-3xl overflow-hidden shadow-xl border border-gray-100 h-[420px] lg:h-full min-h-[420px]">
                <iframe
                  title="Dermas Apparel Location"
                  src="https://maps.google.com/maps?q=Kolathenna+Heeloya+Road+Bandarawela+90100+Sri+Lanka&output=embed&z=15"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "420px" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
              <a
                href="https://maps.app.goo.gl/C8bXBTuaqo9Vw6fA6"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-6 py-3 text-sm font-bold text-gray-700 shadow-sm transition hover:border-red-300 hover:text-red-600"
              >
                <MapPin className="w-4 h-4 text-red-500" />
                Open in Google Maps
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── BOTTOM STRIP ── */}
      <section className="bg-black py-10">
        <div className="mx-auto max-w-7xl px-6 md:px-12 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            Prefer to call? We&apos;re available Mon–Sat, 8 AM – 5 PM
          </p>
          <div className="flex gap-4">
            <a href="tel:+94782000479" className="flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-red-600/50 hover:text-red-400">
              <Phone className="w-4 h-4 text-red-500" /> +94 78 200 0479
            </a>
            <a href="tel:+94771039230" className="flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-red-600/50 hover:text-red-400">
              <Phone className="w-4 h-4 text-red-500" /> +94 77 103 9230
            </a>
          </div>
        </div>
      </section>

      <style>{`
        /* ── rotations ── */
        @keyframes spinSlow        { to { transform: rotate(360deg); } }
        @keyframes spinSlowReverse { to { transform: rotate(-360deg); } }
        .animate-spin-slow         { animation: spinSlow 22s linear infinite; }
        .animate-spin-slow-reverse { animation: spinSlowReverse 16s linear infinite; }

        /* ── card shimmer ── */
        @keyframes shimmer {
          0%   { background-position: 200% center; }
          100% { background-position: -200% center; }
        }

        /* ── hero text shine ── */
        @keyframes textShine {
          0%   { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .animate-text-shine {
          animation: textShine 2.8s ease-in-out infinite;
          background-size: 200% 100%;
        }

        /* ── floating shapes ── */
        @keyframes float1 {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-14px) rotate(8deg); }
        }
        @keyframes float2 {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          50%      { transform: translateY(-10px) rotate(-6deg); }
        }
        @keyframes float3 {
          0%,100% { transform: translateY(0px) rotate(0deg); }
          33%      { transform: translateY(-8px) rotate(5deg); }
          66%      { transform: translateY(5px) rotate(-4deg); }
        }
        @keyframes float4 {
          0%,100% { transform: translateY(0px) scale(1); }
          50%      { transform: translateY(-12px) scale(1.08); }
        }
        .animate-float-1 { animation: float1 5s ease-in-out infinite; }
        .animate-float-2 { animation: float2 6s ease-in-out infinite; }
        .animate-float-3 { animation: float3 7s ease-in-out infinite; }
        .animate-float-4 { animation: float4 5.5s ease-in-out infinite; }

        /* ── scan line ── */
        @keyframes scan {
          0%   { top: 0%; opacity: 0; }
          10%  { opacity: 1; }
          90%  { opacity: 0.6; }
          100% { top: 100%; opacity: 0; }
        }
        .animate-scan { animation: scan 5s linear infinite; }

        /* ── fade in ── */
        @keyframes fadeDown {
          from { opacity: 0; transform: translateY(-16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-down       { animation: fadeDown 0.7s ease forwards; }
        .animate-fade-up         { animation: fadeUp 0.7s ease 0.15s both; }
        .animate-fade-up-delay   { animation: fadeUp 0.7s ease 0.3s both; }

        /* ── divider grow ── */
        @keyframes growRight {
          from { width: 0; opacity: 0; }
          to   { opacity: 1; }
        }
        .animate-grow-right { animation: growRight 1s ease 0.5s both; }
      `}</style>
    </main>
  );
}
