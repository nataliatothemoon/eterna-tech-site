import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Builds } from "@/components/sections/builds";
import { Why } from "@/components/sections/why";
import { Problems } from "@/components/sections/problems";
import { Atlas } from "@/components/sections/atlas";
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

/**
 * IA v2 home: manifesto hero → Tools → Mission → Problems → Atlas teaser →
 * Founder story band → Follow. Depth lives on /tools /atlas /method /founder.
 */
export default function HomePage() {
  return (
    <>
      <Header nav={getNav()} />
      <main id="main">
        <Hero />
        <Builds variant="home" />
        <Why />
        <Problems />
        <Atlas variant="teaser" />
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
