import { Metadata } from "next";
import { Suspense } from "react";
import RoveraProjectsView from "@/components/rovera/RoveraProjectsView";

export const metadata: Metadata = {
  title: "Architectural Works & Portfolio — ROVERA",
  description:
    "Explore the complete portfolio of architectural zones, master planning, bespoke villa typologies, clubhouse pavilion, and botanical landscape design across the 3-acre ROVERA enclave.",
};

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <RoveraProjectsView />
    </Suspense>
  );
}
