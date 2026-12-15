import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Exists } from "@/components/sections/exists";
import { Why } from "@/components/sections/why";
import { Atlas } from "@/components/sections/atlas";
import { Architecture } from "@/components/sections/architecture";
import { Initiatives } from "@/components/sections/initiatives";
import { Builds } from "@/components/sections/builds";
import { Methodology } from "@/components/sections/methodology";
import { Vision } from "@/components/sections/vision";
import { Founder } from "@/components/sections/founder";
import { Newsletter } from "@/components/sections/newsletter";
import { getNav, site } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.company,
      alternateName: site.name,
      url: site.url,
      description: site.description,
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.name,
      description: site.description,
      publisher: { "@id": `${site.url}/#organization` },
      inLanguage: "en",
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <Header nav={getNav()} />
      <main id="main">
        <Hero />
        <Exists />
        <Why />
        <Atlas />
        <Architecture />
        <Initiatives />
        <Builds />
        <Methodology />
        <Vision />
        <Founder />
        <Newsletter />
      </main>
      <Footer />
      <script
        type="application/ld+json"
        // Static, trusted content only.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
