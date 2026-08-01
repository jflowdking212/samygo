"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const NAVIGATION = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? "bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200 py-3"
            : "bg-white/90 backdrop-blur-sm border-b border-slate-200/80 py-4"
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex items-center justify-between gap-6">

            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 shrink-0 group" onClick={() => setMenuOpen(false)}>
              <div className="relative w-10 h-10 rounded-xl overflow-hidden bg-slate-100 ring-1 ring-slate-200 p-1 group-hover:ring-indigo-600 transition-all duration-300">
                <Image src="/logo.png" alt="Sammy-Go Logo" width={40} height={40} className="object-contain w-full h-full" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-black text-lg tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                  Sammy-Go
                </span>
                <span className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-slate-500 mt-0.5 hidden sm:block">
                  Multi-Purpose Nig. Ltd.
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
              {NAVIGATION.filter(n => n.name !== "Contact").map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`relative px-4 py-2 text-sm font-semibold rounded-lg transition-all duration-200 ${
                      isActive
                        ? "text-indigo-600 bg-indigo-50 font-bold"
                        : "text-slate-700 hover:text-slate-900 hover:bg-slate-100"
                    }`}
                  >
                    {item.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-indigo-600 rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Desktop Quick Contact & CTA */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Phone Direct */}
              <a href="tel:+2348054969278" className="text-xs font-mono text-slate-700 hover:text-indigo-600 transition-colors flex items-center gap-2 font-semibold">
                <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                08054969278
              </a>

              {/* CTA */}
              <Link
                href="/contact"
                className="relative inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-2.5 text-xs font-bold uppercase tracking-widest text-white shadow-md hover:bg-indigo-700 hover:scale-105 active:scale-95 transition-all duration-300"
              >
                Contact Us
              </Link>
            </div>

            {/* Mobile Hamburger */}
            <button
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="lg:hidden relative w-10 h-10 flex items-center justify-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 transition-all duration-200 shrink-0"
            >
              <div className="w-5 flex flex-col gap-[5px]">
                <span className={`h-[2px] bg-slate-900 rounded-full transition-all duration-300 origin-center ${menuOpen ? "rotate-45 translate-y-[3.5px]" : ""}`} />
                <span className={`h-[2px] bg-slate-900 rounded-full transition-all duration-300 ${menuOpen ? "opacity-0 scale-x-0" : ""}`} />
                <span className={`h-[2px] bg-slate-900 rounded-full transition-all duration-300 origin-center ${menuOpen ? "-rotate-45 -translate-y-[3.5px]" : ""}`} />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 lg:hidden transition-all duration-300 ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={() => setMenuOpen(false)}
      >
        <div className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm" />
      </div>

      <div
        className={`fixed top-20 left-0 right-0 z-50 lg:hidden transition-all duration-300 ${
          menuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
      >
        <div className="mx-4 rounded-2xl bg-white border border-slate-200 shadow-2xl overflow-hidden p-5">
          <nav className="flex flex-col gap-2">
            {NAVIGATION.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-semibold transition-all ${
                    isActive
                      ? "bg-indigo-600 text-white font-bold"
                      : "text-slate-800 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && <span className="w-2 h-2 rounded-full bg-white" />}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 pt-4 border-t border-slate-200 flex flex-col gap-3">
            <Link
              href="/contact"
              onClick={() => setMenuOpen(false)}
              className="w-full text-center rounded-xl bg-indigo-600 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-md"
            >
              Get in Touch
            </Link>
            <a href="tel:+2348054969278" className="text-center text-xs font-mono text-slate-700 font-semibold py-1 flex items-center justify-center gap-1.5">
              <svg className="w-3.5 h-3.5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              Call 08054969278
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

