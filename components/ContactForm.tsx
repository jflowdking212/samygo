"use client";

import { useState, FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

const SERVICES = [
  "Clearing & Forwarding",
  "Haulage & Transport",
  "Oil & Gas Supply",
  "Construction & Engineering",
  "Security & Access Control",
  "Waste Management",
  "General Supplies",
  "Other",
];

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    // Honeypot
    if (data._got_bot_trap) {
      setStatus("success");
      form.reset();
      return;
    }

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center justify-center text-center py-12 px-4">
        <div className="w-16 h-16 rounded-full bg-green-50 border-2 border-green-200 flex items-center justify-center mb-6">
          <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="font-display text-xl font-black text-ink mb-2">Message Received!</h3>
        <p className="text-sm text-steel leading-relaxed max-w-sm mb-6">
          Thanks for reaching out. Our team will get back to you within one business day. For urgent requests, call{" "}
          <a href="tel:+2348054969278" className="text-accent font-semibold hover:underline">
            +234 805 496 9278
          </a>.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-2.5 font-mono text-xs uppercase tracking-widest text-steel hover:border-accent hover:text-accent transition-all"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Send Another Message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Honeypot */}
      <input
        type="text"
        name="_got_bot_trap"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] h-0 w-0 opacity-0"
        aria-hidden="true"
      />

      {/* Name + Email */}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name" name="name" required autoComplete="name" placeholder="John Adeyemi" />
        <Field label="Email Address" name="email" type="email" required autoComplete="email" placeholder="you@company.com" />
      </div>

      {/* Phone + Service */}
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone Number" name="phone" type="tel" autoComplete="tel" placeholder="+234 800 000 0000" />
        <div>
          <label className="block font-mono text-[0.65rem] uppercase tracking-[0.15em] text-steel mb-2">
            Service Required
          </label>
          <div className="relative">
            <select
              name="service"
              className="w-full appearance-none rounded-xl border border-line bg-slate-50/80 px-4 py-3 text-sm text-ink outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/10 focus:bg-white pr-10"
            >
              <option value="">Select a service*</option>
              {SERVICES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-steel">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Subject */}
      <Field label="Subject" name="subject" placeholder="Brief description of your project" />

      {/* Message */}
      <div>
        <label className="block font-mono text-[0.65rem] uppercase tracking-[0.15em] text-steel mb-2">
          Project Details <span className="text-accent">*</span>
        </label>
        <textarea
          name="message"
          required
          rows={5}
          placeholder="Describe your project, timeline, volume, and any specific requirements*"
          className="w-full rounded-xl border border-line bg-slate-50/80 px-4 py-3 text-sm text-ink outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/10 focus:bg-white resize-none placeholder:text-steel/50"
        />
      </div>

      {/* Error */}
      {status === "error" && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
          <svg className="w-4 h-4 text-red-500 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p className="text-sm text-red-700">{errorMsg}</p>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === "loading"}
        className="group w-full flex items-center justify-center gap-3 rounded-full bg-accent px-8 py-4 font-body text-sm font-bold uppercase tracking-widest text-white shadow-lg shadow-accent/25 transition-all hover:bg-accent-hover hover:shadow-accent/40 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:scale-100"
      >
        {status === "loading" ? (
          <>
            <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Sending*
          </>
        ) : (
          <>
            Send Message
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </>
        )}
      </button>

      <p className="text-center font-mono text-[0.6rem] uppercase tracking-widest text-steel/60">
        By submitting you agree to our privacy policy ?? We never spam
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
}) {
  return (
    <div>
      <label className="block font-mono text-[0.65rem] uppercase tracking-[0.15em] text-steel mb-2">
        {label} {required && <span className="text-accent">*</span>}
      </label>
      <input
        type={type}
        name={name}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="w-full rounded-xl border border-line bg-slate-50/80 px-4 py-3 text-sm text-ink outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/10 focus:bg-white placeholder:text-steel/50"
      />
    </div>
  );
}

