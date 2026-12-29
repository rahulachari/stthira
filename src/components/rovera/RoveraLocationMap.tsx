"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, ExternalLink, Plus, Minus, RotateCcw, Navigation } from "lucide-react";

export interface LocationLandmark {
  id: string;
  label: string;
  shortTitle: string;
  time: string;
  distance: string;
  category: string;
  explanation: string;
  lat: number;
  lng: number;
}

const ROVERA_SITE = {
  name: "ROVERA",
  subtitle: "Devanahalli–Doddaballapura Rd",
  lat: 13.3075,
  lng: 77.5545,
};

export const ROVERA_LANDMARKS: LocationLandmark[] = [
  {
    id: "strr",
    label: "STRR · 5 mins",
    shortTitle: "STRR Expressway Interchange",
    time: "5 mins",
    distance: "3.5 km",
    category: "Arterial Expressway",
    explanation:
      "Immediate access to the 6-lane Satellite Town Ring Road (STRR), offering signal-free orbital connectivity across North and East Bengaluru.",
    lat: 13.2775,
    lng: 77.5715,
  },
  {
    id: "manipal",
    label: "Manipal Hospital · 10 mins",
    shortTitle: "Manipal Hospital Doddaballapur",
    time: "10 mins",
    distance: "7.0 km",
    category: "Healthcare",
    explanation:
      "24/7 super-specialty multi-organ tertiary medical care located minutes west via Doddaballapura Main Road.",
    lat: 13.2925,
    lng: 77.5305,
  },
  {
    id: "foxconn",
    label: "Foxconn & ITIR · 12 mins",
    shortTitle: "Foxconn Mega Campus & ITIR",
    time: "12 mins",
    distance: "9.0 km",
    category: "Global Tech SEZ",
    explanation:
      "Adjacent to the $2.7B semiconductor & hardware manufacturing hub anchored along the Devanahalli ITIR employment belt.",
    lat: 13.3015,
    lng: 77.5965,
  },
  {
    id: "kiadb",
    label: "KIADB Aerospace · 14 mins",
    shortTitle: "KIADB Aerospace & Hardware Park",
    time: "14 mins",
    distance: "11 km",
    category: "Business Corridor",
    explanation:
      "Home to global aviation OEMs, R&D centers, and major aerospace & corporate campuses.",
    lat: 13.1965,
    lng: 77.678,
  },
  {
    id: "airport",
    label: "BLR Airport T2 · 15–20 mins",
    shortTitle: "Kempegowda International Airport (T2)",
    time: "15–20 mins",
    distance: "16 km",
    category: "International Transit",
    explanation:
      "Direct stress-free commute to Terminal 2 and Aerotropolis commercial zone via the bypass expressway.",
    lat: 13.218,
    lng: 77.6745,
  },
  {
    id: "stonehill",
    label: "Stonehill Intl · 18 mins",
    shortTitle: "Stonehill International School",
    time: "18 mins",
    distance: "15 km",
    category: "Premier Education",
    explanation:
      "Renowned IB continuum international campus accessible without hitting outer-ring congestion.",
    lat: 13.1885,
    lng: 77.578,
  },
];

// Standard Web Mercator projection in world pixel coordinates at zoom `z` (256px tiles)
const TILE_SIZE = 256;
function projectLatLng(lat: number, lng: number, zoom: number) {
  const scale = TILE_SIZE * Math.pow(2, zoom);
  const sinLat = Math.sin((lat * Math.PI) / 180);
  const x = ((lng + 180) / 360) * scale;
  const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale;
  return { x, y };
}

const DEFAULT_CENTER = { lat: 13.252, lng: 77.606 };

