"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ExternalLink, Plus, Minus, RotateCcw, Hand } from "lucide-react";

export type CategoryKey =
  | "connectivity"
  | "schools"
  | "healthcare"
  | "workplaces"
  | "sports"
  | "nature";

interface MapPinItem {
  id: string;
  name: string;
  category: CategoryKey;
  lat: number;
  lng: number;
  offsetX: number;
  offsetY: number;
}

const ROVERA_PIN = {
  name: "ROVERA",
  lat: 13.2865,
  lng: 77.5605,
};

const MAP_PINS: MapPinItem[] = [
  { id: "strr", name: "STRR · 5m", category: "connectivity", lat: 13.2685, lng: 77.5745, offsetX: -8, offsetY: 24 },
  { id: "airport", name: "BLR Airport T2", category: "connectivity", lat: 13.2085, lng: 77.6945, offsetX: -12, offsetY: -22 },
  { id: "yelahanka", name: "Yelahanka", category: "connectivity", lat: 13.1285, lng: 77.5965, offsetX: 0, offsetY: 22 },
  { id: "stonehill", name: "Stonehill Intl", category: "schools", lat: 13.1865, lng: 77.5845, offsetX: -16, offsetY: 22 },
  { id: "gitam", name: "GITAM / Amity", category: "schools", lat: 13.285, lng: 77.5985, offsetX: 28, offsetY: -18 },
  { id: "manipal", name: "Manipal Hospital", category: "healthcare", lat: 13.2795, lng: 77.5325, offsetX: -24, offsetY: 22 },
  { id: "dmart", name: "D-Mart", category: "healthcare", lat: 13.2875, lng: 77.5475, offsetX: -30, offsetY: -18 },
  { id: "foxconn", name: "Foxconn ITIR", category: "workplaces", lat: 13.2985, lng: 77.6125, offsetX: 24, offsetY: -20 },
  { id: "kiadb", name: "KIADB Aerospace", category: "workplaces", lat: 13.1945, lng: 77.6745, offsetX: 16, offsetY: 24 },
  { id: "padukone", name: "Padukone–Dravid", category: "sports", lat: 13.1685, lng: 77.6245, offsetX: 22, offsetY: 20 },
  { id: "nandi", name: "Nandi Hills", category: "nature", lat: 13.3465, lng: 77.6685, offsetX: 0, offsetY: -22 },
];

// Real arterial road polylines (latitude, longitude pairs) rendered in glowing orange over black canvas
const ARTERIAL_ROADS: { id: string; width: number; coords: [number, number][] }[] = [
  // SH-9: Devanahalli – Doddaballapura Main Road through ROVERA
  {
    id: "sh9",
    width: 2.5,
    coords: [
      [13.332, 77.515],
      [13.295, 77.542],
      [13.2865, 77.5605],
      [13.275, 77.588],
      [13.258, 77.645],
      [13.243, 77.705],
    ],
  },
  // STRR Expressway Orbital Ring Road
  {
    id: "strr-ring",
    width: 2.3,
    coords: [
      [13.242, 77.495],
      [13.256, 77.535],
      [13.2685, 77.5745],
      [13.278, 77.625],
      [13.265, 77.685],
      [13.245, 77.735],
    ],
  },
  // NH-44 Airport – Yelahanka – Devanahalli Corridor
  {
    id: "nh44",
    width: 2.4,
    coords: [
      [13.115, 77.596],
      [13.165, 77.612],
      [13.2085, 77.655],
      [13.243, 77.705],
      [13.315, 77.728],
    ],
  },
  // Airport Terminal 2 Spur
  {
    id: "t2-spur",
    width: 1.9,
    coords: [
      [13.218, 77.658],
      [13.2085, 77.6945],
      [13.1945, 77.6745],
    ],
  },
  // Doddaballapura – Yelahanka State Highway
  {
    id: "dodd-yel",
    width: 1.8,
    coords: [
      [13.2875, 77.5475],
      [13.248, 77.562],
      [13.1865, 77.5845],
      [13.1285, 77.5965],
    ],
  },
];

const TILE_SIZE = 256;
function projectLatLng(lat: number, lng: number, zoom: number) {
  const scale = TILE_SIZE * Math.pow(2, zoom);
  const sinLat = Math.sin((lat * Math.PI) / 180);
  const x = ((lng + 180) / 360) * scale;
  const y = (0.5 - Math.log((1 + sinLat) / (1 - sinLat)) / (4 * Math.PI)) * scale;
  return { x, y };
}

const DEFAULT_CENTER = { lat: 13.246, lng: 77.606 };

interface RoveraLocationMapProps {
  activeCategory?: CategoryKey | null;
  onSelectCategory?: (category: CategoryKey) => void;
}

