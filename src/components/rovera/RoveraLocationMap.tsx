"use client";

import React, { useEffect, useRef, useState } from "react";
import { ExternalLink, Hand } from "lucide-react";

/**
 * Restored standard Google Map focused on ROVERA (Devanahalli–Doddaballapura Road).
 * - Mobile touch: 1-finger vertical swipes pass smoothly through to page scroll with a subtle
 *   "Use two fingers to move the map" prompt; 2 fingers unlock pan/zoom immediately.
 * - Desktop wheel: Temporarily drops pointer events on wheel so page scrolling never gets trapped inside the iframe.
 */
export default function RoveraLocationMap() {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [twoFingerUnlocked, setTwoFingerUnlocked] = useState(false);
  const [wheelScrolling, setWheelScrolling] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const hintTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const relockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const coarse = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
    setIsTouchDevice(coarse);

    const onWindowWheel = () => {
      setWheelScrolling(true);
      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = setTimeout(() => setWheelScrolling(false), 260);
    };

    window.addEventListener("wheel", onWindowWheel, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWindowWheel);
      if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
      if (relockTimerRef.current) clearTimeout(relockTimerRef.current);
      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
    };
  }, []);

  const triggerSingleFingerHint = () => {
    setShowHint(true);
    if (hintTimerRef.current) clearTimeout(hintTimerRef.current);
    hintTimerRef.current = setTimeout(() => setShowHint(false), 1600);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (relockTimerRef.current) {
      clearTimeout(relockTimerRef.current);
      relockTimerRef.current = null;
    }

    if (e.touches.length >= 2) {
      setShowHint(false);
      setTwoFingerUnlocked(true);
    } else {
      setTwoFingerUnlocked(false);
      triggerSingleFingerHint();
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length >= 2 && !twoFingerUnlocked) {
      setShowHint(false);
      setTwoFingerUnlocked(true);
    }
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length < 2) {
      if (relockTimerRef.current) clearTimeout(relockTimerRef.current);
      relockTimerRef.current = setTimeout(() => {
        setTwoFingerUnlocked(false);
      }, 650);
    }
  };

  const disableIframePointer = wheelScrolling || (isTouchDevice && !twoFingerUnlocked);

  return (
    <div className="relative w-full h-[360px] sm:h-[440px] lg:h-full min-h-[360px] lg:min-h-[520px] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-100 shadow-2xs">
      <iframe
        title="ROVERA Location — Devanahalli Doddaballapura Road"
        src="https://maps.google.com/maps?q=13.2865,77.5605+(ROVERA)&t=&z=13&ie=UTF8&iwloc=B&output=embed"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className={`w-full h-full border-0 ${
          disableIframePointer ? "pointer-events-none" : "pointer-events-auto"
        }`}
      />

      {/* Touch shield on mobile: preserves 1-finger vertical page scroll, unlocks on 2 fingers */}
      {isTouchDevice && !twoFingerUnlocked && (
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className="absolute inset-0 z-10 touch-pan-y bg-transparent"
          aria-label="Use two fingers to move the map"
        />
      )}

      {/* Brief Google Maps-style hint when mobile user swipes with 1 finger */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/45 transition-opacity duration-300 ${
          showHint ? "opacity-100" : "opacity-0"
        }`}
      >
        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-zinc-950/90 text-white text-xs sm:text-sm font-medium shadow-lg">
          <Hand className="w-4 h-4 text-[#d09800] shrink-0" />
          <span>Use two fingers to move the map</span>
        </div>
      </div>

      {/* Bottom-Right Open in Google Maps Link (never overlaps Google's bottom-left Satellite toggle) */}
      <a
        href="https://maps.app.goo.gl/Pnt9SjxeLpJLzs179"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute top-3 right-3 z-20 inline-flex items-center gap-1.5 bg-white/95 hover:bg-white text-zinc-900 border border-zinc-200 px-3.5 py-2 rounded-full text-xs font-medium shadow-md transition-colors"
      >
        <span>Open in Google Maps</span>
        <ExternalLink className="w-3.5 h-3.5 text-zinc-700" />
      </a>
    </div>
  );
}
