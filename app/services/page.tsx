import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services | Sammy-Go Multi-Purpose",
  description:
    "Clearing and forwarding, supply of goods, building installation, transportation, oil and gas contracting, customer representation, and cleaning services from Sammy-Go Multi-Purpose Investment Nig. Ltd.",
};

const serviceImages: Record<string, string> = {
  "01": "/images/clearing.jpg",
  "02": "/images/supply-black.jpg",
  "03": "/images/construction.jpg",
  "04": "/images/transport.jpg",
  "05": "/images/oil.jpg",
  "06": "/images/customer-black.jpg",
  "07": "/images/cleaning-black.jpg",
};

export default function ServicesPage() {
  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen">
      {/* Immersive Header */}
      <section className="relative h-[55vh] min-h-[450px] w-full flex flex-col justify-end overflow-hidden pb-16 bg-slate-900">
        <Image
          src="/images/clearing.jpg"
          alt="Sammy-Go Services Overview"
          fill
          priority
          unoptimized
          className="object-cover object-center scale-105"
        />
        <div className="absolute inset-0 bg-slate-950/60" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-slate-900/80 px-4 py-1.5 mb-4 shadow-md backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300 font-bold">
              Our Expertise Areas
            </span>
          </div>
          <h1 className="max-w-4xl font-display text-4xl font-black text-white sm:text-5xl md:text-6xl tracking-tight leading-tight">
            Multi-sector services, handled with manifest-grade discipline.
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-200 leading-relaxed font-medium">
            Every engagement is scoped, tracked, and delivered by a dedicated team that treats your project with utmost precision and accountability.
          </p>
        </div>
      </section>

      {/* Editorial Services Showcase */}
      <section className="py-20 bg-slate-50">
        <div className="mx-auto max-w-7xl px-5 lg:px-8 space-y-16">
          {SERVICES.map((service, idx) => {
            const isEven = idx % 2 === 0;
            const imgPath = serviceImages[service.code] || "/images/construction.jpg";
            return (
              <div
                key={service.code}
                id={service.code}
                className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-white border border-slate-200 shadow-xl group hover:shadow-2xl transition-all duration-300"
              >
                {/* Image Panel */}
                <div className={`relative h-[380px] sm:h-[450px] lg:h-auto lg:min-h-[500px] w-full lg:col-span-6 overflow-hidden ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <Image 
                    src={imgPath} 
                    alt={service.title} 
                    fill 
                    unoptimized
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-slate-950/20 group-hover:bg-slate-950/10 transition-colors duration-500" />
                </div>
                
                {/* Content Panel */}
                <div className={`flex flex-col justify-center p-8 sm:p-12 lg:p-16 lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-indigo-600 mb-4 flex items-center gap-3">
                    <span className="w-8 h-[2px] bg-indigo-600"></span>
                    Node {service.code}
                  </div>

                  <h3 className="font-display text-3xl sm:text-4xl font-black leading-tight text-slate-900 mb-4 tracking-tight">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6">
                    {service.summary}
                  </p>

                  <p className="text-slate-500 text-sm leading-relaxed mb-8 pt-4 border-t border-slate-100">
                    {service.detail}
                  </p>

                  <div className="mt-auto">
                    <Link 
                      href="/contact"
                      className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-white shadow-md hover:bg-indigo-600 transition-all"
                    >
                      Request Quote for {service.title}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* CTA Footer */}
      <section className="bg-slate-900 text-white py-24 relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-5 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-950/80 px-4 py-1.5 mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-indigo-300 font-bold">
              Tailored Execution
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-6">
            Tell us the job and we will scope the right combination of services.
          </h2>
          <p className="text-slate-300 text-base sm:text-lg max-w-xl mx-auto mb-10">
            Our operations team responds within 24 hours with an actionable execution proposal.
          </p>
          <Link
            href="/contact"
            className="inline-block rounded-full bg-indigo-600 px-10 py-5 text-sm font-bold uppercase tracking-widest text-white shadow-xl hover:bg-indigo-500 hover:scale-105 transition-all"
          >
            Initiate Project Brief
          </Link>
        </div>
      </section>
    </div>
  );
}

