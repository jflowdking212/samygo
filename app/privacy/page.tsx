import Eyebrow from "@/components/Eyebrow";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Sammy-Go Multi-Purpose",
  description: "Privacy Policy of Sammy-Go Multi-Purpose Investment Nig. Ltd.",
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-24">
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-6 font-display text-4xl md:text-5xl font-extrabold text-ink tracking-tight mb-12 border-b border-line pb-8">
          Privacy Policy
        </h1>
        
        <div className="space-y-8 text-base md:text-lg text-steel leading-relaxed">
          <p><strong>Last Updated:</strong> August 2026</p>
          
          <p>
            Sammy-Go Multi-Purpose Investment Nig. Ltd. ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how your personal information is collected, used, and disclosed by Sammy-Go Multi-Purpose Investment Nig. Ltd.
          </p>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink mb-4">1. Information We Collect</h2>
            <p>We may collect personal information that you provide directly to us when you express an interest in obtaining information about us or our products and Services, when you participate in activities on the Website, or otherwise when you contact us. This may include names, phone numbers, email addresses, and business contact information.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink mb-4">2. How We Use Your Information</h2>
            <p>We use the information we collect or receive to communicate with you, to provide and maintain our services, to manage user accounts, and for other business purposes such as data analysis, identifying usage trends, and determining the effectiveness of our promotional campaigns.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink mb-4">3. Data Security</h2>
            <p>We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink mb-4">4. Sharing Your Information</h2>
            <p>We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. We do not sell your personal information to third parties.</p>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold text-ink mb-4">5. Contact Us</h2>
            <p>If you have questions or comments about this notice, you may email us at info@sammygomultipurpose.com or by post to:</p>
            <p className="mt-2 font-mono text-sm bg-slate-50 p-4 rounded-lg">
              Sammy-Go Multi-Purpose Investment Nig. Ltd.<br />
              1 SAMMY-GO STREET, OFF COMPREHENSIVE ROAD, <br />
              OKUGBE OKPELLA, EDO STATE.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
