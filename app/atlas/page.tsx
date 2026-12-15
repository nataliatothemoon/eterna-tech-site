import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { Atlas } from "@/components/sections/atlas";
import { Architecture } from "@/components/sections/architecture";
import { Initiatives } from "@/components/sections/initiatives";
import { Vision } from "@/components/sections/vision";

export const metadata: Metadata = {
  title: "Living Knowledge Atlas",
  description:
    "ETERNA’s long-term Atlas ambition — conceptual only today. Architecture, research probes, and near horizons.",
  alternates: { canonical: "/atlas" },
};

export default function AtlasPage() {
  return (
    <PageShell>
      <div className="pt-16">
        <Atlas variant="full" />
        <Architecture />
        <Initiatives />
        <Vision />
      </div>
    </PageShell>
  );
}
