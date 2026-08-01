"use client";

import Link from "next/link";
import { useState } from "react";

export default function MobileNav({
  items,
}: {
  items: { href: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 rounded-full border border-line bg-surface hover:border-neon transition-colors"
      >
        <span
          className={`block h-[1.5px] w-4 bg-white transition-transform ${open ? "translate-y-[3.5px] rotate-45" : ""}`}
        />
        <span
          className={`block h-[1.5px] w-4 bg-white transition-transform ${open ? "-translate-y-[3.5px] -rotate-45" : ""}`}
        />
      </button>

      {open && (
        <div className="absolute inset-x-0 top-[100%] border-b border-line bg-surface px-6 py-4 shadow-lg glass z-50">
          <nav className="flex flex-col gap-2 font-mono text-sm uppercase tracking-widest">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-4 py-4 text-white hover:bg-white/5 hover:text-neon"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="mt-4 rounded-full bg-neon px-4 py-4 text-center text-ink font-bold"
            >
              Connect
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
