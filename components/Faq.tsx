"use client";

import { useState } from "react";
import { FAQS } from "@/lib/data";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="divide-y divide-paper/15 border-y border-paper/15">
      {FAQS.map((item, i) => {
        const open = openIndex === i;
        return (
          <div key={item.q}>
            <button
              onClick={() => setOpenIndex(open ? -1 : i)}
              aria-expanded={open}
              className="flex w-full items-center justify-between gap-6 py-6 text-left"
            >
              <span className="font-display text-lg font-medium text-paper">
                {item.q}
              </span>
              <span
                aria-hidden="true"
                className={`shrink-0 font-mono text-lg text-rust transition-transform ${open ? "rotate-45" : ""}`}
              >
                +
              </span>
            </button>
            {open && (
              <p className="max-w-2xl pb-6 text-sm leading-relaxed text-paper/70">
                {item.a}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
