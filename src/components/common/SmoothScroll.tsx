"use client";

import { useEffect, useRef, ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Strictly disable automatic browser scroll restoration
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo(0, 0);
    }

    // Check for user prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    // Detect primary coarse-pointer touchscreens (phones/tablets) so hybrid Windows/Mac laptops still get fluid wheel smoothing
    const isCoarsePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;

    const lenis = new Lenis({
      lerp: 0.09,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: !isCoarsePointer,
      wheelMultiplier: 0.9,
      syncTouch: false,
      touchMultiplier: 1,
    });

    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

    // Synchronize Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    // Initial top reset and sync
    lenis.scrollTo(0, { immediate: true });
    ScrollTrigger.refresh();

    // Debounced resize observer: prevents layout thrashing on accordion/image updates
    let resizeRaf: number | null = null;
    let triggerTimer: ReturnType<typeof setTimeout> | null = null;
    let resizeObserver: ResizeObserver | null = null;

    const scheduleResize = () => {
      if (resizeRaf === null) {
        resizeRaf = requestAnimationFrame(() => {
          resizeRaf = null;
          lenis.resize();
        });
      }
      if (triggerTimer) clearTimeout(triggerTimer);
      triggerTimer = setTimeout(() => {
        if (ScrollTrigger.getAll().length > 0) {
          ScrollTrigger.refresh();
        }
      }, 180);
    };

    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(scheduleResize);
      resizeObserver.observe(document.body);
    }

    window.addEventListener("resize", scheduleResize, { passive: true });

    // Smoothly handle in-page hash anchor links via Lenis
    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest("a");
      if (!target) return;
      const href = target.getAttribute("href");
      if (!href) return;

      const hashIndex = href.indexOf("#");
      if (hashIndex === -1) return;

      const pathPart = href.slice(0, hashIndex);
      const hashPart = href.slice(hashIndex);
      if (pathPart && pathPart !== window.location.pathname) return;

      if (hashPart === "#") {
        e.preventDefault();
        lenis.scrollTo(0, { duration: 1.0 });
        return;
      }

      const el = document.querySelector(hashPart);
      if (el instanceof HTMLElement) {
        e.preventDefault();
        lenis.scrollTo(el, { offset: -80, duration: 1.0 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      window.removeEventListener("resize", scheduleResize);
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
      if (triggerTimer) clearTimeout(triggerTimer);
      if (resizeObserver) resizeObserver.disconnect();
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  // On route change, immediately scroll to top without delay
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.scrollTo(0, 0);
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
      lenisRef.current.resize();
      if (ScrollTrigger.getAll().length > 0) {
        ScrollTrigger.refresh();
      }
    }
  }, [pathname]);

  return <>{children}</>;
}
