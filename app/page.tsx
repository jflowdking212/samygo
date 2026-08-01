import Link from "next/link";
import Image from "next/image";
import { SERVICES } from "@/lib/data";
import Eyebrow from "@/components/Eyebrow";

const STATS = [
  { label: "Active Nodes", value: "14" },
  { label: "Successful Deployments", value: "2.4K+" },
  { label: "Partner Network", value: "85" },
];

export default function Home() {
  const editorialServices = [
    { ...SERVICES[0], image: "/images/clearing.jpg" },
    { ...SERVICES[4], image: "/images/oil.jpg" },
    { ...SERVICES[3], image: "/images/transport.jpg" },
    { ...SERVICES[2], image: "/images/construction.jpg" },
  ];

  const otherServices = [SERVICES[1], SERVICES[5], SERVICES[6]];

  return (
    <div className="relative min-h-screen bg-white selection:bg-accent selection:text-white">
      {/* 1. IMMERSIVE HERO SECTION */}
      <section className="relative pt-24 pb-16 md:py-0 h-auto md:h-screen min-h-[450px] md:min-h-[850px] w-full flex items-start md:items-center justify-center overflow-hidden">
        <Image 
          src="/images/hero.jpg" 
          alt="Modern Industrial Logistics" 
          fill
          priority
          className="object-cover scale-105 animate-slow-zoom" 
        />
        <div className="absolute inset-0 bg-ink/70" /> {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
        
        <div className="relative z-10 mx-auto w-full max-w-8xl px-6 lg:px-10 flex flex-col items-start justify-center h-full pt-20">
          <div className="mb-6 animate-fade-in-up" style={{animationDelay: '0.2s'}}>
            <Eyebrow light>
              Core Directives
            </Eyebrow>
          </div>
          <h1 className="max-w-4xl font-display text-3xl font-extrabold tracking-tighter text-white sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.05] animate-fade-in-up" style={{animationDelay: '0.4s'}}>
            <span className="whitespace-nowrap">Sammy-Go <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent-light">Multi-Purpose</span></span><br/>
            Investment Nig. Ltd
          </h1>
          <p className="mt-4 md:mt-8 max-w-xl text-base md:text-lg leading-relaxed text-white/80 animate-fade-in-up" style={{animationDelay: '0.6s'}}>
            From oil procurement to access control, and transport to construction that holds: 
            we project-manage the massive, hard and moving.
          </p>
          
          <div className="mt-12 flex flex-wrap items-center gap-5 animate-fade-in-up" style={{animationDelay: '0.8s'}}>
            <Link
              href="/contact"
              className="rounded-full bg-accent px-6 py-3 md:px-10 md:py-5 font-body text-xs md:text-sm font-bold uppercase tracking-wider md:tracking-widest text-white transition-all hover:bg-white hover:text-ink hover:scale-105 shadow-xl hover:shadow-white/20 active:scale-95"
            >
              Initiate Project
            </Link>
          </div>

          {/* New Floating Professional Info Box */}
          <div className="mt-16 w-full max-w-4xl hidden md:grid grid-cols-3 gap-6 animate-fade-in-up" style={{animationDelay: '1s'}}>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 transition-all hover:bg-white/10">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                <span className="text-accent text-lg">⚡</span>
              </div>
              <h4 className="text-white font-display font-bold text-lg mb-2">Dedicated Experts</h4>
              <p className="text-white/60 text-sm leading-relaxed">
                Coordinating every clearance, delivery, and site visit across our seven service lines.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 transition-all hover:bg-white/10">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                <span className="text-accent text-lg">⚙️</span>
              </div>
              <h4 className="text-white font-display font-bold text-lg mb-2">Precision Control</h4>
              <p className="text-white/60 text-sm leading-relaxed">
                State of the art operational nodes ensuring maximum throughput and minimal downtime.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 transition-all hover:bg-white/10">
              <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                <span className="text-accent text-lg">🌐</span>
              </div>
              <h4 className="text-white font-display font-bold text-lg mb-2">Global Standards</h4>
              <p className="text-white/60 text-sm leading-relaxed">
                Nigerian roots with world-class execution capabilities and asset management.
              </p>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 md:left-auto md:translate-x-0 md:right-8 lg:right-16 flex flex-col items-center gap-3 animate-fade-in-up" style={{animationDelay: '1.5s'}}>
          <span className="font-mono text-[0.65rem] uppercase tracking-widest text-white/50">Scroll to explore</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1/2 bg-accent animate-scroll-down" />
          </div>
        </div>
      </section>

      {/* 2. STATS BAR (Dark) */}
      <section className="bg-ink border-b border-white/10 relative z-20">
        <div className="mx-auto max-w-8xl px-4 md:px-6 py-8 md:py-12 lg:px-10">
          <dl className="grid grid-cols-3 gap-2 md:gap-12 divide-x divide-white/10">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col items-center justify-center px-1 md:px-0">
                <dt className="font-display text-2xl sm:text-3xl md:text-5xl font-extrabold text-white tracking-tight">
                  {s.value}
                </dt>
                <dd className="mt-1 md:mt-3 font-mono text-[0.5rem] sm:text-[0.6rem] md:text-[0.7rem] uppercase tracking-tighter sm:tracking-wider md:tracking-widest text-white/50 font-medium text-center leading-tight">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 3. EDITORIAL SERVICES SHOWCASE */}
      <section className="py-24 md:py-32 bg-white relative z-20">
        <div className="mx-auto max-w-8xl px-6 lg:px-10 mb-16 md:mb-24 text-center">
          <div className="mx-auto flex justify-center">
            <Eyebrow>Core Infrastructure</Eyebrow>
          </div>
          <h2 className="mt-6 font-display text-4xl font-extrabold text-ink sm:text-5xl md:text-6xl tracking-tighter">
            Operational capabilities.
          </h2>
        </div>

        <div className="flex flex-col gap-0 border-y border-line/50">
          {editorialServices.map((service, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div key={service.code} className="grid grid-cols-1 lg:grid-cols-2 group border-b border-line/50 last:border-0">
                <div className={`relative h-[50vh] md:h-[60vh] lg:h-[80vh] min-h-[400px] w-full overflow-hidden ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <Image 
                    src={service.image!} 
                    alt={service.title} 
                    fill 
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-ink/30 lg:bg-ink/20 group-hover:bg-transparent transition-colors duration-700" />
                </div>
                
                <div className={`flex flex-col justify-center p-8 md:p-16 lg:p-24 xl:p-32 bg-slate-50 transition-colors duration-500 group-hover:bg-white ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="font-mono text-xs font-bold uppercase tracking-widest text-accent mb-6 md:mb-8 flex items-center gap-3">
                    <span className="w-8 h-[1px] bg-accent"></span>
                    Node {service.code}
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl lg:text-5xl font-extrabold leading-tight text-ink mb-6 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-base md:text-lg leading-relaxed text-steel mb-10 max-w-lg">
                    {service.summary}
                  </p>
                  <Link 
                    href={`/services#${service.code}`}
                    className="inline-flex items-center gap-3 font-mono text-xs md:text-sm font-bold uppercase tracking-widest text-ink group-hover:text-accent transition-colors w-max pb-2 border-b-2 border-ink group-hover:border-accent"
                  >
                    Explore Module 
                    <span className="group-hover:translate-x-2 transition-transform">→</span>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. OTHER SERVICES - ACCORDION LIST */}
      <section className="py-24 md:py-32 bg-ink text-white">
        <div className="mx-auto max-w-8xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-16">
            <div className="lg:col-span-5">
              <Eyebrow light>Support Nodes</Eyebrow>
              <h2 className="mt-6 font-display text-4xl font-extrabold tracking-tighter sm:text-5xl leading-tight">
                Ancillary services for total integration.
              </h2>
              <p className="mt-6 text-lg text-white/70">
                Beyond heavy logistics, we provide crucial support services designed to keep your operations secure, clean, and compliant.
              </p>
            </div>
            
            <div className="lg:col-span-7 flex flex-col border-t border-white/20">
              {otherServices.map((service) => (
                <div key={service.code} className="group relative border-b border-white/20 py-8 md:py-10 hover:border-accent transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-6 cursor-pointer">
                  <div className="absolute inset-0 bg-gradient-to-r from-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                  
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 z-10 w-full">
                    <span className="font-mono text-sm font-bold text-accent">{service.code}</span>
                    <div className="flex-1">
                      <h3 className="font-display text-xl md:text-2xl font-bold tracking-tight text-white group-hover:text-accent transition-colors">
                        {service.title}
                      </h3>
                      <p className="mt-2 text-white/60 text-sm max-w-md leading-relaxed group-hover:text-white/90 transition-colors">
                        {service.summary}
                      </p>
                    </div>
                  </div>
                  
                  <Link href={`/services#${service.code}`} className="sm:flex shrink-0 w-10 h-10 md:w-12 md:h-12 rounded-full border border-white/20 items-center justify-center group-hover:bg-accent group-hover:border-accent group-hover:text-ink transition-all z-10 self-end sm:self-auto">
                    →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. ABOUT US / COMPANY OVERVIEW */}
      <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[200%] md:w-1/2 h-full bg-line/30 -skew-x-12 translate-x-1/4 pointer-events-none" />
        <div className="mx-auto max-w-8xl px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center">
            
            <div className="relative h-[400px] md:h-[600px] w-full rounded-3xl overflow-hidden shadow-2xl">
              <Image 
                src="/images/office-building.jpg" 
                alt="Sammy-Go Headquarters" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-ink/10 mix-blend-multiply" />
            </div>

            <div>
              <Eyebrow>The Engine Room</Eyebrow>
              <h2 className="mt-6 font-display text-4xl font-extrabold tracking-tighter text-ink sm:text-5xl md:text-6xl leading-tight">
                Nigerian roots.<br/>Global standards.
              </h2>
              <p className="mt-6 md:mt-8 text-base md:text-lg leading-relaxed text-steel max-w-lg">
                We are a dynamic, Nigerian-owned company headquartered in Okpella, Edo State, committed to delivering excellence across logistics, oil & gas, and construction. We transform massive physical challenges into seamless workflows for businesses ready to scale.
              </p>
              
              <div className="mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h4 className="font-display text-lg font-bold text-ink mb-2">Local Ground Nodes</h4>
                  <p className="text-sm text-steel leading-relaxed">Maintaining high-throughput relationships nationwide with a deep understanding of local terrain.</p>
                </div>
                <div>
                  <h4 className="font-display text-lg font-bold text-ink mb-2">Capital Deployment</h4>
                  <p className="text-sm text-steel leading-relaxed">Tailored investment and asset management across heavy logistics and energy sectors.</p>
                </div>
              </div>

              <Link
                href="/about"
                className="mt-10 md:mt-12 inline-flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-widest text-white bg-ink px-8 py-4 rounded-full hover:bg-accent transition-colors hover:scale-105 active:scale-95 shadow-xl hover:shadow-accent/20"
              >
                System Architecture →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA */}
      <section className="py-24 md:py-32 bg-white text-center relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl aspect-square bg-accent/5 rounded-full blur-3xl pointer-events-none" />
        <div className="mx-auto max-w-4xl px-6 relative z-10">
          <h2 className="font-display text-5xl font-extrabold text-ink sm:text-6xl md:text-7xl tracking-tighter mb-6 md:mb-8 leading-tight">
            Ready to execute?
          </h2>
          <p className="text-lg md:text-xl text-steel mb-10 md:mb-12 max-w-2xl mx-auto">
            Ping our network. We process requests within 24 hours.
          </p>
          <Link
            href="/contact"
            className="inline-block rounded-full bg-accent px-6 py-3 md:px-10 md:py-5 font-body text-xs md:text-sm font-bold uppercase tracking-widest text-white transition-all hover:scale-105 hover:shadow-2xl hover:shadow-accent/40 active:scale-95"
          >
            Open Connection
          </Link>
        </div>
      </section>
    </div>
  );
}
