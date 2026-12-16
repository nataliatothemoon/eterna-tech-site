/**
 * All editorial copy lives here so it can be reviewed and revised without
 * touching layout code. Content principles (see AGENTS.md):
 *  - Never imply a traditional remedy is clinically proven without evidence.
 *  - Always label the stage of a project: concept, research stage, prototype.
 *  - The Atlas is a long-term ambition, not an existing product.
 */

export type StageId = "research" | "concept" | "prototype";

export const stages: Record<StageId, { label: string; note: string }> = {
  research: {
    label: "Research stage",
    note: "Early research and documentation. Nothing here is a finished product.",
  },
  concept: {
    label: "Concept stage",
    note: "Being defined. No working system exists yet.",
  },
  prototype: {
    label: "Prototype",
    note: "A working early build that can be tried. It is not clinically validated and is not medical advice.",
  },
};

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

/**
 * Hero mission line options (Natalia review). Release candidate uses the
 * option C opening (“Ancient knowledge. Modern tools.”) with her
 * richest-database support line. Hedged for AGENTS.md (pathways / options,
 * not claimed cures).
 */
export const heroMissionOptions = {
  A: "Preserve ancient medicinal knowledge before it vanishes — and build tools so people anywhere can find pathways that fit their body, restoring medical autonomy without overclaiming.",
  B: "Preserve ancient medicinal knowledge before it vanishes, consolidate deep local knowledge for modern use, and give people anywhere a path to options that may fit their body — restoring medical autonomy, never inventing what was never known.",
  /** Punchy option C opening — ships as the hero display line. */
  C: "Ancient knowledge. Modern tools.",
  CFull:
    "Ancient knowledge. Modern tools. Keep medicinal wisdom from being lost across borders, and open honest educational pathways so people can find what fits their body.",
  /** Prior H3 manifesto — retained for reference. */
  H3: "Preserve medicinal knowledge before it vanishes — restore people’s path to options that fit their body.",
} as const;

export const hero = {
  eyebrow: "A living knowledge atlas",
  mission: heroMissionOptions.C,
  support:
    "We're on a mission to build the world's richest database for non-western medicinal technology.",
  /** Tools first after hero — manifesto stays one viewport; story lands later. */
  primaryCta: { href: "/#tools", label: "Explore the tools" },
  secondaryCta: { href: "/#founder", label: "Read our story" },
} as const;

/* ------------------------------------------------------------------ */
/* Mission (homepage)                                                  */
/* ------------------------------------------------------------------ */

/**
 * Homepage Mission band: one idea in a few words.
 * Voice grounded in Natalia’s “future generations won’t have to re-discover…”
 * line (internal/natalia-why-best-placed.md). Full story stays on Founder.
 */
export const why = {
  index: "02",
  eyebrow: "Mission",
  /**
   * Natalia’s chosen Mission line. Visual brand is lowercase Unbounded “eterna”
   * inline in the Newsreader sentence. Desktop breaks match her layout.
   */
  titleBrand: "eterna",
  /** Serif lines after the brand; line 1 continues on the same row as eterna. */
  titleLines: [
    "exists so that future generations don’t have to",
    "rediscover everything that humanity",
    "has already learned.",
  ] as const,
  accessibleTitle:
    "ETERNA exists so that future generations don’t have to rediscover everything that humanity has already learned.",
  /** @deprecated Prefer titleBrand + titleLines. */
  title:
    "ETERNA exists so that future generations don’t have to rediscover everything that humanity has already learned.",
  /**
   * Personal root — kept for founder / depth pages, not the Mission band.
   */
  story:
    "Nineteen years of eczema resolved through TCM care. A great-great-grandmother’s arthritis salve lost because nobody wrote it down. That is why this work exists.",
  /** Longer archival fractures; used if a depth page needs them later. */
  fractures: [
    {
      id: "oral",
      title: "Held in people, not pages",
      body: "Much knowledge is carried by practitioners and elders and passed on through apprenticeship and speech. When a lineage ends, so can the knowledge.",
    },
    {
      id: "archives",
      title: "Scattered across archives",
      body: "Manuscripts, herbals and field notes sit in libraries, families and institutions, written in many scripts and rarely catalogued together.",
    },
    {
      id: "language",
      title: "Lost between languages",
      body: "Concepts do not always translate. Flattening one system into another’s terms erases the meaning that made it useful.",
    },
    {
      id: "research",
      title: "Disconnected from research",
      body: "Traditional records and contemporary studies rarely speak to one another, so promising questions go unasked and unexamined.",
    },
    {
      id: "rediscovery",
      title: "Rediscovered at great cost",
      body: "What is not preserved must be learned again, slowly and expensively, or not at all.",
    },
  ],
  pivot: ["AI is the enabler.", "Knowledge is the foundation."],
} as const;

