"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Clock, Phone, Mail, Instagram, Facebook, Youtube, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Collections", href: "#" },
  { label: "Services", href: "/services" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Contact", href: "/contact" },
];

const services = [
  "Cut & Sew Manufacturing",
  "Export Garments",
  "Bulk Order Production",
  "Quality Control",
  "Custom Uniforms",
  "Sample Development",
];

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

export default function Footer() {
  const lineRef = useRef<HTMLDivElement>(null);
  const { ref: colsRef, visible } = useReveal(0.08);

  useEffect(() => {
    const el = lineRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) el.classList.add("f-line-in"); },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <footer className="relative bg-[#080809] text-gray-400 overflow-hidden">

      {/* ── bg glow blobs ── */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-red-700/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-blue-700/5 blur-3xl pointer-events-none" />

      {/* ── floating vectors ── */}
      {/* triangle top-right */}
      <svg className="absolute top-10 right-16 w-8 h-8 opacity-10 footer-float-1 pointer-events-none" viewBox="0 0 60 52" fill="none">
        <path d="M30 2 L58 50 H2 Z" stroke="#dc2626" strokeWidth="1.5" fill="#dc262610" />
      </svg>
      {/* hexagon bottom-left */}
      <svg className="absolute bottom-16 left-12 w-10 h-10 opacity-10 footer-float-2 pointer-events-none" viewBox="0 0 60 70" fill="none">
        <path d="M30 2 L58 17 L58 53 L30 68 L2 53 L2 17 Z" stroke="#2563eb" strokeWidth="1.5" fill="#2563eb08" />
      </svg>
      {/* plus center-right */}
      <svg className="absolute top-1/2 right-8 w-6 h-6 opacity-10 footer-float-3 pointer-events-none" viewBox="0 0 30 30" fill="none">
        <line x1="15" y1="2" x2="15" y2="28" stroke="white" strokeWidth="1.5" />
        <line x1="2" y1="15" x2="28" y2="15" stroke="white" strokeWidth="1.5" />
      </svg>
      {/* small circle */}
      <svg className="absolute bottom-10 right-1/3 w-5 h-5 opacity-8 footer-float-1 pointer-events-none" viewBox="0 0 40 40" fill="none">
        <circle cx="20" cy="20" r="16" stroke="#dc2626" strokeWidth="1" strokeDasharray="5 4" />
      </svg>

      {/* ── top gradient bar ── */}
      <div className="h-[3px] w-full bg-gradient-to-r from-red-700 via-red-500 to-blue-700" />

      {/* ── scan line ── */}
      <div className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/10 to-transparent footer-scan pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 md:px-12 lg:px-16 pt-14 pb-0">

        {/* ── columns ── */}
        <div ref={colsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-14">

          {/* Brand */}
          <div
            className="flex flex-col gap-5"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.6s ease 0ms, transform 0.6s ease 0ms",
            }}
          >
            <Link href="/" className="group flex items-center gap-3 w-fit">
              <div className="relative">
                <span className="absolute inset-0 rounded-full border border-red-600/25 animate-ping opacity-50" />
                <div className="relative h-14 w-14 flex-shrink-0 drop-shadow-[0_0_12px_rgba(220,38,38,0.35)] transition-transform duration-300 group-hover:scale-105">
                  <Image src="/logo.png" alt="Dermas Apparel Logo" fill className="object-contain" />
                </div>
              </div>
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-extrabold tracking-widest text-white uppercase">Dermas</span>
                <span className="text-[11px] font-medium tracking-[0.25em] text-red-500 uppercase">Apparel</span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-gray-500 max-w-[220px]">
              Premium garment exporter from Sri Lanka — crafting world-class apparel with passion and pride since 2026.
            </p>

            {/* Social */}
            <div className="flex gap-2.5">
              {[
                { icon: <Facebook className="w-4 h-4" />, href: "#", label: "Facebook" },
                { icon: <Instagram className="w-4 h-4" />, href: "#", label: "Instagram" },
                { icon: <Youtube className="w-4 h-4" />, href: "#", label: "YouTube" },
              ].map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  className="group flex h-9 w-9 items-center justify-center rounded-full border border-white/8 bg-white/4 text-gray-500 transition-all duration-200 hover:border-red-600/40 hover:bg-red-600/8 hover:text-red-400 hover:shadow-md hover:shadow-red-900/20"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick links */}
          <div
            className="flex flex-col gap-4"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.6s ease 100ms, transform 0.6s ease 100ms",
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="h-3 w-[3px] rounded-full bg-red-600" />
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Quick Links</h3>
            </div>
            <ul className="flex flex-col gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}
                    className="group flex items-center gap-2 text-sm text-gray-500 transition-all duration-200 hover:text-white hover:translate-x-1"
                  >
                    <ChevronRight className="w-3 h-3 text-red-700 transition-transform duration-200 group-hover:translate-x-0.5" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div
            className="flex flex-col gap-4"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.6s ease 200ms, transform 0.6s ease 200ms",
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="h-3 w-[3px] rounded-full bg-blue-600" />
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Our Services</h3>
            </div>
            <ul className="flex flex-col gap-2">
              {services.map((s) => (
                <li key={s} className="flex items-center gap-2 text-sm text-gray-500 hover:text-gray-300 transition-colors cursor-default">
                  <span className="h-1 w-1 rounded-full bg-red-600/70 flex-shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div
            className="flex flex-col gap-4"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.6s ease 300ms, transform 0.6s ease 300ms",
            }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="h-3 w-[3px] rounded-full bg-red-600" />
              <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-white">Contact Us</h3>
            </div>

            <ul className="flex flex-col gap-3.5">
              <li className="flex gap-2.5 group">
                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-red-600/10 border border-red-600/15 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-red-500" />
                </div>
                <span className="text-sm text-gray-500 leading-relaxed group-hover:text-gray-300 transition-colors">
                  Kolathenna, Heeloya Road,<br />Bandarawela 90100, Sri Lanka
                </span>
              </li>
              <li className="flex gap-2.5 group">
                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-red-600/10 border border-red-600/15">
                  <Clock className="w-3.5 h-3.5 text-red-500" />
                </div>
                <span className="text-sm text-gray-500 group-hover:text-gray-300 transition-colors">Mon – Sat: 8:00 AM – 5:00 PM</span>
              </li>
              <li className="flex gap-2.5">
                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-red-600/10 border border-red-600/15 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-red-500" />
                </div>
                <div className="flex flex-col gap-0.5">
                  <a href="tel:+94782000479" className="text-sm text-gray-500 hover:text-white transition-colors">+94 78 200 0479</a>
                  <a href="tel:+94771039230" className="text-sm text-gray-500 hover:text-white transition-colors">+94 77 103 9230</a>
                </div>
              </li>
              <li className="flex gap-2.5 group">
                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-lg bg-red-600/10 border border-red-600/15">
                  <Mail className="w-3.5 h-3.5 text-red-500" />
                </div>
                <a href="mailto:contact@dermasapparel.com" className="text-sm text-gray-500 hover:text-white transition-colors">
                  contact@dermasapparel.com
                </a>
              </li>
            </ul>

            <a href="/contact"
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-red-600 to-red-700 px-5 py-2.5 text-xs font-bold tracking-wide text-white uppercase shadow-md shadow-red-900/25 transition-all hover:from-red-500 hover:to-red-600 hover:shadow-red-700/30 hover:shadow-lg"
            >
              Get a Free Quote <ChevronRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* ── divider ── */}
        <div ref={lineRef} className="f-line h-px mb-5"
          style={{ background: "linear-gradient(90deg, transparent, rgba(220,38,38,0.3) 30%, rgba(37,99,235,0.3) 70%, transparent)" }}
        />

        {/* ── bottom bar ── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pb-8 text-xs text-gray-600">
          <p>© {new Date().getFullYear()} Dermas Apparel (Pvt) Ltd. All rights reserved.</p>
          <p className="flex items-center gap-1.5 text-gray-600">
            Developed by
            <a
              href="https://emediasolution.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-gray-500 hover:text-white transition-colors"
            >
              E Media Solution (Pvt) Ltd
            </a>
          </p>
        </div>
      </div>

      <style>{`
        /* divider expand */
        .f-line { transform: scaleX(0); transform-origin: left; transition: transform 1.2s ease; }
        .f-line-in { transform: scaleX(1); }

        /* floating shapes */
        @keyframes footerFloat1 {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-12px) rotate(6deg); }
        }
        @keyframes footerFloat2 {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50%      { transform: translateY(-9px) rotate(-5deg); }
        }
        @keyframes footerFloat3 {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-7px); }
        }
        .footer-float-1 { animation: footerFloat1 6s ease-in-out infinite; }
        .footer-float-2 { animation: footerFloat2 7s ease-in-out infinite; }
        .footer-float-3 { animation: footerFloat3 5s ease-in-out infinite; }

        /* scan */
        @keyframes footerScan {
          0%   { top: 0%; opacity: 0; }
          5%   { opacity: 1; }
          95%  { opacity: 0.5; }
          100% { top: 100%; opacity: 0; }
        }
        .footer-scan { animation: footerScan 8s linear infinite; }
      `}</style>
    </footer>
  );
}