export default function RoveraLocationMap() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ w: 900, h: 520 });
  const [zoom, setZoom] = useState<number>(12);
  const [center, setCenter] = useState(DEFAULT_CENTER);
  const [selectedId, setSelectedId] = useState<string>("strr");
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; worldX: number; worldY: number } | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ w: rect.width, h: rect.height });
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const centerWorld = useMemo(
    () => projectLatLng(center.lat, center.lng, zoom),
    [center.lat, center.lng, zoom]
  );

  // Compute visible OpenStreetMap tile grid
  const tiles = useMemo(() => {
    const maxTile = Math.pow(2, zoom) - 1;
    const left = centerWorld.x - size.w / 2;
    const top = centerWorld.y - size.h / 2;
    const minTx = Math.floor(left / TILE_SIZE);
    const maxTx = Math.floor((left + size.w) / TILE_SIZE);
    const minTy = Math.floor(top / TILE_SIZE);
    const maxTy = Math.floor((top + size.h) / TILE_SIZE);

    const list: { key: string; tx: number; ty: number; px: number; py: number }[] = [];
    for (let ty = minTy; ty <= maxTy; ty++) {
      if (ty < 0 || ty > maxTile) continue;
      for (let tx = minTx; tx <= maxTx; tx++) {
        const wrappedX = ((tx % (maxTile + 1)) + (maxTile + 1)) % (maxTile + 1);
        list.push({
          key: `${zoom}-${wrappedX}-${ty}`,
          tx: wrappedX,
          ty,
          px: tx * TILE_SIZE - left,
          py: ty * TILE_SIZE - top,
        });
      }
    }
    return list;
  }, [centerWorld, size, zoom]);

  const toScreenPos = (lat: number, lng: number) => {
    const pt = projectLatLng(lat, lng, zoom);
    return {
      x: pt.x - centerWorld.x + size.w / 2,
      y: pt.y - centerWorld.y + size.h / 2,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      worldX: centerWorld.x,
      worldY: centerWorld.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const newWorldX = dragRef.current.worldX - dx;
    const newWorldY = dragRef.current.worldY - dy;

    const scale = TILE_SIZE * Math.pow(2, zoom);
    const lng = (newWorldX / scale) * 360 - 180;
    const n = Math.PI - (2 * Math.PI * newWorldY) / scale;
    const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
    setCenter({ lat: Math.max(-85, Math.min(85, lat)), lng });
  };

  const handlePointerUp = () => {
    setDragging(false);
    dragRef.current = null;
  };

  const roveraPos = toScreenPos(ROVERA_SITE.lat, ROVERA_SITE.lng);
  const selectedLandmark = ROVERA_LANDMARKS.find((l) => l.id === selectedId) ?? ROVERA_LANDMARKS[0];
  const selectedPos = toScreenPos(selectedLandmark.lat, selectedLandmark.lng);

  return (
    <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-200/90 shadow-xl bg-white grid grid-cols-1 lg:grid-cols-12">
      {/* Left Cheetah-Skin Sidebar Matching rovera-beta.vercel.app & ROVERA Theme */}
      <div
        className="lg:col-span-4 text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-zinc-800"
        style={{
          backgroundImage: "url(/images/rovera/cheetah-gold.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Dark architectural readability vignette preserving visible golden cheetah spots */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/85 pointer-events-none"
        />

        <div className="relative z-10 space-y-5">
          <div>
            <h3 className="font-componentry text-3xl sm:text-4xl font-medium tracking-[-0.04em] text-white drop-shadow-sm">
              Location
            </h3>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#f0b822] font-semibold block mt-1">
              North Bengaluru
            </span>
            <p className="text-zinc-100 text-xs sm:text-sm leading-relaxed font-normal mt-3 drop-shadow-xs">
              Directly on the Devanahalli–Doddaballapura Road (SH-9), combining private 3-acre sanctuary living with instant access to STRR, Kempegowda Airport, and major industrial hubs.
            </p>
          </div>

          {/* Active Selected Landmark Frosted Card */}
          <div className="rounded-2xl bg-black/75 backdrop-blur-md border border-white/15 p-4 space-y-2 shadow-lg">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#d09800] font-semibold">
                {selectedLandmark.category}
              </span>
              <span className="font-mono text-[11px] font-semibold text-white bg-white/10 border border-white/15 px-2.5 py-0.5 rounded-full">
                {selectedLandmark.time} · {selectedLandmark.distance}
              </span>
            </div>
            <h4 className="font-componentry text-base sm:text-lg font-medium text-white">
              {selectedLandmark.shortTitle}
            </h4>
            <p className="text-xs text-zinc-200 font-light leading-relaxed">
              {selectedLandmark.explanation}
            </p>
          </div>

          {/* Quick Landmark Selector Pills */}
          <div className="flex flex-wrap gap-1.5">
            {ROVERA_LANDMARKS.map((lm) => {
              const active = lm.id === selectedId;
              return (
                <button
                  key={lm.id}
                  type="button"
                  onClick={() => setSelectedId(lm.id)}
                  className={`px-2.5 py-1 rounded-full font-mono text-[10px] uppercase tracking-wider transition-colors cursor-pointer backdrop-blur-sm ${
                    active
                      ? "bg-white text-black font-semibold shadow-sm"
                      : "bg-black/65 text-zinc-100 border border-white/20 hover:bg-black/85"
                  }`}
                >
                  {lm.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative z-10 pt-6 mt-6 border-t border-white/20 space-y-3">
          <div className="flex items-start gap-2.5 text-xs text-zinc-100 drop-shadow-xs">
            <MapPin className="w-4 h-4 text-[#f0b822] shrink-0 mt-0.5" />
            <span>Devanahalli, Doddaballapura Main Rd, Kasaba Hobli, Shivapura, Karnataka 562163</span>
          </div>
          <a
            href="https://maps.app.goo.gl/Pnt9SjxeLpJLzs179"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full h-11 rounded-full bg-white hover:bg-[#d09800] text-black font-mono text-xs uppercase tracking-wider font-semibold px-5 flex items-center justify-between transition-colors shadow-xl"
          >
            <span>Open in Google Maps</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>

      {/* Right Interactive Grayscale OpenStreetMap Canvas */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`lg:col-span-8 relative min-h-[380px] sm:min-h-[480px] lg:min-h-[540px] bg-zinc-200 overflow-hidden select-none touch-none ${
          dragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        {/* Monochrome Filtered OpenStreetMap Tile Layer */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{ filter: "grayscale(100%) contrast(1.06) brightness(1.02)" }}
        >
          {tiles.map((t) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={t.key}
              src={`https://tile.openstreetmap.org/${zoom}/${t.tx}/${t.ty}.png`}
              alt=""
              draggable={false}
              className="absolute max-w-none"
              style={{
                left: `${t.px}px`,
                top: `${t.py}px`,
                width: `${TILE_SIZE + 0.5}px`,
                height: `${TILE_SIZE + 0.5}px`,
              }}
            />
          ))}
        </div>

        {/* Interactive Gold Connection Ray from ROVERA to Selected Landmark */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
          <line
            x1={roveraPos.x}
            y1={roveraPos.y}
            x2={selectedPos.x}
            y2={selectedPos.y}
            stroke="#d09800"
            strokeWidth="2.2"
            strokeDasharray="6 5"
            strokeLinecap="round"
          />
          <circle cx={roveraPos.x} cy={roveraPos.y} r="6" fill="#d09800" opacity="0.35" />
          <circle cx={selectedPos.x} cy={selectedPos.y} r="5" fill="#d09800" />
        </svg>

        {/* ROVERA Flagship Pin */}
        <div
          style={{ left: `${roveraPos.x}px`, top: `${roveraPos.y}px` }}
          className="absolute -translate-x-1/2 -translate-y-full z-20 pointer-events-none"
        >
          <div className="bg-black text-white border-2 border-[#d09800] rounded-lg px-3 py-1.5 shadow-2xl whitespace-nowrap flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d09800] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#d09800]" />
            </span>
            <div>
              <span className="font-sans text-xs font-semibold text-white block leading-none">
                Rovera
              </span>
              <span className="font-mono text-[9px] text-zinc-300 block mt-0.5">
                {ROVERA_SITE.subtitle}
              </span>
            </div>
          </div>
          <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[7px] border-t-[#d09800] mx-auto" />
        </div>

        {/* Interactive Landmark Pill Markers */}
        {ROVERA_LANDMARKS.map((lm) => {
          const pos = toScreenPos(lm.lat, lm.lng);
          const isSelected = lm.id === selectedId;
          return (
            <button
              key={lm.id}
              type="button"
              onClick={() => setSelectedId(lm.id)}
              style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 rounded-md px-2.5 py-1.5 text-left transition-all duration-200 shadow-lg cursor-pointer whitespace-nowrap border ${
                isSelected
                  ? "bg-black text-white border-[#d09800] ring-2 ring-[#d09800]/40 scale-105 z-30"
                  : "bg-black/95 hover:bg-black text-white border-white/15 hover:border-[#d09800]/70"
              }`}
            >
              <span className="font-sans text-[11px] font-semibold block leading-tight">
                {lm.label}
              </span>
              <span className="font-mono text-[9px] text-zinc-300 block mt-0.5">
                {lm.distance}
              </span>
            </button>
          );
        })}

        {/* Top-Left Hint Badge */}
        <div className="absolute top-3 left-3 z-20 pointer-events-none hidden sm:flex items-center gap-1.5 bg-zinc-950/80 backdrop-blur-md text-white px-3 py-1.5 rounded-full text-[10px] font-mono uppercase tracking-wider border border-white/15">
          <Navigation className="w-3 h-3 text-[#d09800]" />
          <span>Drag map or select a landmark</span>
        </div>

        {/* Bottom-Right Map Zoom & Reset Controls + Attribution */}
        <div className="absolute bottom-3 right-3 z-20 flex flex-col items-end gap-2">
          <div className="flex flex-col bg-white border border-zinc-300 rounded-xl shadow-md overflow-hidden">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(14, z + 1))}
              aria-label="Zoom in map"
              className="w-8 h-8 flex items-center justify-center text-zinc-800 hover:bg-zinc-100 border-b border-zinc-200 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(11, z - 1))}
              aria-label="Zoom out map"
              className="w-8 h-8 flex items-center justify-center text-zinc-800 hover:bg-zinc-100 border-b border-zinc-200 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(12);
                setCenter(DEFAULT_CENTER);
                setSelectedId("strr");
              }}
              aria-label="Reset map view"
              className="w-8 h-8 flex items-center justify-center text-zinc-800 hover:bg-zinc-100 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
          <span className="bg-white/85 backdrop-blur-xs px-2 py-0.5 rounded text-[9px] text-zinc-600 font-sans border border-zinc-200/80">
            © OpenStreetMap contributors
          </span>
        </div>
      </div>
    </div>
  );
}
