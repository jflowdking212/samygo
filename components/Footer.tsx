import Link from "next/link";
import Image from "next/image";

const NAVIGATION = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-slate-100 text-slate-700 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-slate-200">
          
          {/* Brand Info */}
          <div className="lg:col-span-5 space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-9 h-9 rounded-xl overflow-hidden bg-white p-1 ring-1 ring-slate-200">
                <Image src="/logo.png" alt="Sammy-Go Logo" width={36} height={36} className="object-contain w-full h-full" />
              </div>
              <span className="font-display font-black text-2xl tracking-tight text-slate-900">Sammy-Go</span>
            </Link>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              Nigeria&apos;s premier operations partner across clearing &amp; forwarding, haulage, oil &amp; gas contracting, and heavy building construction.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="font-mono text-xs text-slate-700 uppercase tracking-widest bg-white px-3 py-1 rounded-full border border-slate-200 font-bold">
                RC: 1789650
              </span>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs text-slate-600 font-semibold">Nationwide Coverage</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">Explore</h3>
            <ul className="space-y-3 text-sm">
              {NAVIGATION.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-slate-600 hover:text-indigo-600 transition-colors font-medium">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Links */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">Legal</h3>
            <ul className="space-y-3 text-sm font-medium">
              <li><Link href="/privacy" className="text-slate-600 hover:text-indigo-600 transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-slate-600 hover:text-indigo-600 transition-colors">Terms of Service</Link></li>
              <li><Link href="/compliance" className="text-slate-600 hover:text-indigo-600 transition-colors">Compliance</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-indigo-600">Headquarters</h3>
            <address className="text-sm not-italic leading-relaxed text-slate-600">
              1 SAMMY-GO STREET, OFF COMPREHENSIVE ROAD, OKUGBE OKPELLA,  EDO STATE.
            </address>
            <div className="space-y-2 pt-2 text-sm">
              <a href="mailto:info@sammygomultipurpose.com" className="flex items-center gap-2 text-slate-700 hover:text-indigo-600 transition-colors font-medium">
                <svg className="w-4 h-4 text-indigo-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                info@sammygomultipurpose.com
              </a>
              <a href="tel:+2348054969278" className="flex items-center gap-2 text-slate-700 hover:text-indigo-600 transition-colors font-semibold">
                <svg className="w-4 h-4 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                +234 805 496 9278
              </a>
              <a href="https://wa.me/2348026415530" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 transition-colors font-bold">
                <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                </svg>
                WhatsApp: 08026415530
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 text-center text-xs font-mono text-slate-500 font-medium">
          &copy; {new Date().getFullYear()} Sammy-Go Multi-Purpose Investment Nig. Ltd. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

