"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, MapPin, AlertTriangle, ArrowRight } from "lucide-react";

interface RoveraLandIntelligenceProps {
  onOpenReport: () => void;
}

const PRICE_TIMELINE = [
  {
    year: "2021",
    price: 2900,
    label: "₹ 2,900",
    pct: 41,
    yoy: "Baseline",
    note: "Early land consolidation along the Devanahalli–Doddaballapura SH-9 belt prior to STRR works.",
  },
  {
    year: "2022",
    price: 3500,
    label: "₹ 3,500",
    pct: 50,
    yoy: "+20.7%",
    note: "STRR land acquisition & expressway corridor alignment triggered institutional buyer interest.",
  },
  {
    year: "2023",
    price: 4200,
    label: "₹ 4,200",
    pct: 60,
    yoy: "+20.0%",
    note: "BLR Terminal 2 launch and Foxconn semiconductor/hardware campus announcement boosted demand.",
  },
  {
    year: "2024",
    price: 4900,
    label: "₹ 4,900",
    pct: 70,
    yoy: "+16.7%",
    note: "KWIN City knowledge park and KIADB Aerospace SEZ job inflows accelerated plotted scarcity.",
  },
  {
    year: "2025",
    price: 5900,
    label: "₹ 5,900",
    pct: 84,
    yoy: "+20.4%",
    note: "Operational Doddaballapura–Devanahalli STRR stretches reduced airport travel to ~15–20 mins.",
  },
  {
    year: "2026",
    price: 7000,
    label: "₹ 7,000",
    pct: 100,
    yoy: "+18.6%",
    featured: true,
    note: "Current grade-A gated plotted benchmark driven by maturing retail, healthcare & industrial hubs.",
  },
];

const GROWTH_DRIVERS = [
  {
    title: "Kempegowda International Airport expansion",
    detail: "Terminal 2 & Aerotropolis scaling long-term passenger and commercial capacity",
    impact: "HIGH" as const,
  },
  {
    title: "STRR & Peripheral Ring Road connectivity",
    detail: "Signal-free 6-lane orbital expressway linking key North & East Bengaluru hubs",
    impact: "HIGH" as const,
  },
  {
    title: "KIADB, KWIN City & Aerospace SEZ employment",
    detail: "Foxconn, global hardware R&D and aviation campuses driving executive housing demand",
    impact: "HIGH" as const,
  },
  {
    title: "New schools, hospitals & retail (Manipal, D-Mart)",
    detail: "Day-to-day healthcare, IB schools & civic convenience maturing within 10–18 mins",
    impact: "MEDIUM" as const,
  },
];

const HONEST_RISKS = [
  "Infrastructure delivery timelines may shift",
  "Returns vary by exact location, approvals, and entry price",
  "Subject to broad macroeconomic and policy conditions",
];

