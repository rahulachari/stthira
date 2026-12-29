import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Terms & Conditions — Usage & Covenants",
  description: "Official terms and conditions governing the ROVERA sanctuary digital showcase.",
};

export default function TermsPage() {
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
            Legal Terms &amp; Conditions
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light uppercase tracking-tight leading-tight">
            TERMS &amp; CONDITIONS OF USE
          </h1>
          <p className="font-sans text-neutral-400 text-xs sm:text-sm mt-3 uppercase tracking-wider">
            Effective Date: January 2026 • Jurisdiction: Bengaluru, Karnataka, India
          </p>
        </div>
      </section>

      <section className="py-20 max-w-4xl mx-auto px-6 sm:px-8 font-sans text-neutral-800 text-sm sm:text-base leading-relaxed font-light space-y-10">
        <div className="space-y-4">
          <h2 className="font-editorial text-2xl uppercase tracking-wider text-black font-medium">
            01. ACCEPTANCE OF TERMS
          </h2>
          <p>
            By accessing or browsing the ROVERA digital portal, you agree to be bound by these Terms and Conditions. All architectural visualisations, renderings, master-plan layouts, and brand assets are the exclusive intellectual property of ROVERA.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="font-editorial text-2xl uppercase tracking-wider text-black font-medium">
            02. CONCEPTUAL VISUALISATIONS
          </h2>
          <p>
            Renderings, walkthrough visuals, and landscaping plans depicted on this portal are artistic impressions intended for orientation only. Final specifications are governed exclusively by executed Sale and Development Agreements and sanctioned engineering drawings.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="font-editorial text-2xl uppercase tracking-wider text-black font-medium">
            03. GOVERNING LAW &amp; JURISDICTION
          </h2>
          <p>
            These terms are governed by the laws of the Republic of India, with exclusive jurisdiction vested in the competent courts of <strong>Bengaluru, Karnataka</strong>.
          </p>
        </div>
      </section>
    </div>
  );
}
