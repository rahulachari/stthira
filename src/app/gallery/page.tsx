import GalleryView from "@/components/common/GalleryView";

export const metadata = {
  title: "Architectural Gallery — Monochromatic Luxury Visuals | STTHIRA",
  description:
    "Explore the architectural visual archives of STTHIRA. Monochromatic luxury photography showcasing monolithic geometry, landscape planning, and master-planned terrain.",
};

export default function GalleryPage() {
  const allImages = [
    { url: "/images/stthira/hero-cinematic.jpg", title: "Cinematic Gatehouse Perspective", category: "Architecture" },
    { url: "/images/stthira/brand-story.jpg", title: "Sculptural Monolith Cantilever", category: "Architecture" },
    { url: "/images/stthira/entrance-structure.jpg", title: "Geometric Stone & Flamed Basalt Architecture", category: "Architecture" },
    { url: "/images/stthira/modern-architecture.jpg", title: "Contemporary Villa Design Language", category: "Architecture" },
    { url: "/images/stthira/aerial-view.jpg", title: "Master-Planned Landscape Perspective", category: "Master Planning" },
    { url: "/images/stthira/landscape-nature.jpg", title: "Internal Bioswales & Native Tree Canopies", category: "Nature" },
    { url: "/images/stthira/lifestyle-amenities.jpg", title: "Curated Open Grounds & Amenities", category: "Nature" },
    { url: "/images/stthira/masterplan-visual.jpg", title: "Spatial Topography & Zoning Study", category: "Master Planning" },
    { url: "/images/stthira/director-lokesh.jpg", title: "Executive Governance Portrait", category: "Leadership" },
    { url: "/images/stthira/footer-dark.jpg", title: "Basalt & Cast-In-Place Concrete Geometry", category: "Details" },
  ];

  return (
    <div className="bg-white text-neutral-900">
      {/* Header */}
      <section className="bg-black text-white pt-32 pb-24 sm:pt-40 sm:pb-32 border-b border-neutral-900">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="max-w-4xl space-y-6">
            <span className="text-xs uppercase tracking-[0.3em] text-neutral-400 font-sans block">
              The Visual Archives
            </span>
            <h1 className="font-editorial text-3xl sm:text-5xl md:text-7xl lg:text-8xl font-light uppercase tracking-tight leading-[0.95] break-words">
              ARCHITECTURAL GALLERY
            </h1>
            <p className="font-sans text-neutral-300 text-base sm:text-xl font-light leading-relaxed max-w-2xl">
              A curated photographic study in monochrome restraint, natural daylight, monumental concrete, and planned landscape integration.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery Canvas */}
      <section className="py-20 max-w-7xl mx-auto px-6 sm:px-8">
        <GalleryView images={allImages} showFilters={true} />
      </section>
    </div>
  );
}

