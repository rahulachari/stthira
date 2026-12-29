"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { MapPin, ExternalLink, Plus, Minus, RotateCcw, Navigation } from "lucide-react";

export interface LocationLandmark {
  id: string;
  name: string;
  shortTitle: string;
  time: string;
  distance: string;
  category: string;
  explanation: string;
  lat: number;
  lng: number;
  offsetX: number;
  offsetY: number;
}

const ROVERA_SITE = {
  name: "ROVERA",
  lat: 13.3075,
  lng: 77.5545,
  offsetX: 18,
  offsetY: -34,
};

export const ROVERA_LANDMARKS: LocationLandmark[] = [
  {
    id: "strr",
    name: "STRR",
    shortTitle: "STRR (Satellite Town Ring Road)",
    time: "5 Mins",
    distance: "3.5 km",
    category: "Express Transit",
    explanation: "Instant signal-free 6-lane orbital arterial ring road access",
    lat: 13.2775,
    lng: 77.5715,
    offsetX: -12,
    offsetY: 36,
  },
  {
    id: "manipal",
    name: "Manipal Hospital",
    shortTitle: "Manipal Hospital Doddaballapur",
    time: "10 Mins",
    distance: "7.0 km",
    category: "Healthcare",
    explanation: "24/7 super-specialty tertiary care hospital",
    lat: 13.2925,
    lng: 77.5305,
    offsetX: -28,
    offsetY: 34,
  },
  {
    id: "foxconn",
    name: "Foxconn & ITIR",
    shortTitle: "Foxconn Mega Campus & ITIR Belt",
    time: "12 Mins",
    distance: "9.0 km",
    category: "Global Tech SEZ",
    explanation: "$2.7B semiconductor & hardware technology investment corridor",
    lat: 13.3015,
    lng: 77.5965,
    offsetX: 34,
    offsetY: -26,
  },
  {
    id: "kiadb",
    name: "KIADB Aerospace",
    shortTitle: "Devanahalli Aerotropolis & SEZ",
    time: "14 Mins",
    distance: "11 km",
    category: "Business Hub",
    explanation: "Upcoming aerospace park, corporate headquarters & luxury hotels",
    lat: 13.1965,
    lng: 77.678,
    offsetX: 18,
    offsetY: 34,
  },
  {
    id: "airport",
    name: "BLR Airport T2",
    shortTitle: "Kempegowda International Airport (BLR)",
    time: "15-20 Mins",
    distance: "16 km",
    category: "International Transit",
    explanation: "Fast-track access to Terminal 2 via Doddaballapura bypass expressway",
    lat: 13.218,
    lng: 77.6745,
    offsetX: 20,
    offsetY: -30,
  },
  {
    id: "stonehill",
    name: "Stonehill Intl",
    shortTitle: "Stonehill & Canadian International",
    time: "18 Mins",
    distance: "15 km",
    category: "Premier Education",
    explanation: "Leading IB world institutions in North Bengaluru",
    lat: 13.1885,
    lng: 77.578,
    offsetX: 0,
    offsetY: 34,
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

interface RoveraLocationMapProps {
  selectedId?: string | null;
  onSelectLandmark?: (id: string) => void;
}

export default function RoveraLocationMap({
  selectedId: controlledId,
  onSelectLandmark,
}: RoveraLocationMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ w: 900, h: 520 });
  const [zoom, setZoom] = useState<number>(12);
  const [center, setCenter] = useState(DEFAULT_CENTER);
  const [internalId, setInternalId] = useState<string>("strr");
  const selectedId = controlledId !== undefined ? controlledId : internalId;
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; worldX: number; worldY: number } | null>(null);

  const handleSelect = (id: string) => {
    setInternalId(id);
    onSelectLandmark?.(id);
  };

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
  const selectedLandmark = ROVERA_LANDMARKS.find((l) => l.id === selectedId) ?? null;
  const selectedPos = selectedLandmark ? toScreenPos(selectedLandmark.lat, selectedLandmark.lng) : null;

  return (
    <div className="rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-200/90 shadow-xl bg-white grid grid-cols-1 lg:grid-cols-12">
      {/* Left Cheetah-Skin Sidebar — Pure, Minimal & Uncluttered */}
      <div
        className="lg:col-span-3 text-white p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden border-b lg:border-b-0 lg:border-r border-zinc-800 min-h-[260px] lg:min-h-[540px]"
        style={{
          backgroundImage: "url(/images/rovera/cheetah-gold.jpg)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/30 to-black/80 pointer-events-none"
        />

        <div className="relative z-10">
          <h3 className="font-componentry text-3xl sm:text-4xl font-medium tracking-[-0.04em] text-white drop-shadow-sm">
            Location
          </h3>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#f0b822] font-semibold block mt-1.5 drop-shadow-xs">
            North Bengaluru
          </span>
        </div>

        <div className="relative z-10 pt-8 space-y-4">
          <div className="flex items-start gap-2 text-xs text-zinc-100 leading-relaxed drop-shadow-xs">
            <MapPin className="w-4 h-4 text-[#f0b822] shrink-0 mt-0.5" />
            <span>Devanahalli, Doddaballapura Main Rd, Shivapura, Karnataka 562163</span>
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

      {/* Right Interactive Grayscale OpenStreetMap with Pinpoint Dots + Transparent Leader Lines */}
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`lg:col-span-9 relative min-h-[400px] sm:min-h-[480px] lg:min-h-[540px] bg-zinc-200 overflow-hidden select-none touch-none ${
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

        {/* SVG Transparent Callout Leader Lines & Corridor Ray */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
          {/* Subtle corridor dashed ray from ROVERA to active landmark */}
          {selectedPos && (
            <line
              x1={roveraPos.x}
              y1={roveraPos.y}
              x2={selectedPos.x}
              y2={selectedPos.y}
              stroke="rgba(208, 152, 0, 0.7)"
              strokeWidth="1.75"
              strokeDasharray="5 5"
              strokeLinecap="round"
            />
          )}

          {/* ROVERA pin transparent leader line */}
          <line
            x1={roveraPos.x}
            y1={roveraPos.y}
            x2={roveraPos.x + ROVERA_SITE.offsetX}
            y2={roveraPos.y + ROVERA_SITE.offsetY}
            stroke="rgba(208, 152, 0, 0.78)"
            strokeWidth="1.4"
          />

          {/* Landmark transparent callout leader lines (from pin dot -> offset name tag so road stays visible) */}
          {ROVERA_LANDMARKS.map((lm) => {
            const pos = toScreenPos(lm.lat, lm.lng);
            const isSelected = lm.id === selectedId;
            return (
              <line
                key={`line-${lm.id}`}
                x1={pos.x}
                y1={pos.y}
                x2={pos.x + lm.offsetX}
                y2={pos.y + lm.offsetY}
                stroke={isSelected ? "rgba(208, 152, 0, 0.85)" : "rgba(15, 23, 42, 0.35)"}
                strokeWidth={isSelected ? "1.6" : "1.15"}
                strokeLinecap="round"
              />
            );
          })}
        </svg>

        {/* ROVERA Exact Pin Dot + Floating Glass Name Tag */}
        <div
          style={{ left: `${roveraPos.x}px`, top: `${roveraPos.y}px` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-25 pointer-events-none"
        >
          <span className="relative flex h-4 w-4 items-center justify-center">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#d09800] opacity-70" />
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#d09800] ring-2 ring-zinc-950 shadow-md" />
          </span>
        </div>
        <div
          style={{
            left: `${roveraPos.x + ROVERA_SITE.offsetX}px`,
            top: `${roveraPos.y + ROVERA_SITE.offsetY}px`,
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-25 pointer-events-none bg-zinc-950/90 backdrop-blur-md text-white border border-[#d09800] rounded-full px-3 py-1 shadow-lg whitespace-nowrap"
        >
          <span className="font-sans text-[11px] font-bold tracking-widest uppercase">
            {ROVERA_SITE.name}
          </span>
        </div>

        {/* Landmark Pinpoint Dots + Transparent Offset Name-Only Pills (Zero minutes, Zero covering!) */}
        {ROVERA_LANDMARKS.map((lm) => {
          const pos = toScreenPos(lm.lat, lm.lng);
          const isSelected = lm.id === selectedId;
          return (
            <React.Fragment key={lm.id}>
              {/* Pinpoint Dot Directly on Map Coordinate */}
              <button
                type="button"
                onClick={() => handleSelect(lm.id)}
                aria-label={`Select ${lm.name}`}
                style={{ left: `${pos.x}px`, top: `${pos.y}px` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 rounded-full transition-transform duration-200 cursor-pointer ${
                  isSelected
                    ? "w-3.5 h-3.5 bg-[#d09800] ring-2 ring-zinc-950 scale-115 shadow-md"
                    : "w-2.5 h-2.5 bg-zinc-950 ring-2 ring-white/90 hover:scale-125 shadow-sm"
                }`}
              />

              {/* Offset Name-Only Translucent Glass Tag */}
              <button
                type="button"
                onClick={() => handleSelect(lm.id)}
                style={{
                  left: `${pos.x + lm.offsetX}px`,
                  top: `${pos.y + lm.offsetY}px`,
                }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 rounded-full px-2.5 py-0.5 whitespace-nowrap backdrop-blur-md transition-all duration-200 cursor-pointer border text-[10.5px] font-medium ${
                  isSelected
                    ? "bg-zinc-950/90 text-white border-[#d09800] shadow-md z-30"
                    : "bg-white/75 hover:bg-white/95 text-zinc-900 border-zinc-900/15 shadow-2xs"
                }`}
              >
                {lm.name}
              </button>
            </React.Fragment>
          );
        })}

        {/* Top-Left Minimal Hint */}
        <div className="absolute top-3 left-3 z-20 pointer-events-none hidden sm:flex items-center gap-1.5 bg-white/80 backdrop-blur-md text-zinc-800 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border border-zinc-900/10 shadow-2xs">
          <Navigation className="w-3 h-3 text-[#d09800]" />
          <span>Drag map or select any location</span>
        </div>

        {/* Bottom-Right Map Zoom & Reset Controls + Attribution */}
        <div className="absolute bottom-3 right-3 z-20 flex flex-col items-end gap-2">
          <div className="flex flex-col bg-white/90 backdrop-blur-sm border border-zinc-300 rounded-xl shadow-md overflow-hidden">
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
                handleSelect("strr");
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
