"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Collections", href: "#" },
  { label: "Services", href: "/services" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-black shadow-lg shadow-black/40">
      {/* Top accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-red-700 via-red-500 to-blue-700" />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative h-12 w-12 flex-shrink-0 transition-transform duration-300 group-hover:scale-105">
            <Image
              src="/logo.png"
              alt="Dermas Apparel Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-xl font-extrabold tracking-widest text-white uppercase">
              Dermas
            </span>
            <span className="text-[11px] font-medium tracking-[0.25em] text-red-500 uppercase">
              Apparel
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative px-4 py-2 text-sm font-semibold tracking-wide text-gray-300 uppercase transition-colors duration-200 hover:text-white group"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 h-[2px] w-0 -translate-x-1/2 rounded-full bg-red-500 transition-all duration-300 group-hover:w-4/5" />
            </Link>
          ))}
        </nav>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-red-600 to-red-700 px-5 py-2 text-sm font-bold tracking-wide text-white uppercase shadow-md transition-all duration-200 hover:from-red-500 hover:to-red-600 hover:shadow-red-700/40 hover:shadow-lg"
          >
            Get a Quote
          </Link>

          {/* Hamburger – mobile/tablet */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="lg:hidden flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-md border border-white/10 bg-white/5 p-2 transition hover:bg-white/10"
          >
            <span
              className={`block h-[2px] w-5 rounded-full bg-white transition-all duration-300 ${
                menuOpen ? "translate-y-[7px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-5 rounded-full bg-white transition-all duration-300 ${
                menuOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-[2px] w-5 rounded-full bg-white transition-all duration-300 ${
                menuOpen ? "-translate-y-[7px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
          menuOpen ? "max-h-screen border-t border-white/10" : "max-h-0"
        }`}
      >
        <nav className="flex flex-col bg-[#0d0d0d] px-4 pb-6 pt-4 gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold tracking-wide text-gray-300 uppercase transition-colors duration-200 hover:bg-white/5 hover:text-white"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              {link.label}
            </Link>
          ))}

          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-4 flex items-center justify-center rounded-full bg-gradient-to-r from-red-600 to-red-700 px-5 py-3 text-sm font-bold tracking-wide text-white uppercase shadow-md hover:from-red-500 hover:to-red-600"
          >
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  );
}
