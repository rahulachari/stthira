"use client";

import { motion } from "framer-motion";
import { TrendingUp, MapPin, AlertTriangle, ArrowRight } from "lucide-react";

interface RoveraLandIntelligenceProps {
  onOpenReport: () => void;
}

const PRICE_TIMELINE = [
  { year: "2021", label: "₹ 2,900", pct: 42 },
  { year: "2022", label: "₹ 3,500", pct: 51 },
  { year: "2023", label: "₹ 4,200", pct: 61 },
  { year: "2024", label: "₹ 4,900", pct: 71 },
  { year: "2025", label: "₹ 5,900", pct: 84 },
  { year: "2026", label: "₹ 7,000", pct: 100, featured: true },
];

const GROWTH_DRIVERS = [
  { title: "Kempegowda International Airport expansion", impact: "high" as const },
  { title: "STRR & Peripheral Ring Road connectivity", impact: "high" as const },
  { title: "KIADB, KWIN City & Aerospace SEZ employment", impact: "high" as const },
  { title: "New schools, hospitals & retail (Manipal, D-Mart)", impact: "medium" as const },
];

const HONEST_RISKS = [
  "Infrastructure delivery timelines may shift",
  "Returns vary by exact location, approvals, and entry price",
  "Subject to broad macroeconomic and policy conditions",
];

