import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Cookie Policy — Telemetry & Preferences",
  description: "ROVERA Cookie Policy and browser preference guidance.",
};

export default function CookiePolicyPage() {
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
            Technical Governance
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light uppercase tracking-tight leading-tight">
            COOKIE POLICY
          </h1>
          <p className="font-sans text-neutral-400 text-xs sm:text-sm mt-3 uppercase tracking-wider">
            ROVERA Sanctuary • Version 2026.1
          </p>
        </div>
      </section>

      <section className="py-20 max-w-4xl mx-auto px-6 sm:px-8 font-sans text-neutral-800 text-sm sm:text-base leading-relaxed font-light space-y-10">
        <div className="space-y-4">
          <h2 className="font-editorial text-2xl uppercase tracking-wider text-black font-medium">
            01. ESSENTIAL &amp; PERFORMANCE COOKIES
          </h2>
          <p>
            ROVERA utilizes strictly essential and lightweight performance cookies to preserve smooth navigation, remember your reduced-motion or consent choices, and protect form submissions.
          </p>
        </div>

        <div className="space-y-4">
          <h2 className="font-editorial text-2xl uppercase tracking-wider text-black font-medium">
            02. ZERO INVASIVE TRACKING
          </h2>
          <p>
            ROVERA does not deploy invasive cross-site advertising networks or third-party tracking brokers.
          </p>
        </div>
      </section>
    </div>
  );
}