export default function RoveraLocationMap({
  activeCategory = null,
  onSelectCategory,
}: RoveraLocationMapProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState({ w: 600, h: 520 });
  const [zoom, setZoom] = useState<number>(11);
  const [center, setCenter] = useState(DEFAULT_CENTER);

  // Desktop mouse drag + mobile 2-finger pan handling
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startY: number; worldX: number; worldY: number } | null>(null);
  const [showTwoFingerHint, setShowTwoFingerHint] = useState(false);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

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
    return () => {
      ro.disconnect();
      if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    };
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

  const toScreen = (lat: number, lng: number) => {
    const pt = projectLatLng(lat, lng, zoom);
    return {
      x: pt.x - centerWorld.x + size.w / 2,
      y: pt.y - centerWorld.y + size.h / 2,
    };
  };

  const panByDelta = (dx: number, dy: number, baseWorld: { x: number; y: number }) => {
    const newWorldX = baseWorld.x - dx;
    const newWorldY = baseWorld.y - dy;
    const scale = TILE_SIZE * Math.pow(2, zoom);
    const lng = (newWorldX / scale) * 360 - 180;
    const n = Math.PI - (2 * Math.PI * newWorldY) / scale;
    const lat = (180 / Math.PI) * Math.atan(0.5 * (Math.exp(n) - Math.exp(-n)));
    setCenter({ lat: Math.max(-85, Math.min(85, lat)), lng });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    setDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      worldX: centerWorld.x,
      worldY: centerWorld.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragging || !dragRef.current) return;
    panByDelta(e.clientX - dragRef.current.startX, e.clientY - dragRef.current.startY, {
      x: dragRef.current.worldX,
      y: dragRef.current.worldY,
    });
  };

  const handleMouseUp = () => {
    setDragging(false);
    dragRef.current = null;
  };

  // Mobile: 1-finger scrolls page smoothly with brief hint; 2-finger gesture pans the map
  const touchPanRef = useRef<{ midX: number; midY: number; worldX: number; worldY: number } | null>(null);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("button, a")) return;
    if (e.touches.length >= 2) {
      setShowTwoFingerHint(false);
      const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      touchPanRef.current = { midX, midY, worldX: centerWorld.x, worldY: centerWorld.y };
    } else {
      touchPanRef.current = null;
      setShowTwoFingerHint(true);
      if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
      hintTimerRef.current = setTimeout(() => setShowTwoFingerHint(false), 1400);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length >= 2 && touchPanRef.current) {
      if (e.cancelable) e.preventDefault();
      const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
      const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
      panByDelta(midX - touchPanRef.current.midX, midY - touchPanRef.current.midY, {
        x: touchPanRef.current.worldX,
        y: touchPanRef.current.worldY,
      });
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      touchPanRef.current = null;
    }
  };

  const roveraPos = toScreen(ROVERA_PIN.lat, ROVERA_PIN.lng);

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className={`relative w-full h-[380px] sm:h-[460px] lg:h-full min-h-[380px] lg:min-h-[540px] rounded-2xl sm:rounded-3xl overflow-hidden border border-zinc-800 bg-[#08080a] shadow-xl select-none touch-pan-y ${
        dragging ? "cursor-grabbing" : "cursor-grab"
      }`}
    >
      {/* Pure Black Base + Subtle DarkMatter Geographic Context Tiles */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-65"
        style={{ filter: "brightness(0.85) contrast(1.25)" }}
      >
        {tiles.map((t) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={t.key}
            src={`https://a.basemaps.cartocdn.com/dark_nolabels/${zoom}/${t.tx}/${t.ty}.png`}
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

      {/* Subtle Radial Vignette Framing Black Map */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(5,5,7,0.72)_100%)]"
      />

      {/* Glowing Orange Arterial Roads + Highlight Rays */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10">
        <defs>
          <filter id="orange-road-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Orange Highway Network */}
        {ARTERIAL_ROADS.map((road) => {
          const pts = road.coords
            .map(([lat, lng]) => {
              const p = toScreen(lat, lng);
              return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
            })
            .join(" ");
          return (
            <g key={road.id}>
              <polyline
                points={pts}
                fill="none"
                stroke="rgba(249, 115, 22, 0.22)"
                strokeWidth={road.width * 3.2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <polyline
                points={pts}
                fill="none"
                stroke="#f97316"
                strokeWidth={road.width}
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#orange-road-glow)"
              />
            </g>
          );
        })}

        {/* Active Orange Rays from ROVERA to Selected Category Pins + Callout Lines */}
        {MAP_PINS.map((pin) => {
          const p = toScreen(pin.lat, pin.lng);
          const isMatched = activeCategory === pin.category;
          return (
            <g key={`links-${pin.id}`}>
              {isMatched && (
                <line
                  x1={roveraPos.x}
                  y1={roveraPos.y}
                  x2={p.x}
                  y2={p.y}
                  stroke="#fb923c"
                  strokeWidth="1.75"
                  strokeDasharray="4 4"
                  opacity="0.9"
                />
              )}
              <line
                x1={p.x}
                y1={p.y}
                x2={p.x + pin.offsetX}
                y2={p.y + pin.offsetY}
                stroke={isMatched ? "rgba(251, 146, 60, 0.9)" : "rgba(249, 115, 22, 0.42)"}
                strokeWidth={isMatched ? "1.4" : "1"}
              />
            </g>
          );
        })}
      </svg>

      {/* ROVERA Glowing Orange Beacon Pin */}
      <div
        style={{ left: `${roveraPos.x}px`, top: `${roveraPos.y}px` }}
        className="absolute -translate-x-1/2 -translate-y-1/2 z-30 pointer-events-none"
      >
        <div className="relative flex items-center justify-center">
          <span className="animate-ping absolute inline-flex h-8 w-8 rounded-full bg-orange-500/40" />
          <span className="relative flex h-4 w-4 rounded-full bg-orange-500 ring-2 ring-white shadow-[0_0_16px_rgba(249,115,22,0.95)]" />
        </div>
        <div className="mt-1.5 -translate-x-1/2 left-1/2 relative bg-black/90 border border-orange-500 text-white rounded-full px-2.5 py-0.5 whitespace-nowrap shadow-lg">
          <span className="font-mono text-[10px] font-bold tracking-[0.18em] uppercase text-orange-400">
            ROVERA
          </span>
        </div>
      </div>

      {/* Landmark Dots & Translucent Name Tags */}
      {MAP_PINS.map((pin) => {
        const p = toScreen(pin.lat, pin.lng);
        const isMatched = activeCategory === pin.category;
        return (
          <React.Fragment key={pin.id}>
            <button
              type="button"
              onClick={() => onSelectCategory?.(pin.category)}
              aria-label={pin.name}
              style={{ left: `${p.x}px`, top: `${p.y}px` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 rounded-full transition-all duration-200 cursor-pointer ${
                isMatched
                  ? "w-3 h-3 bg-orange-400 ring-2 ring-orange-500/50 scale-125"
                  : "w-2 h-2 bg-orange-500/90 hover:scale-125"
              }`}
            />
            <button
              type="button"
              onClick={() => onSelectCategory?.(pin.category)}
              style={{ left: `${p.x + pin.offsetX}px`, top: `${p.y + pin.offsetY}px` }}
              className={`absolute -translate-x-1/2 -translate-y-1/2 z-20 rounded-full px-2 py-0.5 whitespace-nowrap text-[10px] font-medium transition-all duration-200 cursor-pointer border backdrop-blur-sm ${
                isMatched
                  ? "bg-orange-500 text-black border-orange-300 font-semibold shadow-md z-30"
                  : "bg-black/75 hover:bg-black/95 text-zinc-200 border-orange-500/30"
              }`}
            >
              {pin.name}
            </button>
          </React.Fragment>
        );
      })}

      {/* Mobile Two-Finger Pan Hint Overlay (brief fade on 1-finger touch) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-40 flex items-center justify-center bg-black/50 transition-opacity duration-300 ${
          showTwoFingerHint ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-zinc-950 border border-orange-500/50 text-white text-xs font-medium shadow-xl">
          <Hand className="w-4 h-4 text-orange-400 shrink-0" />
          <span>Use two fingers to move the map</span>
        </div>
      </div>

      {/* Bottom-Left Open in Google Maps Pill */}
      <a
        href="https://maps.app.goo.gl/Pnt9SjxeLpJLzs179"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3.5 left-3.5 z-30 inline-flex items-center gap-1.5 bg-zinc-950/90 hover:bg-orange-500 text-white hover:text-black border border-orange-500/40 px-3.5 py-2 rounded-full text-[11px] font-mono uppercase tracking-wider font-semibold shadow-lg transition-colors"
      >
        <span>Open in Google Maps</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>

      {/* Bottom-Right Map Zoom & Reset Controls */}
      <div className="absolute bottom-3.5 right-3.5 z-30 flex flex-col bg-zinc-950/90 border border-zinc-800 rounded-xl shadow-lg overflow-hidden">
        <button
          type="button"
          onClick={() => setZoom((z) => Math.min(13, z + 1))}
          aria-label="Zoom in map"
          className="w-8 h-8 flex items-center justify-center text-zinc-200 hover:bg-orange-500 hover:text-black border-b border-zinc-800 transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => setZoom((z) => Math.max(10, z - 1))}
          aria-label="Zoom out map"
          className="w-8 h-8 flex items-center justify-center text-zinc-200 hover:bg-orange-500 hover:text-black border-b border-zinc-800 transition-colors cursor-pointer"
        >
          <Minus className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => {
            setZoom(11);
            setCenter(DEFAULT_CENTER);
          }}
          aria-label="Reset map view"
          className="w-8 h-8 flex items-center justify-center text-zinc-200 hover:bg-orange-500 hover:text-black transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
