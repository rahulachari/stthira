"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";

interface InteractiveChromeWordmarkProps {
  src: string;
  alt: string;
  aspectRatio?: number;
  hoverRadius?: number;
  className?: string;
}

/**
 * Interactive cursor-reactive liquid chrome canvas for rendered typography.
 * Draws the full hi-DPI raster image by default so unaffected letters never lose
 * pixel resolution, and parts only disturbed micro-shards on spring physics around
 * the cursor (plus click shockwave), sampling full-DPR chrome texture patches.
 */
export default function InteractiveChromeWordmark({
  src,
  alt,
  aspectRatio = 1024 / 151,
  hoverRadius = 60,
  className = "",
}: InteractiveChromeWordmarkProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [imageReady, setImageReady] = useState(false);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let alive = true;
    let visible = true;
    let awake = false;
    let raf = 0;

    // Logical bleed margin around wrapRef so displaced chrome shards never clip
    const BLEED = 28;
    let dpr = 1;
    let bleedDev = 28;
    let drawDevW = 0;
    let drawDevH = 0;
    let hiCanvas: HTMLCanvasElement | null = null;

    // Stride-6 Float32Array per non-empty hi-res cell: [x, y, vx, vy, hx, hy] (in device px)
    let coords = new Float32Array(0);
    // Stride-4 Uint16Array per cell source rect in hiCanvas: [bx, by, cw, ch]
    let rects = new Uint16Array(0);
    let cellCount = 0;
    let displacedIdx = new Int32Array(0);

    let pointerX = -1e6;
    let pointerY = -1e6;
    let ring = { x: 0, y: 0, t: -1 };
    let hasDisplaced = false;

    const img = new window.Image();
    img.crossOrigin = "anonymous";

    const drawStatic = () => {
      if (!hiCanvas) return;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(hiCanvas, bleedDev, bleedDev);
    };

    const buildGrid = () => {
      if (!img.complete || !img.naturalWidth || !wrap) return;
      const rect = wrap.getBoundingClientRect();
      const imgDrawW = Math.max(200, Math.round(rect.width));
      const imgDrawH = Math.max(40, Math.round(imgDrawW / aspectRatio));
      const viewW = imgDrawW + BLEED * 2;
      const viewH = imgDrawH + BLEED * 2;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      bleedDev = Math.round(BLEED * dpr);
      drawDevW = Math.round(imgDrawW * dpr);
      drawDevH = Math.round(imgDrawH * dpr);

      canvas.width = drawDevW + bleedDev * 2;
      canvas.height = drawDevH + bleedDev * 2;
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
      canvas.style.left = `${-BLEED}px`;
      canvas.style.top = `${-BLEED}px`;

      // Render crisp high-DPI source buffer matching exact canvas device resolution
      const off = document.createElement("canvas");
      off.width = drawDevW;
      off.height = drawDevH;
      const octx = off.getContext("2d");
      if (!octx) return;
      octx.imageSmoothingEnabled = true;
      octx.imageSmoothingQuality = "high";
      octx.drawImage(img, 0, 0, drawDevW, drawDevH);
      hiCanvas = off;

      const data = octx.getImageData(0, 0, drawDevW, drawDevH).data;
      // Integer backing-pixel cell size (~2.5 logical px) prevents any subpixel clearRect seams
      const cellDev = Math.max(2, Math.round(2.5 * dpr));

      const tmpCoords: number[] = [];
      const tmpRects: number[] = [];

      for (let by = 0; by < drawDevH; by += cellDev) {
        const ch = Math.min(cellDev, drawDevH - by);
        for (let bx = 0; bx < drawDevW; bx += cellDev) {
          const cw = Math.min(cellDev, drawDevW - bx);

          // Include cell if any pixel inside it is visible so anti-aliased chrome edges stay crisp
          let hasOpaque = false;
          for (let py = by; py < by + ch && !hasOpaque; py++) {
            const row = py * drawDevW;
            for (let px = bx; px < bx + cw; px++) {
              if (data[(row + px) * 4 + 3] >= 24) {
                hasOpaque = true;
                break;
              }
            }
          }
          if (!hasOpaque) continue;

          const hx = bx + bleedDev;
          const hy = by + bleedDev;
          tmpCoords.push(hx, hy, 0, 0, hx, hy);
          tmpRects.push(bx, by, cw, ch);
        }
      }

      coords = new Float32Array(tmpCoords);
      rects = new Uint16Array(tmpRects);
      cellCount = tmpRects.length / 4;
      displacedIdx = new Int32Array(cellCount);
      hasDisplaced = false;
    };

    const drawFrame = (now: number) => {
      if (!hiCanvas) return;
      if (reducedMotion || (!hasDisplaced && pointerX < -1e5 && (ring.t < 0 || now - ring.t > 900))) {
        drawStatic();
        awake = false;
        return;
      }

      const ringAge = ring.t < 0 ? 1e9 : now - ring.t;
      const ringR = ringAge * 0.85 * dpr;
      const ringBand = 28 * dpr;
      const effR = Math.min(hoverRadius * dpr, Math.max(36 * dpr, drawDevH * 0.72));
      const r2 = effR * effR;
      const pushScale = 2.4 * dpr;
      const shockScale = 3.0 * dpr;
      const velEps = 0.02 * dpr;
      const distEps = 0.14 * dpr;

      let displacedCount = 0;
      let stillMoving = false;

      for (let i = 0; i < cellCount; i++) {
        const j = i * 6;
        let x = coords[j];
        let y = coords[j + 1];
        let vx = coords[j + 2];
        let vy = coords[j + 3];
        const hx = coords[j + 4];
        const hy = coords[j + 5];

        // Pointer spring repulsion
        const dx = x - pointerX;
        const dy = y - pointerY;
        const d2 = dx * dx + dy * dy;
        if (d2 < r2) {
          const d = Math.sqrt(d2) + 0.001;
          const f = (1 - d / effR) * pushScale;
          vx += (dx / d) * f;
          vy += (dy / d) * f;
        }

        // Click shockwave impulse
        if (ringAge < 900) {
          const rdx = hx - ring.x;
          const rdy = hy - ring.y;
          const dist = Math.hypot(rdx, rdy) || 1;
          const band = 1 - Math.min(1, Math.abs(dist - ringR) / ringBand);
          if (band > 0) {
            const impulse = band * shockScale * (1 - ringAge / 900);
            vx += (rdx / dist) * impulse;
            vy += (rdy / dist) * impulse;
          }
        }

        vx = (vx + (hx - x) * 0.075) * 0.81;
        vy = (vy + (hy - y) * 0.075) * 0.81;
        x += vx;
        y += vy;

        const speed = Math.abs(vx) + Math.abs(vy);
        const offset = Math.abs(x - hx) + Math.abs(y - hy);

        if (speed > velEps || offset > distEps) {
          if (speed > velEps) stillMoving = true;
          displacedIdx[displacedCount++] = i;
        } else {
          x = hx;
          y = hy;
          vx = 0;
          vy = 0;
        }

        coords[j] = x;
        coords[j + 1] = y;
        coords[j + 2] = vx;
        coords[j + 3] = vy;
      }

      hasDisplaced = displacedCount > 0;
      awake = stillMoving || ringAge < 900;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // Crisp full-resolution chrome layer stays 100% untouched where not displaced
      ctx.drawImage(hiCanvas, bleedDev, bleedDev);

      if (displacedCount > 0) {
        // Pass 1: vacate home cells cleanly at integer device-pixel boundaries
        for (let k = 0; k < displacedCount; k++) {
          const i = displacedIdx[k];
          const j = i * 6;
          const r = i * 4;
          ctx.clearRect(coords[j + 4], coords[j + 5], rects[r + 2], rects[r + 3]);
        }

        // Pass 2: draw displaced full-DPR chrome texture micro-shards
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        for (let k = 0; k < displacedCount; k++) {
          const i = displacedIdx[k];
          const j = i * 6;
          const r = i * 4;
          const cw = rects[r + 2];
          const ch = rects[r + 3];
          ctx.drawImage(
            hiCanvas,
            rects[r],
            rects[r + 1],
            cw,
            ch,
            coords[j],
            coords[j + 1],
            cw,
            ch
          );
        }
      }

      if (!hasDisplaced && !awake) {
        drawStatic();
      }
    };

    const loop = (now: number) => {
      raf = 0;
      if (!visible || !alive) return;
      drawFrame(now);
      if (awake) {
        raf = requestAnimationFrame(loop);
      }
    };

    const wake = () => {
      if (reducedMotion || !visible) return;
      awake = true;
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const toDeviceLocal = (clientX: number, clientY: number) => {
      const b = canvas.getBoundingClientRect();
      return [
        (clientX - b.left) * (canvas.width / Math.max(1, b.width)),
        (clientY - b.top) * (canvas.height / Math.max(1, b.height)),
      ];
    };

    const onPointerMove = (e: PointerEvent) => {
      const [lx, ly] = toDeviceLocal(e.clientX, e.clientY);
      pointerX = lx;
      pointerY = ly;
      wake();
    };

    const onPointerLeave = () => {
      pointerX = -1e6;
      pointerY = -1e6;
      wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      const [lx, ly] = toDeviceLocal(e.clientX, e.clientY);
      pointerX = lx;
      pointerY = ly;
      ring = { x: lx, y: ly, t: performance.now() };
      wake();
    };

    img.onload = () => {
      if (!alive) return;
      setImageReady(true);
      buildGrid();
      drawStatic();
    };
    img.src = src;

    const ro = new ResizeObserver(() => {
      if (!img.complete || !img.naturalWidth) return;
      buildGrid();
      drawStatic();
    });
    ro.observe(wrap);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        if (visible && awake && !raf) {
          raf = requestAnimationFrame(loop);
        }
      },
      { rootMargin: "120px 0px" }
    );
    io.observe(wrap);

    wrap.addEventListener("pointermove", onPointerMove);
    wrap.addEventListener("pointerleave", onPointerLeave);
    wrap.addEventListener("pointerdown", onPointerDown);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("pointermove", onPointerMove);
      wrap.removeEventListener("pointerleave", onPointerLeave);
      wrap.removeEventListener("pointerdown", onPointerDown);
    };
  }, [src, aspectRatio, hoverRadius]);

  return (
    <div
      ref={wrapRef}
      className={`relative mx-auto touch-pan-y cursor-pointer select-none ${className}`}
      style={{ aspectRatio: String(aspectRatio) }}
    >
      <span className="sr-only">{alt}</span>
      {/* Canvas overhangs wrapRef via BLEED offset so displaced chrome shards never clip or shift layout */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute block transition-opacity duration-300 ${
          imageReady ? "opacity-100" : "opacity-0"
        }`}
      />
      {!imageReady && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 640px, 680px"
          className="object-contain pointer-events-none"
        />
      )}
    </div>
  );
}
