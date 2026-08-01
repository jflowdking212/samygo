import Link from "next/link";
import { Service } from "@/lib/data";

export default function ServiceCard({ service, expanded }: { service: Service, expanded?: boolean }) {
  return (
    <div className={`group relative flex flex-col justify-between overflow-hidden rounded-[2rem] glass-card bg-white p-8 pb-10 transition-all hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent/10 ${expanded ? 'h-full' : ''}`}>
      
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 rounded-full bg-accent/5 font-mono text-[0.65rem] font-bold uppercase tracking-widest text-accent group-hover:bg-accent group-hover:text-white transition-colors">
            {service.code}
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-display text-xl font-extrabold leading-tight text-ink group-hover:text-accent transition-colors tracking-tight">
          {service.title}
        </h3>
        <p className="mt-4 text-sm leading-relaxed text-steel">
          {expanded ? service.detail : service.summary}
        </p>
      </div>

      <div className="mt-8 flex items-center">
        <Link 
          href={`/services#${service.code}`}
          className="font-mono text-xs font-bold uppercase tracking-widest text-ink group-hover:text-accent transition-colors flex items-center gap-2"
        >
          Learn more
          <span className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all">→</span>
        </Link>
      </div>
    </div>
  );
}
