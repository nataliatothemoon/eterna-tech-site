import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { Founder } from "@/components/sections/founder";

export const metadata: Metadata = {
  title: "Founder",
  description: "Why Natalia Stefanowski is building ETERNA — personal story and family memory, not clinical claims.",
  alternates: { canonical: "/founder" },
};

export default function FounderPage() {
  return (
    <PageShell>
      <div className="pt-16">
        <Founder variant="full" />
      </div>
    </PageShell>
  );
}
