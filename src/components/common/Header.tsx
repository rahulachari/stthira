"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight, Phone, MessageSquare } from "lucide-react";
import EnquiryModal from "@/components/common/EnquiryModal";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";

const DRAWER_LINKS = [
  { name: "Overview", href: "/#" },
  { name: "Project Snapshot", href: "/#snapshot" },
  { name: "Why ROVERA", href: "/#why-rovera" },
  { name: "Amenities & Clubhouse", href: "/#amenities" },
  { name: "XL Villa Plots & Pricing", href: "/#pricing" },
  { name: "Master Plan", href: "/#master-plan" },
  { name: "Walkthrough", href: "/#walkthrough" },
  { name: "Land Intelligence", href: "/#land-intelligence" },
  { name: "Location & Connectivity", href: "/#location" },
  { name: "FAQ", href: "/#faq" },
  { name: "About STTHIRA", href: "/#about" },
  { name: "Projects & Architecture", href: "/projects" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [scrollDirection, setScrollDirection] = useState<"up" | "down">("up");
  const [onDark, setOnDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [enquiryProject, setEnquiryProject] = useState(
    "ROVERA (Devanahalli–Doddaballapura Road)"
  );
  const lastScrollYRef = useRef(0);

  const openModalWithContext = (projectLabel?: string) => {
    setEnquiryProject(projectLabel || "ROVERA (Devanahalli–Doddaballapura Road)");
    setEnquiryModalOpen(true);
  };
  const pathname = usePathname();
  const router = useRouter();
  const isLegalOrSub = pathname?.startsWith("/legal") || pathname?.startsWith("/admin");

  useEffect(() => {
    let ticking = false;
    const darkSections = Array.from(
      document.querySelectorAll("section.bg-black, section.bg-zinc-950, [data-theme='dark']")
    );

    const updateHeaderState = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      const isScrolledNow = y > 60 || Boolean(isLegalOrSub);
      setScrolled((prev) => (prev === isScrolledNow ? prev : isScrolledNow));

      const lastY = lastScrollYRef.current;
      if (y <= 120) {
        setScrollDirection((prev) => (prev === "up" ? prev : "up"));
      } else if (y - lastY > 14) {
        setScrollDirection((prev) => (prev === "down" ? prev : "down"));
      } else if (lastY - y > 14) {
        setScrollDirection((prev) => (prev === "up" ? prev : "up"));
      }
      if (y <= 120 || Math.abs(y - lastY) > 14) {
        lastScrollYRef.current = y;
      }

      if (isLegalOrSub || y <= 60) {
        setOnDark((prev) => (prev === true ? prev : true));
        return;
      }

      const triggerY = 40;
      let overDark = false;
      for (let i = 0; i < darkSections.length; i++) {
        const rect = darkSections[i].getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= triggerY) {
          overDark = true;
          break;
        }
      }
      setOnDark((prev) => (prev === overDark ? prev : overDark));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          updateHeaderState();
          ticking = false;
        });
      }
    };

    updateHeaderState();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isLegalOrSub]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Suppress global navbar on /projects immersive gallery view
  if (pathname === "/projects" || pathname?.startsWith("/projects/")) {
    return null;
  }

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);

    if (href.startsWith("/#") && pathname === "/") {
      const hash = href.slice(1);
      if (hash === "#") {
        const lenis = (window as unknown as { __lenis?: { scrollTo: (t: number, o?: { duration?: number }) => void } }).__lenis;
        if (lenis) lenis.scrollTo(0, { duration: 1.0 });
        else window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const el = document.querySelector(hash);
      if (el instanceof HTMLElement) {
        setTimeout(() => {
          const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o?: { offset?: number; duration?: number }) => void } }).__lenis;
          if (lenis) lenis.scrollTo(el, { offset: -80, duration: 1.05 });
          else el.scrollIntoView({ behavior: "smooth" });
        }, 280);
        return;
      }
    }

    router.push(href);
  };

  // Desktop/Tablet visual tone matching Eventive scroll header + ROVERA theme (no heavy backdrop blur over video)
  const isOverlayOpen = mobileMenuOpen;
  const desktopHeaderTone = isOverlayOpen
    ? "bg-transparent text-white"
    : !scrolled
    ? "bg-transparent text-white"
    : onDark
    ? "bg-[#09090b]/94 border-b border-white/10 text-white"
    : "bg-white/95 border-b border-zinc-200/80 shadow-[0_1px_0_0_rgba(0,0,0,0.06)] text-zinc-950";

  // Mobile visual tone matching lagos.co.in (transparent at top hero -> crisp white sticky bar on scroll)
  const mobileHeaderTone = isOverlayOpen
    ? "bg-transparent text-white"
    : scrolled
    ? "bg-white/95 shadow-[0_1px_0_0_rgba(0,0,0,0.08)] text-zinc-950"
    : "bg-transparent text-white";

  const showLightInkOnDesktop = isOverlayOpen || !scrolled || onDark;
  const showLightInkOnMobile = isOverlayOpen || !scrolled;

  return (
    <>
      <header
        className={`rovera-header ${
          scrollDirection === "down" && !isOverlayOpen ? "ev-scroll-down" : "ev-scroll-up"
        }`}
      >
        {/* DESKTOP & TABLET HEADER (>= 768px): Eventive-Inspired 3-Column Layout */}
        <div
          className={`hidden md:grid md:grid-cols-[1fr_auto_1fr] items-center h-20 px-6 lg:px-10 transition-colors duration-300 ${desktopHeaderTone}`}
        >
          {/* Left: Animated Eventive Hamburger Toggle */}
          <div className="justify-self-start flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className={`group flex items-center gap-3 py-2 px-1 cursor-pointer transition-colors ${
                showLightInkOnDesktop ? "text-white" : "text-zinc-950"
              }`}
            >
              <span className={`ev-menu ${mobileMenuOpen ? "js-toggled" : ""}`} aria-hidden="true">
                <span className="ev-bar ev-bar-1" />
                <span className="ev-bar ev-bar-2" />
                <span className="ev-bar ev-bar-3" />
              </span>
              <span className="hidden lg:inline font-mono text-[11px] uppercase tracking-[0.2em] font-semibold">
                {mobileMenuOpen ? "Close" : "Menu"}
              </span>
            </button>
          </div>

          {/* Center: ROVERA Brand Logo Centered in Middle */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="justify-self-center flex items-center transition-opacity hover:opacity-85"
          >
            <div
              className={`relative h-9 md:h-10 lg:h-11 w-32 md:w-36 lg:w-44 select-none transition-all duration-300 ${
                showLightInkOnDesktop ? "drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]" : ""
              }`}
            >
              <Image
                src="/images/rovera/rovera-logo-color.png"
                alt="ROVERA"
                fill
                priority
                sizes="(max-width: 1024px) 144px, 176px"
                className="object-contain object-center"
              />
            </div>
          </Link>

          {/* Right: Enquiry CTA + STTHIRA Logo */}
          <div className="justify-self-end flex items-center gap-3 lg:gap-4 shrink-0">
            {/* Enquiry Expanding Circle Pill */}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openModalWithContext("ROVERA (Devanahalli–Doddaballapura Road)");
              }}
              className="rovera-enquiry-btn font-mono text-[10px] lg:text-xs uppercase tracking-wider shrink-0"
            >
              <span className="rovera-enquiry-icon">
                <ArrowRight className="w-3.5 h-3.5 stroke-[2.2]" />
              </span>
              <span>Enquiry</span>
            </button>

            {/* STTHIRA Crest & Wordmark Beside Enquiry */}
            <Link
              href="/#about"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  handleNavClick("/#about");
                }
              }}
              className="flex items-center gap-1.5 lg:gap-2 shrink-0 rounded-full pl-1 py-1 transition-opacity hover:opacity-80"
              title="About STTHIRA Developments"
            >
              <svg
                viewBox="0 0 348 420"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className={`w-4 h-5 lg:w-5 lg:h-6 shrink-0 transition-colors duration-200 ${
                  showLightInkOnDesktop ? "text-[#f0b822]" : "text-[#d09800]"
                }`}
              >
                <path
                  id="stthira-hdr-tier"
                  d="M 0,0 L 100,0 L 100,140 L 85,140 L 85,106 C 85,68 38,32 0,32 Z"
                />
                <use href="#stthira-hdr-tier" x="0" y="0" />
                <use href="#stthira-hdr-tier" x="0" y="140" />
                <use href="#stthira-hdr-tier" x="124" y="0" />
                <use href="#stthira-hdr-tier" x="124" y="140" />
                <use href="#stthira-hdr-tier" x="124" y="280" />
                <use href="#stthira-hdr-tier" x="248" y="140" />
                <use href="#stthira-hdr-tier" x="248" y="280" />
              </svg>
              <div className="flex flex-col text-left leading-none">
                <span
                  className={`font-editorial text-[9.5px] lg:text-[11px] tracking-[0.15em] lg:tracking-[0.18em] font-semibold uppercase transition-colors duration-200 ${
                    showLightInkOnDesktop ? "text-white" : "text-zinc-950"
                  }`}
                >
                  STTHIRA
                </span>
                <span
                  className={`text-[6px] lg:text-[7px] tracking-[0.18em] lg:tracking-[0.22em] uppercase mt-0.5 font-sans transition-colors duration-200 ${
                    showLightInkOnDesktop ? "text-zinc-300" : "text-zinc-500"
                  }`}
                >
                  DEVELOPMENTS
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* MOBILE TOP HEADER (< 768px): Lagos.co.in Layout (ROVERA Left, Hamburger + STTHIRA Right) */}
        <div
          className={`flex md:hidden items-center justify-between h-16 px-4 transition-colors duration-300 ${mobileHeaderTone}`}
        >
          {/* Mobile Left: ROVERA Logo */}
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center shrink-0"
          >
            <div
              className={`relative h-8 w-28 select-none transition-all duration-300 ${
                showLightInkOnMobile ? "drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)]" : ""
              }`}
            >
              <Image
                src="/images/rovera/rovera-logo-color.png"
                alt="ROVERA"
                fill
                priority
                sizes="112px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Mobile Right: Animated Eventive Hamburger + STTHIRA Crest Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                showLightInkOnMobile ? "text-white" : "text-zinc-950"
              }`}
            >
              <span className={`ev-menu ${mobileMenuOpen ? "js-toggled" : ""}`} aria-hidden="true">
                <span className="ev-bar ev-bar-1" />
                <span className="ev-bar ev-bar-2" />
                <span className="ev-bar ev-bar-3" />
              </span>
            </button>

            <Link
              href="/#about"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  handleNavClick("/#about");
                }
              }}
              className="flex items-center gap-1.5 shrink-0"
              title="About STTHIRA Developments"
            >
              <svg
                viewBox="0 0 348 420"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className={`w-4 h-5 shrink-0 transition-colors duration-300 ${
                  showLightInkOnMobile ? "text-[#f0b822]" : "text-[#d09800]"
                }`}
              >
                <path
                  id="stthira-mob-tier"
                  d="M 0,0 L 100,0 L 100,140 L 85,140 L 85,106 C 85,68 38,32 0,32 Z"
                />
                <use href="#stthira-mob-tier" x="0" y="0" />
                <use href="#stthira-mob-tier" x="0" y="140" />
                <use href="#stthira-mob-tier" x="124" y="0" />
                <use href="#stthira-mob-tier" x="124" y="140" />
                <use href="#stthira-mob-tier" x="124" y="280" />
                <use href="#stthira-mob-tier" x="248" y="140" />
                <use href="#stthira-mob-tier" x="248" y="280" />
              </svg>
              <div className="flex flex-col text-left leading-none">
                <span
                  className={`font-editorial text-[9.5px] tracking-[0.14em] font-semibold uppercase transition-colors duration-300 ${
                    showLightInkOnMobile ? "text-white" : "text-zinc-950"
                  }`}
                >
                  STTHIRA
                </span>
                <span
                  className={`text-[6px] tracking-[0.18em] uppercase mt-0.5 font-sans transition-colors duration-300 ${
                    showLightInkOnMobile ? "text-zinc-300" : "text-zinc-500"
                  }`}
                >
                  DEVELOPMENTS
                </span>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* EVENTIVE RADIAL EXPANDING FULLSCREEN MENU (Mobile & Desktop) */}
      <div
        className={`ev-menu-overlay fixed inset-0 z-50 bg-[#09090b] text-white ${
          mobileMenuOpen ? "is-open pointer-events-auto" : "pointer-events-none"
        }`}
        aria-hidden={!mobileMenuOpen}
      >
        {/* Scaled Inner Fullscreen Menu */}
        <div
          className="ev-menu-scale relative z-10 h-full w-full flex flex-col justify-between px-6 sm:px-10 lg:px-16 pt-20 pb-24 sm:pt-24 sm:pb-10 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Fullscreen Navigation Menu"
        >
          <div className="max-w-6xl w-full mx-auto flex-1 flex flex-col justify-center py-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#d09800] mb-5">
              Navigation • ROVERA 3-Acre Sanctuary
            </p>
            <nav className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-1">
              {DRAWER_LINKS.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  style={{
                    transitionDelay: mobileMenuOpen ? `${Math.min(idx * 28 + 120, 440)}ms` : "0ms",
                  }}
                  className={`group flex items-center justify-between py-3.5 sm:py-4 border-b border-white/10 text-left transition-all duration-350 cursor-pointer ${
                    mobileMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3"
                  }`}
                >
                  <span className="font-componentry text-xl sm:text-2xl tracking-[-0.02em] text-zinc-200 group-hover:text-[#d09800] group-hover:translate-x-2 transition-all duration-200">
                    {item.name}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#d09800] transition-colors shrink-0" />
                </button>
              ))}
            </nav>
          </div>

          <div className="max-w-6xl w-full mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shrink-0">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openModalWithContext("ROVERA — Reserve Your Villa Plot");
                }}
                className="px-7 py-3 bg-[#d09800] text-black text-xs uppercase tracking-widest font-semibold hover:bg-white transition-colors rounded-full cursor-pointer"
              >
                Reserve Your Villa Plot
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openModalWithContext("ROVERA — Request Instant Callback");
                }}
                className="px-5 py-3 border border-white/25 text-white hover:border-[#d09800] hover:text-[#d09800] text-xs uppercase tracking-widest font-medium rounded-full transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Advisory</span>
              </button>
            </div>
            <div className="flex items-center justify-between sm:justify-end gap-4 text-xs text-zinc-400">
              <span>© 2026 ROVERA SANCTUARY</span>
              <LanguageSwitcher dropUp={true} theme="dark" />
            </div>
          </div>
        </div>
      </div>

      {/* MOBILE BOTTOM STICKY ACTION BAR (< 768px): Lagos.co.in Style Matched to ROVERA Theme */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 grid grid-cols-3 border-t border-zinc-200 bg-white/96 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        <button
          type="button"
          onClick={() => openModalWithContext("ROVERA — Request Call Back")}
          className="flex flex-col items-center justify-center py-2.5 text-[10px] font-medium uppercase tracking-widest text-zinc-900 hover:text-[#d09800] transition-colors cursor-pointer"
        >
          <Phone className="w-4 h-4 mb-1" />
          <span>Call Us</span>
        </button>
        <button
          type="button"
          onClick={() => openModalWithContext("ROVERA — Connect via WhatsApp")}
          className="flex flex-col items-center justify-center py-2.5 text-[10px] font-medium uppercase tracking-widest text-zinc-900 hover:text-[#d09800] border-x border-zinc-200 transition-colors cursor-pointer"
        >
          <svg
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="w-4 h-4 mb-1"
          >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          <span>WhatsApp</span>
        </button>
        <button
          type="button"
          onClick={() => openModalWithContext("ROVERA (Devanahalli–Doddaballapura Road)")}
          className="flex flex-col items-center justify-center py-2.5 text-[10px] font-semibold uppercase tracking-widest bg-zinc-950 text-white hover:bg-[#d09800] hover:text-black transition-colors cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 mb-1 text-[#d09800]" />
          <span>Enquiry</span>
        </button>
      </div>

      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        projectName={enquiryProject}
      />
    </>
  );
}
