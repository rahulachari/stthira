"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, X } from "lucide-react";
import EnquiryModal from "@/components/common/EnquiryModal";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [onDark, setOnDark] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const pathname = usePathname();
  const isLegalOrSub = pathname?.startsWith("/legal") || pathname?.startsWith("/admin");

  useEffect(() => {
    let ticking = false;

    const updateHeaderTheme = () => {
      const y = window.scrollY || window.pageYOffset || 0;
      const isScrolledNow = y > 20 || Boolean(isLegalOrSub);
      setScrolled(isScrolledNow);

      if (isLegalOrSub || y < 20) {
        // Legal dark hero header or main full-bleed Hero video -> light text on dark glass
        setOnDark(true);
        return;
      }

      // Check whether the top-docked header vertical center sits over a dark band (#walkthrough, #about, etc.)
      const triggerY = 34;
      const darkSections = document.querySelectorAll(
        "section.bg-black, section.bg-zinc-950, [data-theme='dark'], section#about"
      );
      let overDark = false;
      for (let i = 0; i < darkSections.length; i++) {
        const rect = darkSections[i].getBoundingClientRect();
        if (rect.top <= triggerY && rect.bottom >= triggerY) {
          overDark = true;
          break;
        }
      }
      setOnDark(overDark);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(() => {
          updateHeaderTheme();
          ticking = false;
        });
      }
    };

    updateHeaderTheme();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isLegalOrSub]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  // Suppress global navbar on /projects immersive gallery view — uses dedicated back button & controls
  if (pathname === "/projects" || pathname?.startsWith("/projects/")) {
    return null;
  }

  const drawerLinks = [
    { name: "Overview", href: "/#" },
    { name: "Project Snapshot", href: "/#snapshot" },
    { name: "Why ROVERA", href: "/#why-rovera" },
    { name: "Amenities", href: "/#amenities" },
    { name: "XL Villa Plots & Pricing", href: "/#pricing" },
    { name: "Master Plan", href: "/#master-plan" },
    { name: "Walkthrough", href: "/#walkthrough" },
    { name: "Land Intelligence", href: "/#land-intelligence" },
    { name: "Location & Connectivity", href: "/#location" },
    { name: "FAQ", href: "/#faq" },
    { name: "About STTHIRA", href: "/#about" },
    { name: "Projects & Architecture", href: "/projects" },
  ];

  return (
    <>
      <header
        className={`rovera-header ${scrolled ? "scrolled" : ""} ${
          onDark ? "theme-on-dark" : "theme-on-light"
        }`}
      >
        <div className="rovera-header-inner">
          {/* Left Side: ROVERA Brand */}
          <Link
            href="/"
            className="pointer-events-auto group flex items-center shrink-0 transition-opacity hover:opacity-90"
          >
            <div
              className={`relative h-7 sm:h-10 md:h-11 w-24 sm:w-36 md:w-40 select-none shrink-0 transition-all duration-300 ${
                onDark || !scrolled ? "drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]" : ""
              }`}
            >
              <Image
                src="/images/rovera/rovera-logo-color.png"
                alt="ROVERA"
                fill
                priority
                sizes="(max-width: 640px) 96px, 160px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Right Side Only: Enquiry Pill + Menu Button + STTHIRA Logo */}
          <div className="pointer-events-auto flex items-center gap-2 sm:gap-3.5 shrink-0">
            {/* 1. Signature Expanding Circle Enquiry Pill Button */}
            <button
              type="button"
              onClick={() => setEnquiryModalOpen(true)}
              className="rovera-enquiry-btn font-mono text-[10px] sm:text-xs uppercase tracking-wider shrink-0"
            >
              <span className="rovera-enquiry-icon">
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 stroke-[2.2]" />
              </span>
              <span>Enquiry</span>
            </button>

            {/* 2. Menu Button Beside STTHIRA Logo */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className={`px-3 sm:px-3.5 py-2 rounded-full border transition-all duration-200 cursor-pointer shrink-0 flex items-center gap-2 ${
                onDark || !scrolled
                  ? "bg-black/45 hover:bg-black/65 text-white border-white/25 backdrop-blur-md shadow-sm"
                  : "bg-zinc-950/90 hover:bg-zinc-950 text-white border-zinc-800/80 shadow-xs"
              }`}
            >
              <div className="relative w-4 h-3 flex flex-col justify-between items-center overflow-visible">
                <span
                  className={`h-[1.5px] w-4 rounded-full bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] transform origin-center ${
                    mobileMenuOpen ? "translate-y-[5px] rotate-45" : "translate-y-0 rotate-0"
                  }`}
                />
                <span
                  className={`h-[1.5px] w-4 rounded-full bg-white transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileMenuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
                  }`}
                />
                <span
                  className={`h-[1.5px] w-4 rounded-full bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] transform origin-center ${
                    mobileMenuOpen ? "-translate-y-[5px] -rotate-45" : "translate-y-0 rotate-0"
                  }`}
                />
              </div>
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-widest font-semibold text-white">
                {mobileMenuOpen ? "Close" : "Menu"}
              </span>
            </button>

            {/* 3. STTHIRA Crest & Logo */}
            <Link
              href="/#about"
              className="flex items-center gap-1.5 sm:gap-2 shrink-0 rounded-full px-1.5 py-1 transition-opacity hover:opacity-80"
              title="About STTHIRA Developments"
            >
              <svg
                viewBox="0 0 348 420"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className={`w-4 h-5 sm:w-5 sm:h-6 shrink-0 transition-colors duration-200 ${
                  onDark || !scrolled ? "text-[#f0b822]" : "text-[#d09800]"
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
                  className={`font-editorial text-[9.5px] sm:text-[11px] tracking-[0.15em] sm:tracking-[0.18em] font-semibold uppercase transition-colors duration-200 ${
                    onDark || !scrolled ? "text-white" : "text-zinc-950"
                  }`}
                >
                  STTHIRA
                </span>
                <span
                  className={`text-[6px] sm:text-[7px] tracking-[0.18em] sm:tracking-[0.22em] uppercase mt-0.5 font-sans transition-colors duration-200 ${
                    onDark || !scrolled ? "text-zinc-300" : "text-zinc-500"
                  }`}
                >
                  DEVELOPMENTS
                </span>
              </div>
            </Link>
          </div>
        </div>
      </header>

      {/* Blurred Backdrop */}
      <div
        className={`fixed inset-0 bg-black/60 backdrop-blur-md z-40 transition-opacity duration-300 ease-out ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Right-Hand Navigation Drawer */}
      <aside
        className={`fixed top-0 right-0 bottom-0 z-50 w-full sm:w-[420px] max-w-[90vw] bg-[#111113] text-white shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-neutral-800/80 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation Menu"
      >
        <div className="p-6 sm:p-7 flex items-center justify-between border-b border-neutral-800/80 shrink-0">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="flex items-center transition-opacity hover:opacity-90"
          >
            <div className="relative h-10 sm:h-11 w-36 select-none">
              <Image
                src="/images/rovera/rovera-logo-color.png"
                alt="ROVERA"
                fill
                sizes="144px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
            className="w-10 h-10 rounded-full border border-neutral-700 hover:border-neutral-500 flex items-center justify-center text-white bg-white/5 hover:bg-white/10 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          {drawerLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-between py-4 px-6 sm:px-8 border-b border-neutral-800/60 text-base sm:text-lg font-medium text-neutral-200 hover:text-[#d09800] group transition-colors"
            >
              <span className="group-hover:translate-x-1.5 transition-transform duration-200">
                {item.name}
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-neutral-700 group-hover:bg-[#d09800] transition-colors" />
            </Link>
          ))}
        </nav>

        <div className="p-6 sm:p-8 border-t border-neutral-800/80 space-y-4 bg-[#0d0d0f] shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setEnquiryModalOpen(true);
            }}
            className="w-full py-3.5 bg-[#d09800] text-black text-xs uppercase tracking-widest font-semibold hover:bg-[#b58400] transition-colors text-center rounded-full shadow-lg cursor-pointer"
          >
            Reserve Your Villa Plot
          </button>

          <div className="flex items-center justify-between text-xs text-neutral-500 pt-1">
            <span>© 2026 ROVERA SANCTUARY</span>
            <LanguageSwitcher dropUp={true} theme="dark" />
          </div>
        </div>
      </aside>

      <EnquiryModal
        isOpen={enquiryModalOpen}
        onClose={() => setEnquiryModalOpen(false)}
        projectName="ROVERA (Devanahalli–Doddaballapura Road)"
      />
    </>
  );
}
