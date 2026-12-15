import type { Metadata } from "next";
import { PageShell } from "@/components/layout/page-shell";
import { Builds } from "@/components/sections/builds";

export const metadata: Metadata = {
  title: "Tools",
  description:
    "Early ETERNA tools — tongue analysis (Lingua Map) and Dala Dari — labelled by stage, educational only.",
  alternates: { canonical: "/tools" },
};

export default function ToolsPage() {
  return (
    <PageShell>
      <div className="pt-16">
        <Builds variant="full" />
      </div>
    </PageShell>
  );
}
