import Eyebrow from "@/components/Eyebrow";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Sammy-Go Multi-Purpose",
  description: "Terms of Service for Sammy-Go Multi-Purpose Investment Nig. Ltd.",
};

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-slate-50 pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6 lg:px-10 bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-ink/5">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-6 font-display text-4xl md:text-5xl font-extrabold text-ink tracking-tight mb-12 border-b border-line pb-8">
          Terms of Service
        </h1>
        
        <div className="space-y-8 text-base md:text-lg text-steel leading-relaxed">
          <p><strong>Effective Date:</strong> August 2026</p>
          
          <p>
            Welcome to Sammy-Go Multi-Purpose Investment Nig. Ltd. These Terms of Service ("Terms") govern your access to and use of our website and services. By accessing or using our services, you agree to be bound by these Terms.
          </p>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink mb-4">1. Use of Services</h2>
            <p>You agree to use our services only for lawful purposes and in accordance with these Terms. You are prohibited from using our site or its content for any illegal purpose, to solicit others to perform or participate in any unlawful acts, or to violate any international, federal, or state regulations, rules, or laws.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink mb-4">2. Intellectual Property Rights</h2>
            <p>Unless otherwise indicated, the Site and Services are our proprietary property and all source code, databases, functionality, software, website designs, audio, video, text, photographs, and graphics on the Site (collectively, the "Content") and the trademarks, service marks, and logos contained therein are owned or controlled by us.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink mb-4">3. Limitation of Liability</h2>
            <p>In no event will we or our directors, employees, or agents be liable to you or any third party for any direct, indirect, consequential, exemplary, incidental, special, or punitive damages, including lost profit, lost revenue, loss of data, or other damages arising from your use of the site or our services.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink mb-4">4. Governing Law</h2>
            <p>These Terms shall be governed by and defined following the laws of the Federal Republic of Nigeria. Sammy-Go Multi-Purpose Investment Nig. Ltd. and yourself irrevocably consent that the courts of Nigeria shall have exclusive jurisdiction to resolve any dispute which may arise in connection with these terms.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink mb-4">5. Modifications</h2>
            <p>We reserve the right, in our sole discretion, to make changes or modifications to these Terms of Service at any time and for any reason. We will alert you about any changes by updating the "Effective Date" of these Terms.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
