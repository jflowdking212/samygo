import Eyebrow from "@/components/Eyebrow";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compliance | Sammy-Go Multi-Purpose",
  description: "Corporate Compliance and Standards of Sammy-Go Multi-Purpose Investment Nig. Ltd.",
};

export default function Compliance() {
  return (
    <div className="min-h-screen bg-ink pt-32 pb-24 text-white">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <Eyebrow light>Standards</Eyebrow>
        <h1 className="mt-6 font-display text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-12 border-b border-white/20 pb-8">
          Corporate Compliance
        </h1>
        
        <div className="space-y-10 text-base md:text-lg text-white/80 leading-relaxed">
          <p className="text-xl text-white/90 font-medium">
            At Sammy-Go Multi-Purpose Investment Nig. Ltd., our operations across logistics, oil & gas, and construction are underpinned by a steadfast commitment to regulatory compliance, safety, and ethical business practices.
          </p>

          <div className="bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10">
            <h2 className="font-display text-2xl font-bold text-accent mb-4">Health, Safety, and Environment (HSE)</h2>
            <p>Safety is our core directive. We maintain rigorous HSE protocols across all active nodes and deployments to ensure the well-being of our workforce, partners, and the communities in which we operate. Our environmental policies aim to minimize footprint and promote sustainable resource management in our heavy logistics operations.</p>
          </div>

          <div className="bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10">
            <h2 className="font-display text-2xl font-bold text-accent mb-4">Regulatory Alignment</h2>
            <p>Operating out of Edo State and serving nationwide, we adhere strictly to the laws of the Federal Republic of Nigeria, including regulations set forth by the Department of Petroleum Resources (DPR), the Federal Ministry of Transportation, and local regulatory bodies in the construction and energy sectors.</p>
          </div>

          <div className="bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10">
            <h2 className="font-display text-2xl font-bold text-accent mb-4">Anti-Bribery and Corruption (ABC)</h2>
            <p>We maintain a zero-tolerance policy towards bribery and corruption. All employees, contractors, and partners are required to uphold the highest standards of integrity and transparency in all business dealings, aligning with global best practices and local anti-graft laws.</p>
          </div>

          <div className="bg-white/5 rounded-2xl p-6 md:p-8 border border-white/10">
            <h2 className="font-display text-2xl font-bold text-accent mb-4">Quality Assurance</h2>
            <p>Our "Nigerian roots. Global standards." philosophy means we do not compromise on execution quality. We continuously audit our processes, asset management, and supply chain logistics to guarantee reliable and compliant service delivery for our corporate clients.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
