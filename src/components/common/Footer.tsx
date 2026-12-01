"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowUpRight, ArrowUp } from "lucide-react";
import LanguageSwitcher from "@/components/common/LanguageSwitcher";
import { COMPANY_INFO } from "@/lib/data";
import { useLanguage } from "@/context/LanguageContext";
import StthiraEmblem from "@/components/stthira/StthiraEmblem";
import HalftoneWordmarkFooter from "@/components/ui/halftone-wordmark-footer";

export default function Footer() {
  const currentYear = 2026;
  const { t } = useLanguage();
  const pathname = usePathname();
  const isRovera = pathname?.includes("/developments/rovera");

  // Suppress footer on ROVERA projects/immersive view — uses dedicated Yodezeen back button & controls
  if (pathname === "/developments/rovera/projects" || pathname?.startsWith("/developments/rovera/projects/")) {
    return null;
  }

  const scrollToTop = () => {
    if (typeof window === "undefined") return;
    const lenis = (
      window as unknown as {
        __lenis?: { scrollTo: (target: number, opts?: { duration?: number }) => void };
      }
    ).__lenis;
    if (lenis) {
      lenis.scrollTo(0, { duration: 1.1 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Curated vertical link stack matching Image 1's clean right-side layout with circular arrow badges
  const footerLinks = isRovera
    ? [
        { label: t("footer.projects", "Projects & Architecture"), href: "/developments/rovera/projects" },
        { label: t("footer.aboutStthira", "About STTHIRA"), href: "/about" },
        { label: t("footer.gallery", "Architectural Gallery"), href: "/gallery" },
        { label: t("footer.rera", "RERA Disclosures"), href: "/legal/rera" },
        { label: t("footer.terms", "Terms of Service"), href: "/legal/terms" },
        { label: t("footer.contactAdvisory", "Contact Advisory"), href: "/contact" },
      ]
    : [
        { label: "ROVERA Sanctuary", href: "/developments/rovera" },
        { label: t("footer.aboutStthira", "About STTHIRA"), href: "/about" },
        { label: t("footer.leadership", "Leadership & Governance"), href: "/leadership" },
        { label: t("footer.gallery", "Architectural Gallery"), href: "/gallery" },
        { label: t("footer.rera", "RERA Disclosures"), href: "/legal/rera" },
        { label: t("footer.terms", "Terms of Service"), href: "/legal/terms" },
      ];

  return (
    <footer className="bg-white text-neutral-900 border-t border-neutral-200 font-sans">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-8 sm:pb-10">
        {/* Upper Footer Band — Aligned cleanly to Reference Image 1 (Left Brand, Center Tagline, Right Arrow Links) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start pb-12 sm:pb-16">
          {/* Left Zone: Brand Icon + Wordmark */}
          <div className="lg:col-span-5 flex flex-wrap items-center gap-4 sm:gap-5">
            {isRovera ? (
              <>
                <Link
                  href="/developments/rovera"
                  className="group flex items-center transition-opacity hover:opacity-80 shrink-0"
                >
                  <div className="relative h-9 sm:h-11 aspect-[3.4/1] shrink-0 select-none">
                    <Image
                      src="/images/rovera/rovera-logo-color.png"
                      alt="ROVERA — Official Logo"
                      fill
                      sizes="(max-width: 640px) 160px, 210px"
                      className="object-contain object-left"
                    />
                  </div>
                </Link>

                <span className="hidden sm:inline text-neutral-300 font-light text-2xl">|</span>

                <Link
                  href="/"
                  className="group flex items-center gap-2 transition-opacity hover:opacity-80 shrink-0"
                >
                  <StthiraEmblem className="text-black w-5 h-6 transition-transform group-hover:scale-105 duration-300 shrink-0" />
                  <div className="flex flex-col">
                    <span className="font-editorial text-base sm:text-lg font-semibold tracking-[0.16em] uppercase text-black leading-tight">
                      STTHIRA
                    </span>
                    <span className="text-[8px] uppercase tracking-widest text-neutral-500 font-sans">
                      Master Developer
                    </span>
                  </div>
                </Link>
              </>
            ) : (
              <>
                <Link
                  href="/"
                  className="group flex items-center gap-2.5 transition-opacity hover:opacity-80 shrink-0"
                >
                  <StthiraEmblem className="text-black w-7 h-8 transition-transform group-hover:scale-105 duration-300 shrink-0" />
                  <span className="font-editorial text-2xl sm:text-3xl font-semibold tracking-[0.16em] uppercase text-black">
                    {t("partnership.stthiraBrand", "STTHIRA")}
                  </span>
                </Link>

                <span className="hidden sm:inline text-neutral-300 font-light text-2xl">|</span>

                <Link
                  href="/developments/rovera"
                  className="group flex items-center transition-opacity hover:opacity-80 shrink-0"
                >
                  <div className="relative h-10 sm:h-12 aspect-[3.4/1] shrink-0 select-none">
                    <Image
                      src="/images/rovera/rovera-logo-dark.png"
                      alt="ROVERA — Official Logo"
                      fill
                      sizes="(max-width: 640px) 160px, 210px"
                      className="object-contain object-left"
                    />
                  </div>
                </Link>
              </>
            )}
          </div>

          {/* Center-Right Zone: Minimal Statement Blurb matching Reference Image 1 */}
          <div className="lg:col-span-3">
            <p className="text-sm text-neutral-600 leading-relaxed font-normal max-w-[240px]">
              {isRovera
                ? "Crafted for quiet luxury. 3 acres of sovereign plotted living in North Bengaluru."
                : "Thoughtfully built. Timelessly envisioned. Master-planned estates across India."}
            </p>
            <div className="mt-4 flex items-center gap-3 text-neutral-500">
              <a
                href={COMPANY_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="STTHIRA LinkedIn"
                className="hover:text-[#d09800] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 8.76a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.07v8.37h2.78Z" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="STTHIRA Instagram"
                className="hover:text-[#d09800] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={COMPANY_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="STTHIRA YouTube"
                className="hover:text-[#d09800] transition-colors"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Right Zone: Clean Vertical Link Stack with Circular Arrow Icons matching Reference Image 1 */}
          <div className="lg:col-span-4 flex lg:justify-end">
            <ul className="w-full max-w-[300px] space-y-3">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between gap-4 py-1 text-sm font-medium text-neutral-700 hover:text-black transition-colors"
                  >
                    <span>{link.label}</span>
                    <span className="w-8 h-8 rounded-full border border-neutral-300 bg-white group-hover:bg-[#d09800] group-hover:border-[#d09800] group-hover:text-black text-neutral-800 flex items-center justify-center transition-colors shrink-0 shadow-2xs">
                      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Divider & Copyright / Centered Tagline / Back to Top Row matching Reference Image 1 */}
        <div className="pt-6 sm:pt-8 border-t border-neutral-200 grid grid-cols-1 md:grid-cols-3 items-center gap-4 text-xs text-neutral-500">
          {/* Left: Copyright + Subtle Legal Links */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>© {currentYear} STTHIRA Developments.</span>
            <Link href="/legal/privacy-policy" className="hover:text-[#d09800] transition-colors">
              Privacy
            </Link>
            <Link href="/legal/cookies" className="hover:text-[#d09800] transition-colors">
              Cookies
            </Link>
          </div>

          {/* Center: Minimal Statement matching Image 1 */}
          <div className="md:text-center text-neutral-600">
            {isRovera
              ? "ROVERA by STTHIRA • RERA & DPDP Compliant"
              : "Thoughtfully built. Timelessly envisioned."}
          </div>

          {/* Right: Language Switcher + Back to top button matching Reference Image 1 */}
          <div className="flex items-center md:justify-end gap-4 flex-wrap">
            <LanguageSwitcher dropUp={true} theme="light" />

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="group inline-flex items-center gap-2.5 text-xs font-medium text-neutral-700 hover:text-black transition-colors cursor-pointer shrink-0"
            >
              <span>Back to top</span>
              <span className="w-8 h-8 rounded-full bg-zinc-950 text-white group-hover:bg-[#d09800] group-hover:text-black flex items-center justify-center transition-colors shadow-xs">
                <ArrowUp className="w-4 h-4 transition-transform duration-200 group-hover:-translate-y-0.5" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Below-Footer Interactive Halftone Wordmark Band — Preserved Unchanged */}
      {isRovera ? (
        <div className="w-full border-t border-neutral-200 bg-white overflow-hidden">
          <HalftoneWordmarkFooter
            wordmark="rovera"
            label=""
            meta=""
            columns={[]}
            backToTop={false}
            preset="paper"
            palette={{
              background: "#ffffff",
              ink: "#121212",
              warm: "#d09800",
            }}
            height="clamp(72px, 20vw, 300px)"
            dotGap={6}
            radius={85}
            crop={0.12}
            interactive={true}
          />
        </div>
      ) : (
        <div className="w-full border-t border-neutral-200 bg-white overflow-hidden">
          <HalftoneWordmarkFooter
            wordmark="stthira"
            label=""
            meta=""
            columns={[]}
            backToTop={false}
            preset="paper"
            palette={{
              background: "#ffffff",
              ink: "#121212",
              warm: "#d09800",
            }}
            height="clamp(72px, 20vw, 300px)"
            dotGap={6}
            radius={85}
            crop={0.12}
            interactive={true}
          />
        </div>
      )}
    </footer>
  );
}