/* ------------------------------------------------------------------ */
/* Problems (homepage)                                                 */
/* ------------------------------------------------------------------ */

/**
 * Homepage Problems — institutional stakes, no founder story, no tool links.
 * Visual: dark archive diptych from two PD Köhler plates (see report for licence).
 * Figures: WHO-sourced only; quotes and URLs in the redesign report.
 */
export const problems = {
  index: "03",
  eyebrow: "Problems",
  title: "What's at stake.",
  plate: {
    src: "/media/problems/materia-medica-diptych.jpg",
    alt: "Archive diptych of Artemisia vulgaris and Salvia officinalis from Köhler’s Medizinal-Pflanzen, 1887, public domain",
    width: 1178,
    height: 764,
    caption: "Artemisia vulgaris · Salvia officinalis · Köhler’s Medizinal-Pflanzen, 1887",
  },
  items: [
    {
      id: "wisdom",
      title: "Medicinal knowledge dies with its keepers",
      body: "Much of the world’s healing knowledge still lives in oral tradition and apprenticeship. When a lineage ends without a durable record, that knowledge leaves with it.",
    },
    {
      id: "chance",
      title: "Finding the right care is left to luck",
      body: "When one system of care offers no further options, another perspective may hold a different reading of the same condition. Today, you only reach those other paths if you are lucky. We want them to be easier to find and easier to evaluate.",
    },
    {
      id: "perspectives",
      title: "Medical traditions are studied in isolation",
      body: "The same plants, conditions and observations are documented in separate languages, terms and records. Almost nothing links those accounts, so findings in one tradition are rarely checked against or compared with another.",
    },
  ],
  /**
   * Atlas-style anchors. Exact WHO wording and URLs are listed in the report;
   * plain-language labels only — no jargon.
   */
  figures: [
    {
      id: "countries",
      value: "170",
      label: "countries report using traditional medicine",
    },
    {
      id: "funding",
      value: "Under 1%",
      label: "of global health research funding goes to it",
    },
  ],
  source: {
    label: "Source: WHO",
    href: "https://www.who.int/news-room/questions-and-answers/item/traditional-medicine",
  },
  /** Bold lead + regular continuation (see Problems section). */
  closingLead: "These fractures are why a long-term knowledge institution matters:",
  closingRest:
    "so medicinal knowledge can be found, compared, and kept without collapsing one tradition into another.",
} as const;

/* ------------------------------------------------------------------ */
/* Living Knowledge Atlas                                              */
/* ------------------------------------------------------------------ */

export const atlas = {
  index: "04",
  eyebrow: "The Living Knowledge Atlas",
  comingSoon: "Coming soon",
  title: "One long-term infrastructure for connecting what humanity has learned about healing.",
  intro:
    "The Atlas is ETERNA’s central ambition: a living, attributed and evidence-aware map of medicinal knowledge. It would connect traditions, substances, practices and research, without collapsing one system into another. Nothing here is searchable or populated yet.",
  /** Compact homepage teaser copy. */
  teaserTitle: "A living map of medicinal knowledge, still a concept.",
  teaserIntro:
    "Attributed, evidence-aware, and careful with each tradition’s own terms. Nothing is searchable or populated yet.",
  depthCta: { href: "/atlas", label: "Long-term vision" },
  principles: [
    {
      title: "Connected, not collapsed",
      body: "Records link across traditions through explicit relationships. Each tradition keeps its own theory and vocabulary.",
    },
    {
      title: "Provenance on every record",
      body: "Each statement traces to a source, a community, a date and a custodian, or is marked as unknown.",
    },
    {
      title: "Evidence kept separate",
      body: "Traditional use, historical record and modern research sit in distinct layers and are never blended into a single claim.",
    },
    {
      title: "Living by design",
      body: "Corrections, new sources and community review are part of the structure, not an afterthought.",
    },
  ],
  status: {
    label: "Honest status",
    today: [
      "The Atlas is a long-term ambition and research direction.",
      "Early documentation is under way through research probes and live tools.",
      "The schema, source library and review process are still being defined.",
    ],
    notYet: [
      "No populated knowledge graph exists today.",
      "There is no public search, API or application.",
      "Nothing on this site is medical advice or a validated claim.",
    ],
  },
  caption:
    "Conceptual illustration. Most of the Atlas remains to be built; hollow nodes are knowledge not yet documented.",
} as const;

