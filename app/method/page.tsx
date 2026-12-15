import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { Methodology } from "@/components/sections/methodology";

export const metadata: Metadata = {
  title: "Method",
  description:
    "How ETERNA labels evidence — from traditional use through validated intervention — and editorial commitments.",
  alternates: { canonical: "/method" },
};

export default function MethodPage() {
  return (
    <PageShell>
      <div className="pt-16">
        <Methodology />
      </div>
    </PageShell>
  );
}
