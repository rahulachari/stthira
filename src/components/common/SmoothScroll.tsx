"use client";

import { useEffect, useRef, ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

let initialDocumentLoadHandled = false;

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const navEntries =
      typeof performance !== "undefined"
        ? (performance.getEntriesByType?.("navigation") as
            | PerformanceNavigationTiming[]
            | undefined)
        : undefined;
    const isReload = navEntries?.[0]?.type === "reload";
    if ((!initialDocumentLoadHandled || isReload) && window.location.hash) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }
    initialDocumentLoadHandled = true;
    window.scrollTo(0, 0);

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) return;

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

    const lenis = new Lenis({
      lerp: 0.1,
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: !isCoarsePointer,
      wheelMultiplier: 1.0,
      syncTouch: false,
      touchMultiplier: 1,
    });

    lenisRef.current = lenis;
    (window as unknown as { __lenis?: Lenis }).__lenis = lenis;
    if (!window.location.hash) {
      lenis.scrollTo(0, { immediate: true });
    }

    lenis.on("scroll", ScrollTrigger.update);

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    // Only call ScrollTrigger.refresh when viewport width changes or initial load settles,
    // preventing sudden scroll-jumps when accordions or dynamic sections resize vertically.
    let lastWidth = window.innerWidth;
    let lastHeight = document.body.scrollHeight;
    let resizeRaf: number | null = null;
    let triggerTimer: ReturnType<typeof setTimeout> | null = null;

    const handleBodyResize = () => {
      if (resizeRaf === null) {
        resizeRaf = requestAnimationFrame(() => {
          resizeRaf = null;
          const nextHeight = document.body.scrollHeight;
          if (Math.abs(nextHeight - lastHeight) > 4) {
            lastHeight = nextHeight;
            lenis.resize();
          }
        });
      }
    };

    const handleWindowResize = () => {
      handleBodyResize();
      if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        if (triggerTimer) clearTimeout(triggerTimer);
        triggerTimer = setTimeout(() => {
          if (ScrollTrigger.getAll().length > 0) {
            ScrollTrigger.refresh();
          }
        }, 200);
      }
    };

    const resizeObserver =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(handleBodyResize) : null;
    resizeObserver?.observe(document.body);

    window.addEventListener("resize", handleWindowResize, { passive: true });

    const onLoadRefresh = () => {
      lenis.resize();
      if (ScrollTrigger.getAll().length > 0) {
        ScrollTrigger.refresh();
      }
    };
    window.addEventListener("load", onLoadRefresh, { once: true });

    // Capture in-page hash links before Next.js triggers a competing native jump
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
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        lenis.scrollTo(0, { duration: 1.0 });
        return;
      }

      const el = document.querySelector(hashPart);
      if (el instanceof HTMLElement) {
        e.preventDefault();
        if (window.location.hash) {
          window.history.replaceState(null, "", window.location.pathname + window.location.search);
        }
        lenis.resize();
        lenis.scrollTo(el, { offset: -80, duration: 1.05 });
      }
    };

    document.addEventListener("click", handleAnchorClick, true);

    return () => {
      document.removeEventListener("click", handleAnchorClick, true);
      window.removeEventListener("resize", handleWindowResize);
      window.removeEventListener("load", onLoadRefresh);
      if (resizeRaf !== null) cancelAnimationFrame(resizeRaf);
      if (triggerTimer) clearTimeout(triggerTimer);
      resizeObserver?.disconnect();
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
      lenisRef.current = null;
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.location.hash) {
      window.scrollTo(0, 0);
      lenisRef.current?.scrollTo(0, { immediate: true });
    }
    lenisRef.current?.resize();
    if (ScrollTrigger.getAll().length > 0) {
      ScrollTrigger.refresh();
    }
  }, [pathname]);

  return <>{children}</>;
}
