import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Sammy-Go Multi-Purpose Investment Nig. Ltd. Office at 1 SAMMY-GO STREET, OFF COMPREHENSIVE ROAD, OKUGBE OKPELLA,  EDO STATE.",
};

const MAP_QUERY = encodeURIComponent(
  "1 SAMMY-GO STREET, OFF COMPREHENSIVE ROAD, OKUGBE OKPELLA, EDO STATE, NIGERIA"
);

const CONTACT_ITEMS = [
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    label: "Headquarters",
    value: "1 SAMMY-GO STREET, OFF COMPREHENSIVE ROAD, OKUGBE OKPELLA,  EDO STATE.",
    href: null,
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: "Official Phone Line",
    value: "08054969278",
    href: "tel:+2348054969278",
  },
  {
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: "Email Address",
    value: "info@sammygomultipurpose.com",
    href: "mailto:info@sammygomultipurpose.com",
  },
];

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Banner */}
      <section className="relative bg-slate-900 overflow-hidden">
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8 pt-36 pb-20">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-950/80 px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300 font-bold">Open for Business</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-tight max-w-2xl">
            Let&apos;s build something{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-blue-300">massive</span>{" "}
            together.
          </h1>
          <p className="mt-5 text-base sm:text-lg text-slate-300 max-w-xl leading-relaxed">
            Send us your project brief and our operations team will respond within 24 hours or call us directly.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          {/* Left: Contact Info + Map */}
          <div className="lg:col-span-2 space-y-10">

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-600 font-bold mb-6">Contact Information</p>
              <div className="space-y-4">
                {CONTACT_ITEMS.map((item, i) => (
                  <div key={i} className="group flex items-start gap-4 p-4 rounded-2xl border border-slate-200 bg-white hover:border-indigo-400 hover:shadow-lg transition-all duration-300">
                    <div className="shrink-0 w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                      {item.icon}
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-slate-500 mb-1">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-sm font-semibold text-slate-900 hover:text-indigo-600 transition-colors break-all">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-semibold text-slate-900 leading-relaxed">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="font-mono text-[0.6rem] uppercase tracking-widest text-slate-500">CAC Registered</p>
                <p className="text-sm font-bold text-slate-900">RC: 1789650</p>
              </div>
            </div>

            {/* Map */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <div className="bg-slate-900 px-4 py-3 flex items-center justify-between text-white">
                <span className="font-mono text-xs uppercase tracking-widest text-slate-300">1 Sammy-Go Street, Okugbe Okpella, Edo State</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400" />
              </div>
              <iframe
                title="Sammy-Go office location"
                src={`https://www.google.com/maps?q=${MAP_QUERY}&output=embed`}
                width="100%"
                height="240"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Right: Form */}
          <div className="lg:col-span-3">
            <div className="rounded-3xl border border-slate-200 bg-white shadow-xl overflow-hidden">
              <div className="px-8 pt-8 pb-6 border-b border-slate-200 bg-slate-50">
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-2 h-2 rounded-full bg-indigo-600" />
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-600 font-bold">Send a Message</span>
                </div>
                <h2 className="font-display text-2xl font-black text-slate-900 tracking-tight">Start your project brief</h2>
                <p className="mt-1 text-sm text-slate-600">Fill in the form below and we will get back to you within 24 hours.</p>
              </div>
              <div className="p-8">
                <ContactForm />
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

