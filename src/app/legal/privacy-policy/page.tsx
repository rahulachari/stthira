import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { COMPANY_INFO } from "@/lib/data";

export const metadata = {
  title: "Privacy Policy — Data Protection & Consent",
  description:
    "ROVERA Privacy Policy in compliance with India's Digital Personal Data Protection Act, 2023 (DPDP Act).",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="bg-white text-neutral-900">
      <section className="bg-black text-white pt-32 pb-20 sm:pt-36 sm:pb-28 border-b border-neutral-900">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-neutral-400 hover:text-white transition-colors mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to ROVERA</span>
          </Link>
          <span className="text-xs uppercase tracking-[0.3em] text-neutral-400 font-sans block mb-2">
            Statutory Compliance Dossier
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light uppercase tracking-tight leading-tight">
            PRIVACY POLICY &amp; DATA GOVERNANCE
          </h1>
          <p className="font-sans text-neutral-400 text-xs sm:text-sm mt-3 uppercase tracking-wider">
            Effective Date: January 1, 2026
          </p>
        </div>
      </section>

      <section className="py-20 max-w-4xl mx-auto px-6 sm:px-8 font-sans text-neutral-800 text-sm sm:text-base leading-relaxed font-light space-y-10">
        <div className="space-y-4">
          <h2 className="font-editorial text-2xl uppercase tracking-wider text-black font-medium">
            01. INTRODUCTION &amp; CONFIDENTIALITY
          </h2>
          <p>
            This Privacy Policy sets out how <strong>ROVERA</strong> collects, processes, stores, and protects personal data submitted by prospective plot owners and visitors. We treat client information in alignment with India&apos;s <strong>Digital Personal Data Protection Act, 2023 (DPDP Act)</strong> and the Information Technology Act, 2000.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="font-editorial text-2xl uppercase tracking-wider text-black font-medium">
            02. DATA COLLECTED &amp; PURPOSE
          </h2>
          <p>When you submit an enquiry, request a cost sheet, or schedule a private site tour at ROVERA, we collect your name, phone number, email address, and preferred parcel dimensions solely to respond to your enquiry and share requested project documentation.</p>
        </div>

        <div className="space-y-4">
          <h2 className="font-editorial text-2xl uppercase tracking-wider text-black font-medium">
            03. NO COMMERCIAL DATA DISCLOSURE
          </h2>
          <p>
            ROVERA does not sell, rent, or distribute client contact details to third-party marketing aggregators or unauthorized brokers.
          </p>
        </div>

        <div className="space-y-4 border-t border-neutral-200 pt-8">
          <h2 className="font-editorial text-2xl uppercase tracking-wider text-black font-medium">
            04. GRIEVANCE REDRESSAL &amp; CONTACT
          </h2>
          <div className="p-6 bg-white border border-neutral-200 text-xs sm:text-sm font-sans space-y-1">
            <p><strong>Sanctuary:</strong> {COMPANY_INFO.name}</p>
            <p><strong>Address:</strong> {COMPANY_INFO.address}</p>
            <p><strong>Email:</strong> {COMPANY_INFO.email}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
