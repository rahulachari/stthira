"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import EnquiryModal from "@/components/common/EnquiryModal";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const pathname = usePathname();
  const isLegalOrSub = pathname?.startsWith("/legal") || pathname?.startsWith("/admin");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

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
        className={`fixed top-0 left-0 right-0 z-30 transition-colors duration-300 py-3 sm:py-4 ${
          isLegalOrSub
            ? "bg-black/95 backdrop-blur-md text-white border-b border-neutral-900"
            : scrolled
            ? "bg-white/95 backdrop-blur-md text-zinc-950 border-b border-zinc-200/80 shadow-2xs"
            : "bg-transparent border-none text-white pointer-events-none"
        }`}
      >
        <div className="w-full flex items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left Floating ROVERA Brand */}
          <Link
            href="/"
            className="pointer-events-auto group flex items-center gap-3 shrink-0 transition-opacity hover:opacity-90"
          >
            <div
              className={`relative h-8 sm:h-12 md:h-14 w-24 sm:w-44 md:w-52 select-none shrink-0 transition-all duration-300 ${
                !scrolled ? "drop-shadow-[0_2px_8px_rgba(0,0,0,0.35)]" : ""
              }`}
            >
              <Image
                src="/images/rovera/rovera-logo-color.png"
                alt="ROVERA"
                fill
                priority
                sizes="(max-width: 640px) 112px, 208px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* Right Side Cluster: MENU Button Beside STTHIRA Logo at Outer Corner */}
          <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              className="py-2 px-3 sm:px-4 transition-colors duration-300 cursor-pointer shrink-0 flex items-center gap-2 sm:gap-2.5 rounded-full bg-zinc-950 hover:bg-zinc-800 text-white border border-zinc-800/80 shadow-[0_4px_20px_rgba(0,0,0,0.14)]"
            >
              <div className="relative w-4 sm:w-5 h-3.5 flex flex-col justify-between items-center overflow-visible">
                <span
                  className={`h-[1.5px] w-4 sm:w-5 rounded-full bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] transform origin-center ${
                    mobileMenuOpen ? "translate-y-[6px] rotate-45" : "translate-y-0 rotate-0"
                  }`}
                />
                <span
                  className={`h-[1.5px] w-4 sm:w-5 rounded-full bg-white transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    mobileMenuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
                  }`}
                />
                <span
                  className={`h-[1.5px] w-4 sm:w-5 rounded-full bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] transform origin-center ${
                    mobileMenuOpen ? "-translate-y-[6px] -rotate-45" : "translate-y-0 rotate-0"
                  }`}
                />
              </div>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-widest font-semibold min-w-[30px] sm:min-w-[34px] text-left transition-opacity duration-200 text-white">
                {mobileMenuOpen ? "Close" : "Menu"}
              </span>
            </button>

            <Link
              href="/#about"
              className="flex items-center gap-1.5 sm:gap-2 shrink-0 rounded-full bg-white/95 hover:bg-white backdrop-blur-md border border-zinc-200/90 shadow-[0_4px_20px_rgba(0,0,0,0.08)] px-2.5 py-1.5 sm:px-4 sm:py-1.5 transition-all hover:shadow-md text-zinc-950"
              title="About STTHIRA Developments"
            >
              <svg
                viewBox="0 0 348 420"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="w-3.5 h-4 sm:w-4 sm:h-5 text-[#d09800] shrink-0"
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
                <span className="font-editorial text-[10px] sm:text-[11px] tracking-[0.16em] sm:tracking-[0.18em] font-semibold uppercase text-zinc-950">
                  STTHIRA
                </span>
                <span className="text-[6.5px] sm:text-[7px] tracking-[0.2em] sm:tracking-[0.22em] uppercase mt-0.5 text-zinc-500 font-sans">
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