/* ------------------------------------------------------------------ */
/* Knowledge architecture                                              */
/* ------------------------------------------------------------------ */

export type LayerIcon =
  | "traditions"
  | "materia"
  | "formulations"
  | "diagnostics"
  | "evidence"
  | "provenance";

export const architecture = {
  index: "A1",
  eyebrow: "Knowledge architecture",
  title: "Six layers, connected by relationships rather than merged into one schema.",
  intro:
    "Medicinal knowledge is more than a list of remedies. The proposed architecture keeps its structure intact so that every claim can be read in its own context.",
  layers: [
    {
      id: "traditions",
      icon: "traditions",
      title: "Medicinal traditions",
      body: "The living systems themselves: their lineages, theories, languages and custodians, recorded on their own terms.",
      records: ["Lineage", "Region", "Language", "Source texts"],
    },
    {
      id: "materia",
      icon: "materia",
      title: "Materia medica",
      body: "Plants, minerals and other substances in use, with names across languages and botanical identification where possible.",
      records: ["Local names", "Taxonomy", "Parts used", "Reported uses"],
    },
    {
      id: "formulations",
      icon: "formulations",
      title: "Formulations",
      body: "How substances are prepared, combined and administered, described as each source describes them.",
      records: ["Preparation", "Combinations", "Dosage as reported", "Cautions"],
    },
    {
      id: "diagnostics",
      icon: "diagnostics",
      title: "Diagnostics",
      body: "How each tradition observes and interprets the body, in its own vocabulary and never forced into a single framework.",
      records: ["Observation", "Terminology", "Interpretation", "Practice"],
    },
    {
      id: "evidence",
      icon: "evidence",
      title: "Evidence",
      body: "Contemporary research connected to each record, graded by type and quality, and kept apart from traditional claims.",
      records: ["Study type", "Population", "Quality", "Limitations"],
    },
    {
      id: "provenance",
      icon: "provenance",
      title: "Provenance",
      body: "Who said what, where, when and in which source. Every record traces back to its origin and custodians.",
      records: ["Source", "Community", "Date", "Custodian"],
    },
  ],
  terminology: {
    title: "Original terms are kept.",
    body: "A concept from one tradition is not translated into another’s framework. It is recorded in its own words and linked, with care, to related ideas elsewhere.",
    examples: [
      { term: "dosha", origin: "Ayurveda" },
      { term: "qi", origin: "Chinese medicine" },
      { term: "mizaj", origin: "Unani" },
    ],
  },
} as const;

/* ------------------------------------------------------------------ */
/* Current initiatives                                                 */
/* ------------------------------------------------------------------ */

export type GlyphId = "strata" | "botanical" | "index";