export default function RoveraLandIntelligence({ onOpenReport }: RoveraLandIntelligenceProps) {
  const [activeYear, setActiveYear] = useState<string>("2026");
  const selectedPoint = PRICE_TIMELINE.find((item) => item.year === activeYear) ?? PRICE_TIMELINE[5];

  return (
    <section
      id="land-intelligence"
      className="reveal-on-scroll py-20 sm:py-28 bg-white border-b border-zinc-200 scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Header Matching Site Typography & Palette */}
        <div className="max-w-3xl mb-12 sm:mb-14">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#d09800] mb-3">
            Land Intelligence
          </p>
          <h2 className="font-componentry text-balance text-3xl sm:text-5xl font-semibold tracking-[-0.04em] text-zinc-950 leading-[1.06]">
            Devanahalli—Doddaballapura land has been on a{" "}
            <span className="text-[#d09800]">5-year climb.</span>
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base mt-3.5 font-normal leading-relaxed">
            A data-led look at how villa-plot market prices along the corridor have moved — combining historical per-sq.ft benchmarks, employment catalysts, and transparent execution risks.
          </p>
        </div>

        {/* Two-Column Intelligence Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Left Light Card: 5-Year Market Trajectory */}
          <div className="lg:col-span-7 bg-white border border-zinc-200/90 rounded-2xl sm:rounded-3xl p-6 sm:p-9 shadow-sm flex flex-col justify-between">
            <div>
              {/* Card Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 border-b border-zinc-100">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-600">
                  <TrendingUp className="w-4 h-4 text-[#d09800] shrink-0" />
                  <span>Avg. Market Price ₹/sq.ft · Devanahalli–Doddaballapura Plots</span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[10px] font-mono font-semibold uppercase tracking-wider text-[#b58400]">
                  {selectedPoint.year} · {selectedPoint.yoy}
                </span>
              </div>

              {/* Vertical Bar Chart */}
              <div className="pt-8 pb-4">
                <div className="grid grid-cols-6 gap-2 sm:gap-4 items-end h-52 sm:h-64">
                  {PRICE_TIMELINE.map((item, idx) => {
                    const isSelected = activeYear === item.year;
                    const isHighlight = item.featured || isSelected;
                    return (
                      <button
                        key={item.year}
                        type="button"
                        onClick={() => setActiveYear(item.year)}
                        onMouseEnter={() => setActiveYear(item.year)}
                        aria-label={`${item.year} benchmark ${item.label} per sq ft`}
                        className="group h-full flex flex-col items-center justify-end gap-2 cursor-pointer focus:outline-hidden"
                      >
                        <span
                          className={`font-mono text-[10px] sm:text-xs font-semibold tabular-nums transition-colors ${
                            item.featured
                              ? "text-[#b58400]"
                              : isSelected
                              ? "text-zinc-950"
                              : "text-zinc-600 group-hover:text-zinc-950"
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
                            style={{ height: `${item.pct}%`, transformOrigin: "bottom" }}
                            className={`w-full rounded-t-lg sm:rounded-t-xl relative overflow-hidden transition-all duration-300 ${
                              item.featured
                                ? "bg-gradient-to-t from-[#a97800] via-[#d09800] to-[#eab308] shadow-[0_10px_28px_rgba(208,152,0,0.32)] ring-2 ring-[#d09800]/30"
                                : isHighlight
                                ? "bg-zinc-950 shadow-md"
                                : "bg-zinc-800 group-hover:bg-zinc-950"
                            }`}
                          >
                            {/* Subtle architectural tonal sheen */}
                            <div
                              className={`absolute inset-0 pointer-events-none ${
                                item.featured
                                  ? "bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.28),transparent_55%)]"
                                  : "bg-[linear-gradient(180deg,rgba(255,255,255,0.12)_0%,transparent_45%,rgba(0,0,0,0.25)_100%)]"
                              }`}
                            />
                          </motion.div>
                        </div>

                        <span
                          className={`font-mono text-[11px] sm:text-xs font-medium transition-colors ${
                            item.featured || isSelected ? "text-zinc-950 font-semibold" : "text-zinc-500"
                          }`}
                        >
                          {item.year}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Clear Dynamic Explanation Line for Selected Year */}
                <div className="mt-5 px-3.5 py-2.5 rounded-xl bg-zinc-50 border border-zinc-200/80 text-xs text-zinc-700 leading-relaxed flex items-start gap-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-zinc-950 text-white shrink-0 mt-0.5">
                    {selectedPoint.year}
                  </span>
                  <span>{selectedPoint.note}</span>
                </div>
              </div>
            </div>

            {/* Bottom KPI Summary Row + Disclosure */}
            <div className="pt-5 mt-2 border-t border-zinc-200">
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div>
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-500 block">
                    5-Yr CAGR
                  </span>
                  <span className="font-display text-2xl sm:text-3xl font-semibold text-zinc-950 tracking-tight">
                    ~19%
                  </span>
                </div>
                <div className="border-l border-zinc-200 pl-4">
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-500 block">
                    Appreciation
                  </span>
                  <span className="font-display text-2xl sm:text-3xl font-semibold text-zinc-950 tracking-tight">
                    ~2.4×
                  </span>
                </div>
                <div className="border-l border-zinc-200 pl-4">
                  <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-zinc-500 block">
                    Current ₹/sq.ft
                  </span>
                  <span className="font-display text-2xl sm:text-3xl font-semibold text-[#b58400] tracking-tight">
                    ₹ 7,000
                  </span>
                </div>
              </div>
              <p className="text-[11px] text-zinc-500 leading-relaxed">
                Figures are indicative, directional, and compiled from public listing trends for illustration only. They are not a guarantee of future performance.
              </p>
            </div>
          </div>

          {/* Right Obsidian Card: Growth Catalysts & Transparent Risks */}
          <div className="lg:col-span-5 bg-zinc-950 text-white border border-zinc-800 rounded-2xl sm:rounded-3xl p-6 sm:p-9 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#d09800] font-semibold pb-5 border-b border-zinc-800/80">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>What&apos;s Driving Growth</span>
              </div>

              <div className="divide-y divide-zinc-800/80 mt-1">
                {GROWTH_DRIVERS.map((driver) => (
                  <div key={driver.title} className="py-4 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="font-sans text-sm sm:text-[15px] font-medium text-white leading-snug">
                        {driver.title}
                      </h3>
                      <p className="text-xs text-zinc-400 font-light leading-relaxed">
                        {driver.detail}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 px-3 py-1 rounded-full font-mono text-[10px] uppercase tracking-widest font-semibold mt-0.5 ${
                        driver.impact === "HIGH"
                          ? "bg-[#d09800] text-black"
                          : "bg-zinc-900 text-zinc-300 border border-zinc-700"
                      }`}
                    >
                      {driver.impact}
                    </span>
                  </div>
                ))}
              </div>

              {/* Honest Risks Box */}
              <div className="mt-5 rounded-2xl bg-white/[0.03] border border-zinc-800/90 p-4 sm:p-5 space-y-2.5">
                <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-zinc-400 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5 text-[#d09800] shrink-0" />
                  <span>Honest Risks</span>
                </div>
                <ul className="space-y-1.5 text-xs text-zinc-300 font-light leading-relaxed">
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
              className="mt-6 w-full h-12 rounded-full bg-[#d09800] hover:bg-white text-black font-mono text-xs uppercase tracking-wider font-semibold px-6 flex items-center justify-between transition-colors shadow-lg cursor-pointer active:scale-[0.99]"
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
