"use client";

import { useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import EnquiryModal from "@/components/common/EnquiryModal";

export default function FloatingEnquiryTab() {
  const [modalOpen, setModalOpen] = useState(false);
  const pathname = usePathname();
  const isRovera = pathname?.includes("/developments/rovera");

  // Suppress fixed side tab on ROVERA projects/immersive view for full uncluttered viewport
  if (pathname === "/developments/rovera/projects" || pathname?.startsWith("/developments/rovera/projects/")) {
    return null;
  }

  return (
    <>
      {/* Glossy Chrome Vertical Tab on Right Edge — Calibrated Proportions for Mobile, Tablet & Laptop */}
      <aside aria-label="Quick Enquiry" className="fixed right-0 top-1/2 -translate-y-1/2 z-40">
        <button
          type="button"
          onClick={() => setModalOpen(true)}
          aria-label="Enquire Now"
          className="group flex items-center justify-center bg-black px-1.5 py-2.5 sm:px-2 sm:py-3 lg:px-2 lg:py-3.5 rounded-l-lg sm:rounded-l-xl border-l border-y border-white/20 hover:border-white/45 shadow-[0_8px_28px_rgba(0,0,0,0.3)] transition-[border-color,transform] duration-200 hover:scale-[1.03] active:scale-95 cursor-pointer select-none"
        >
          <Image
            src="/images/rovera/enquire-now-chrome.png"
            alt="Enquire Now"
            width={120}
            height={549}
            priority
            className="w-[20px] sm:w-[24px] lg:w-[28px] h-auto object-contain transition-transform duration-300 group-hover:scale-[1.04] pointer-events-none"
          />
        </button>
      </aside>

      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        projectName={isRovera ? "ROVERA (Devanahalli–Doddaballapura Road)" : "STTHIRA Portfolio Enquiry"}
      />
    </>
  );
}