export const initiatives = {
  index: "A2",
  eyebrow: "Research probes",
  title: "Two research starting points for the Atlas.",
  intro:
    "Each initiative tests part of the architecture on a real body of knowledge. Kazakh plant documentation lives with Dala Dari on Tools, so it is not repeated here. Both items are early and labelled by stage.",
  items: [
    {
      id: "eczema",
      code: "INI-01",
      stage: "research",
      glyph: "strata",
      title: "Eczema, explained.",
      summary:
        "A plain-language, evidence-graded explanation of eczema. It sets out what modern dermatology understands, and how different medical traditions have described and approached similar skin conditions.",
      points: [
        "Every statement is labelled by evidence level.",
        "Traditional terms are shown beside, not replaced by, clinical ones.",
        "Educational only. It is not diagnosis or treatment advice.",
      ],
      caption: "Strata · illustrative",
    },
    {
      id: "index",
      code: "INI-02",
      stage: "concept",
      glyph: "index",
      title: "A living index of non-Western medical technologies.",
      summary:
        "A curated, attributed index of techniques, instruments and diagnostic practices developed outside the Western biomedical tradition, described in context and in their own terms.",
      points: [
        "Practices described by the traditions that developed them.",
        "Each entry carries sources and an honest evidence label.",
        "Scope, format and review process are still being defined.",
      ],
      caption: "Catalogue · concept",
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Flagship builds                                                     */
/* ------------------------------------------------------------------ */

/**
 * Each build is a separate app served under this domain (see rewrites in
 * next.config.ts). Dala Dari is omitted from the homepage until
 * Dala Dari is enabled by default (see `dalaDariEnabled` in lib/site.ts).
 *
 * TODO(natalia): confirm the privacy wording below, and the Dala Dari
 * description, before launch.
 */
export const builds = {
  index: "01",
  eyebrow: "Tools",
  title: "What you can try today.",
  intro:
    "We consolidate medicinal knowledge so we can build tools that help people. The richer and more accurate the data, the better those tools become. Here are early ones you can try today.",
  depthCta: { href: "/tools", label: "More about the tools" },
  items: [
    {
      id: "lingua-map",
      code: "BLD-01",
      stage: "prototype",
      href: "/lingua-map",
      title: "Tongue analysis",
      homeSummary:
        "An educational tongue analysis tool that gives a comprehensive report based on an integral element of TCM diagnostics. Educational, not a diagnosis.",
      /** Overlay in plate bottom third: ≤3 lines, readable at rest → steps up on hover. */
      homeOverlay:
        "Educational tongue analysis — a comprehensive TCM diagnostic report. Educational, not a diagnosis.",
      /** One inviting line under the title on the homepage cards. */
      homeInvite: "A photo, a few questions, and a clear educational reading.",
      summary:
        "Lingua Map: a guided reading of the tongue in the tradition of Chinese medicine, where the tongue is viewed as a map of the body. A photo, a short intake and a few tailored follow-up questions lead to an educational report.",
      /** Dark tea-stained archive plate: ivory caption, soft scrim. */
      thumbnailTone: "archive" as const,
      thumbnail: {
        src: "/media/tools/lingua-tongue-chart-v9.jpg",
        alt: "Antique archive tongue zonal chart on tea-stained paper",
        width: 1200,
        height: 1200,
      },
      points: [
        "Uses traditional Chinese medicine’s own terms, with a glossary.",
        "Output is educational and tradition-based. It is not a diagnosis.",
        "Does not claim clinical validation.",
      ],
      privacy:
        "Privacy: your photo and answers are sent for that one request and are not stored. The tool has no accounts. This website itself collects nothing.",
      cta: "Open",
      requiresOrigin: false,
    },
    {
      id: "dala-dari",
      code: "BLD-02",
      stage: "research",
      href: "/dala-dari",
      title: "Dala Dari",
      homeSummary:
        "A living catalog of Kazakh plant knowledge — early and iterating. Step in and explore what’s already cited.",
      homeOverlay:
        "A living catalog of Kazakh plant knowledge — early and iterating. Step in and explore what’s already cited.",
      homeInvite: "Browse early plant records: names, reported uses, sources kept distinct.",
      summary:
        "A database of Kazakh ethnobotanical knowledge, built to hold medicinal-plant records with their names, reported uses and sources kept distinct from one another.",
      /** Dark tea-stained archive plate: ivory caption, soft scrim. */
      thumbnailTone: "archive" as const,
      thumbnail: {
        src: "/media/tools/dala-dari-artemisia-v3.jpg",
        alt: "Antique herbarium plate of Artemisia frigida on tea-stained paper",
        width: 1200,
        height: 1200,
      },
      points: [
        "Traditional use is kept separate from research findings.",
        "Records are attributed to their sources and communities.",
        "Early and iterating. Scope grows as sources are added.",
      ],
      privacy:
        "Educational reference only. Nothing in it is medical advice, and no traditional use is presented as clinically proven.",
      cta: "Open",
      requiresOrigin: true,
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Methodology                                                         */
/* ------------------------------------------------------------------ */

export const methodology = {
  index: "M1",
  eyebrow: "Methodology",
  title: "Careful enough to be trusted by the people who hold the knowledge, and by those who test it.",
  intro:
    "Four commitments shape how ETERNA works. They apply to every initiative, and to anything built with AI.",
  pillars: [
    {
      id: "preservation",
      title: "Preservation",
      body: "Capture knowledge and its sources in durable, open and well-described formats before they are lost, with originals kept alongside any interpretation.",
    },
    {
      id: "attribution",
      title: "Attribution",
      body: "Credit the communities, practitioners and texts that hold the knowledge. Sensitive or restricted knowledge is handled with its custodians’ consent.",
    },
    {
      id: "contextualization",
      title: "Contextualization",
      body: "Read each idea within the tradition it comes from. Respect its terms and its theory, and do not flatten systems into one universal framework.",
    },
    {
      id: "evidence",
      title: "Evidence",
      body: "State plainly what kind of knowledge a claim is, and never present it as stronger than the evidence allows.",
    },
  ],
  ladder: {
    title: "The evidence vocabulary",
    intro:
      "Every claim is labelled at the level it has actually reached. Higher levels are earned through research, not assumed.",
    levels: [
      {
        id: "traditional-use",
        label: "Traditional use",
        body: "Reported use within a living tradition. It describes practice, not efficacy.",
      },
      {
        id: "historical",
        label: "Historical documentation",
        body: "Recorded in manuscripts, herbals or field accounts, dated and attributed where possible.",
      },
      {
        id: "hypothesis",
        label: "Research hypothesis",
        body: "A testable proposal drawn from traditional or historical sources.",
      },
      {
        id: "laboratory",
        label: "Laboratory finding",
        body: "Cell or animal studies. These do not show benefit in people.",
      },
      {
        id: "clinical",
        label: "Clinical evidence",
        body: "Human studies, graded by design, size and quality.",
      },
      {
        id: "validated",
        label: "Validated intervention",
        body: "Confirmed by rigorous, replicated clinical research and appropriate regulatory review.",
      },
    ],
    brackets: {
      before: "Does not establish clinical efficacy",
      after: "Evidence in humans",
      splitAfter: 4,
    },
  },
  commitments: [
    "We do not claim a traditional remedy is clinically proven without appropriate evidence.",
    "We label prototypes and research-stage work as such.",
    "We do not store health information. Lingua Map sends a photo and answers for one request only, and does not keep them.",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Long-term vision                                                    */
/* ------------------------------------------------------------------ */

export type HorizonIcon = "research" | "health";

/**
 * Vision horizons III–IV (longitudinal / wearables) are parked — not shown
 * on home or subpages (IA v2 cut list; wellness-adjacent without foundation).
 */
export const vision = {
  index: "A3",
  eyebrow: "Near horizons",
  title: "Built from the foundation up.",
  intro:
    "Each horizon depends on the one before it. Later directions are not commitments or timelines.",
  horizons: [
    {
      id: "research",
      numeral: "I",
      icon: "research" as const,
      title: "Research infrastructure",
      status: "Current focus",
      body: "Open schemas, source libraries and review processes that let medicinal knowledge be structured, cited and corrected.",
    },
    {
      id: "health",
      numeral: "II",
      icon: "health" as const,
      title: "Health applications",
      status: "Future direction",
      body: "Educational and decision-support tools that draw on the Atlas, with transparent evidence labelling. They would be built only once the foundations and safeguards are proven.",
    },
  ],
  partnerships: {
    title: "Institutional partnerships",
    status: "Across every horizon",
    body: "Universities, libraries, museums, community custodians and clinical researchers who hold knowledge or can test it. None of this can be built alone.",
  },
  note: "Health-related horizons will only proceed with rigorous evidence standards, medical oversight and strong privacy protections.",
} as const;

/* ------------------------------------------------------------------ */
/* Founder                                                             */
/* ------------------------------------------------------------------ */

/**
 * Founder copy drawn from Natalia’s Forma application answers and founder
 * context. Medical language is personal experience and family oral history —
 * never clinical claims. Portrait: public/media/founder/natalia-founder.jpg.
 *
 * Homepage carries a real story band (shortened). `/founder` keeps the same
 * paragraphs for now; Natalia will expand that page later.
 */
export const founder = {
  index: "05",
  eyebrow: "Founder story",
  title: "Why this is being built.",
  name: "Natalia Stefanowski",
  role: "Founder, ETERNA",
  portrait: {
    src: "/media/founder/natalia-founder.jpg",
    alt: "Natalia Stefanowski, founder of ETERNA",
    width: 2592,
    height: 1944,
  },
  depthCta: { href: "/founder", label: "More on the founder page" },
  /**
   * Homepage story — shorter than the archive paragraphs, still the real arc:
   * eczema → TCM; lost salve; decades-long vision.
   */
  homeParagraphs: [
    "I grew up with severe chronic eczema from birth until I was nineteen. Western medicine could not name a cause or a cure; I was told I would need steroids for life. At its worst I could not wear clothes, and I left engineering school for a gap semester. A chance conversation at a ramen shop led me to a traditional Chinese medicine practitioner. Under that care, my eczema resolved. That is my experience, not a claim about any tradition, and it is why I care about diagnostics that surface other pathways when someone is told there is no hope.",
    "The deeper root is older than my skin. My great-great-grandmother was a traditional medicine woman in the Polish mountains. Family memory holds that she made a salve that eased arthritis across three villages. She died, and no one wrote the formula down. Knowledge that lives only in people can vanish in a generation. That loss is what ETERNA exists to slow.",
    "I am building this for decades, not months: preserve and structure traditional medicinal knowledge with modern tools, so people with severe chronic illness can find orientation when they are told there is none, without replacing licensed care, and without inventing what was never recorded. AI makes the reading newly possible. The work that matters most is still slow and human.",
  ],
  /** Full /founder page — same story for now; expand later (timeline, photos). */
  paragraphs: [
    "I grew up with severe chronic eczema, from birth until I was nineteen. Western medicine could not name a cause or a cure, and I was told I would need steroids for life. At its worst I could not wear clothes, and I took a gap semester from engineering school. A chance conversation at a ramen shop led me to a traditional Chinese medicine practitioner; under that care, my eczema resolved. That is my experience — not a general claim about any tradition — and it is why I care about diagnostics that surface other pathways when someone is told there is no hope.",
    "The deeper root is older than my skin. My great-great-grandmother was a traditional medicine woman in the Polish mountains. Family memory holds that she made a salve that eased arthritis across three villages. She died, and no one wrote the formula down. Knowledge that lives only in people can vanish in a generation. That loss is what ETERNA exists to slow: preserve, attribute and structure medicinal knowledge before it disappears, without inventing what was never recorded.",
    "I am building this for decades, not months. AI makes it newly possible to read and connect what has been gathered. The work that matters most is still slow and human: finding sources, naming custodians, keeping each tradition’s own terms, and refusing to claim more than the evidence allows.",
  ],
  links: [
    {
      label: "Forma founder page",
      href: "https://www.forma.city/founders/natalia-stefanowski",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/natalia-stefanowski-810a77221/",
    },
    {
      label: "X",
      href: "https://x.com/natalia2themoon",
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Newsletter                                                          */
/* ------------------------------------------------------------------ */

export const newsletter = {
  index: "06",
  eyebrow: "Follow the mission",
  title: "Follow the work as it unfolds.",
  body: "Occasional, considered updates on research, initiatives and milestones. No noise, and no health information requested, ever.",
  cta: "Request updates by email",
  note: "A mailing list is not live yet. If a contact address is configured for this deployment, the button opens your own email client. Otherwise follow Natalia on the links below.",
  pendingNote: "Email updates are not configured yet. Follow along on X or LinkedIn until a list is ready.",
  subject: "Follow ETERNA",
  message: "Please add me to updates about ETERNA.",
} as const;

/** Short method link used on the homepage Mission band. */
export const methodTeaser = {
  cta: { href: "/method", label: "Read the method" },
} as const;

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footer = {
  disclaimer:
    "ETERNA is an educational and research project. Nothing on this site is medical advice, diagnosis or treatment, and no traditional use described here should be taken as clinically proven unless explicitly stated. Consult a qualified health professional about any health concern.",
  privacyLine:
    "Lingua Map sends a photo and answers for one request only and does not store them. This website itself collects nothing.",
} as const;
