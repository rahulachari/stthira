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
 * Preserves the exact original metallic colors and transparent background while
 * parting chrome droplets around the cursor on spring physics and rippling on click,
 * matching the tactile motion of HalftoneWordmarkFooter.
 */
export default function InteractiveChromeWordmark({
  src,
  alt,
  aspectRatio = 1024 / 151,
  hoverRadius = 62,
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

    // Extra canvas bleed so pushed chrome particles never clip at the edge
    const BLEED = 24;
    let viewW = 0;
    let viewH = 0;
    let imgDrawW = 0;
    let imgDrawH = 0;

    // Flat stride-6 Float32Array per droplet: [x, y, vx, vy, hx, hy]
    let coords = new Float32Array(0);
    let colors: string[] = [];
    let dotRadius = 1.7;
    let dotCount = 0;

    let pointerX = -1e5;
    let pointerY = -1e5;
    let ring = { x: 0, y: 0, t: -1 };
    let isSettled = true;

    const img = new window.Image();
    img.crossOrigin = "anonymous";

    const buildParticles = () => {
      if (!img.complete || !img.naturalWidth || !wrap) return;
      const rect = wrap.getBoundingClientRect();
      imgDrawW = Math.max(200, Math.round(rect.width));
      imgDrawH = Math.max(40, Math.round(imgDrawW / aspectRatio));
      viewW = imgDrawW + BLEED * 2;
      viewH = imgDrawH + BLEED * 2;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(viewW * dpr);
      canvas.height = Math.round(viewH * dpr);
      canvas.style.width = `${viewW}px`;
      canvas.style.height = `${viewH}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Sample pixel colors at crisp logical grid resolution
      const gap = imgDrawW < 420 ? 2.6 : 3.0;
      dotRadius = gap * 0.62;

      const sampler = document.createElement("canvas");
      sampler.width = imgDrawW;
      sampler.height = imgDrawH;
      const sctx = sampler.getContext("2d");
      if (!sctx) return;
      sctx.drawImage(img, 0, 0, imgDrawW, imgDrawH);
      const data = sctx.getImageData(0, 0, imgDrawW, imgDrawH).data;

      const tmpCoords: number[] = [];
      const tmpColors: string[] = [];

      for (let py = 0; py < imgDrawH; py += gap) {
        const sy = Math.min(imgDrawH - 1, Math.round(py));
        for (let px = 0; px < imgDrawW; px += gap) {
          const sx = Math.min(imgDrawW - 1, Math.round(px));
          const idx = (sy * imgDrawW + sx) * 4;
          const a = data[idx + 3];
          if (a < 40) continue;

          // Quantize slightly (multiples of 4) so CSS fillStyle switching is ultra-fast
          const r = data[idx] & 0xfc;
          const g = data[idx + 1] & 0xfc;
          const b = data[idx + 2] & 0xfc;

          const hx = px + BLEED;
          const hy = py + BLEED;
          tmpCoords.push(hx, hy, 0, 0, hx, hy);
          tmpColors.push(a >= 245 ? `rgb(${r},${g},${b})` : `rgba(${r},${g},${b},${(a / 255).toFixed(2)})`);
        }
      }

      coords = new Float32Array(tmpCoords);
      colors = tmpColors;
      dotCount = tmpColors.length;
      isSettled = true;
    };

    const drawStatic = () => {
      if (!img.complete || !img.naturalWidth) return;
      ctx.clearRect(0, 0, viewW, viewH);
      ctx.drawImage(img, BLEED, BLEED, imgDrawW, imgDrawH);
    };

    const drawFrame = (now: number) => {
      if (reducedMotion || (isSettled && pointerX < -1e4 && (ring.t < 0 || now - ring.t > 900))) {
        drawStatic();
        awake = false;
        return;
      }

      ctx.clearRect(0, 0, viewW, viewH);

      const ringAge = ring.t < 0 ? 1e9 : now - ring.t;
      const ringR = ringAge * 0.85;
      const effR = Math.min(hoverRadius, Math.max(36, imgDrawH * 0.72));
      const r2 = effR * effR;
      let moving = false;

      for (let i = 0; i < dotCount; i++) {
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
          const f = (1 - d / effR) * 2.5;
          vx += (dx / d) * f;
          vy += (dy / d) * f;
        }

        // Click shockwave impulse
        if (ringAge < 900) {
          const rdx = hx - ring.x;
          const rdy = hy - ring.y;
          const dist = Math.hypot(rdx, rdy) || 1;
          const band = 1 - Math.min(1, Math.abs(dist - ringR) / 28);
          if (band > 0) {
            const impulse = band * 3.0 * (1 - ringAge / 900);
            vx += (rdx / dist) * impulse;
            vy += (rdy / dist) * impulse;
          }
        }

        vx = (vx + (hx - x) * 0.07) * 0.82;
        vy = (vy + (hy - y) * 0.07) * 0.82;
        x += vx;
        y += vy;

        if (Math.abs(vx) + Math.abs(vy) > 0.025 || Math.abs(x - hx) + Math.abs(y - hy) > 0.06) {
          moving = true;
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

        ctx.fillStyle = colors[i];
        ctx.beginPath();
        ctx.arc(x, y, dotRadius, 0, 6.2832);
        ctx.fill();
      }

      isSettled = !moving;
      awake = moving || ringAge < 900;

      // Only snap back to sharp raster image when all droplets are home AND pointer has left
      if (!awake && isSettled && pointerX < -1e4) {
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
      isSettled = false;
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const toLocal = (clientX: number, clientY: number) => {
      const b = canvas.getBoundingClientRect();
      return [clientX - b.left, clientY - b.top];
    };

    const onPointerMove = (e: PointerEvent) => {
      const [lx, ly] = toLocal(e.clientX, e.clientY);
      pointerX = lx;
      pointerY = ly;
      wake();
    };

    const onPointerLeave = () => {
      pointerX = -1e5;
      pointerY = -1e5;
      wake();
    };

    const onPointerDown = (e: PointerEvent) => {
      const [lx, ly] = toLocal(e.clientX, e.clientY);
      pointerX = lx;
      pointerY = ly;
      ring = { x: lx, y: ly, t: performance.now() };
      wake();
    };

    img.onload = () => {
      if (!alive) return;
      setImageReady(true);
      buildParticles();
      drawStatic();
    };
    img.src = src;

    const ro = new ResizeObserver(() => {
      if (!img.complete || !img.naturalWidth) return;
      buildParticles();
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
      className={`relative flex items-center justify-center touch-pan-y cursor-pointer select-none ${className}`}
      style={{ aspectRatio: String(aspectRatio) }}
    >
      <span className="sr-only">{alt}</span>
      {/* Canvas overhangs slightly via BLEED (-24px) so displaced chrome particles never clip */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none block transition-opacity duration-300 ${
          imageReady ? "opacity-100" : "opacity-0"
        }`}
        style={{ margin: "-24px" }}
      />
      {!imageReady && (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 680px, 780px"
          className="object-contain pointer-events-none"
        />
      )}
    </div>
  );
}