export default function RoveraLandIntelligence({ onOpenReport }: RoveraLandIntelligenceProps) {
  return (
    <section
      id="land-intelligence"
      className="reveal-on-scroll py-16 sm:py-24 bg-white border-b border-zinc-200 scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Centered Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#d09800] mb-2.5">
            Land Intelligence
          </p>
          <h2 className="font-componentry text-balance text-3xl sm:text-5xl font-semibold tracking-[-0.04em] text-zinc-950 leading-[1.06]">
            Devanahalli—Doddaballapura land has been on a{" "}
            <span className="text-[#d09800]">5-year climb.</span>
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-3 font-normal leading-relaxed max-w-2xl mx-auto">
            A data-led look at how villa-plot market prices along the corridor have moved.
          </p>
        </div>

        {/* Two-Column Equal-Height Compact Intelligence Layout Matching Reference Proportions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 max-w-6xl mx-auto items-stretch">
          {/* Left White Card: Compact Cheetah-Textured Box Chart */}
          <div className="lg:col-span-7 bg-white border border-zinc-200/90 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-center sm:justify-start text-center sm:text-left gap-2 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-zinc-600 pb-4">
                <TrendingUp className="w-4 h-4 text-[#d09800] shrink-0" />
                <span>Avg. Market Price ₹/sq.ft · Devanahalli–Doddaballapura Plots</span>
              </div>

              {/* Cheetah-Skin Rectangular Bar Chart */}
              <div className="pt-4">
                <div className="grid grid-cols-6 gap-2.5 sm:gap-3.5 items-end h-48 sm:h-56 border-b border-zinc-200">
                  {PRICE_TIMELINE.map((item, idx) => {
                    const textureUrl = item.featured
                      ? "/images/rovera/cheetah-gold.jpg"
                      : "/images/rovera/cheetah-mono.jpg";

                    return (
                      <div
                        key={item.year}
                        className="h-full flex flex-col items-center justify-end gap-2"
                      >
                        <span
                          className={`font-mono text-[10px] sm:text-xs font-semibold tabular-nums ${
                            item.featured ? "text-zinc-950" : "text-zinc-600"
                          }`}
                        >
                          {item.label}
                        </span>

                        <div className="w-full flex-1 flex items-end">
                          <motion.div
                            initial={{ scaleY: 0 }}
                            whileInView={{ scaleY: 1 }}
                            viewport={{ once: true, margin: "-40px" }}
                            transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                            style={{
                              height: `${item.pct}%`,
                              transformOrigin: "bottom",
                              backgroundImage: `url(${textureUrl})`,
                              backgroundSize: "cover",
                              backgroundPosition: "center",
                            }}
                            className="w-full rounded-none relative overflow-hidden"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Year Labels Under Baseline */}
                <div className="grid grid-cols-6 gap-2.5 sm:gap-3.5 pt-2.5 text-center">
                  {PRICE_TIMELINE.map((item) => (
                    <span
                      key={`yr-${item.year}`}
                      className={`font-mono text-[11px] sm:text-xs ${
                        item.featured ? "text-zinc-950 font-semibold" : "text-zinc-500"
                      }`}
                    >
                      {item.year}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom KPI Summary Row + Disclosure */}
            <div className="pt-5 mt-5 border-t border-zinc-200">
              <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-3.5 items-end">
                <div className="text-center sm:text-left">
                  <span className="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-wider text-zinc-500 block whitespace-nowrap">
                    5-Yr CAGR
                  </span>
                  <span className="font-display text-xl sm:text-3xl font-semibold text-zinc-950 tracking-tight whitespace-nowrap block mt-0.5">
                    ~19%
                  </span>
                </div>
                <div className="border-l border-zinc-200 pl-2 sm:pl-4 text-center sm:text-left">
                  <span className="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-wider text-zinc-500 block whitespace-nowrap">
                    Appreciation
                  </span>
                  <span className="font-display text-xl sm:text-3xl font-semibold text-zinc-950 tracking-tight whitespace-nowrap block mt-0.5">
                    ~2.4×
                  </span>
                </div>
                <div className="border-l border-zinc-200 pl-2 sm:pl-4 text-center sm:text-left">
                  <span className="font-mono text-[9.5px] sm:text-[11px] uppercase tracking-wider text-zinc-500 block whitespace-nowrap">
                    Current ₹/sq.ft
                  </span>
                  <span className="font-display text-xl sm:text-3xl font-semibold text-zinc-950 tracking-tight whitespace-nowrap block mt-0.5">
                    ₹ 7,000
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed text-center sm:text-left">
                Figures are indicative, directional, and compiled from public listing trends for illustration only. They are not a guarantee of future performance.
              </p>
            </div>
          </div>

          {/* Right Obsidian Card: Drivers & Honest Risks matching Exact Reference Size */}
          <div className="lg:col-span-5 bg-[#09090b] text-white border border-zinc-800 rounded-2xl sm:rounded-3xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#d09800] font-semibold pb-4 border-b border-zinc-800/80">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>What&apos;s Driving Growth</span>
              </div>

              <div className="divide-y divide-zinc-800/80 mt-1">
                {GROWTH_DRIVERS.map((driver) => (
                  <div key={driver.title} className="py-3.5 flex items-center justify-between gap-4">
                    <h3 className="font-sans text-xs sm:text-sm font-medium text-white leading-snug">
                      {driver.title}
                    </h3>
                    <span
                      className={`shrink-0 px-2.5 py-0.5 rounded-full font-mono text-[10px] uppercase tracking-widest font-semibold ${
                        driver.impact === "high"
                          ? "bg-white text-black"
                          : "bg-zinc-900 text-zinc-300 border border-zinc-700"
                      }`}
                    >
                      {driver.impact}
                    </span>
                  </div>
                ))}
              </div>

              {/* Honest Risks Block */}
              <div className="mt-4 pt-4 border-t border-zinc-800/80 space-y-2">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#d09800] shrink-0" />
                  <span>Honest Risks</span>
                </div>
                <ul className="space-y-1 text-xs text-zinc-300 font-light leading-relaxed">
                  {HONEST_RISKS.map((risk) => (
                    <li key={risk} className="flex items-start gap-2">
                      <span className="text-[#d09800] mt-0.5">•</span>
                      <span>{risk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <button
              type="button"
              onClick={onOpenReport}
              className="mt-6 w-full min-h-[48px] rounded-full bg-white hover:bg-[#d09800] text-black font-mono text-xs uppercase tracking-wider font-semibold px-6 flex items-center justify-between transition-colors shadow-lg cursor-pointer active:scale-[0.99]"
            >
              <span>Get the Detailed Land Report</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
