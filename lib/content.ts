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

export const hero = {
  eyebrow: "A long-term knowledge institution",
  mission:
    "Preserving, structuring and connecting the world’s medicinal knowledge across cultures and generations.",
  principle: ["AI is the enabler.", "Knowledge is the foundation."],
  meta: [
    { label: "Institution", value: "Eterna Tech" },
    { label: "Horizon", value: "Generational" },
    { label: "Phase", value: "Foundations" },
    { label: "Domain", value: "eternalabs.tech" },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Why this matters                                                    */
/* ------------------------------------------------------------------ */

export const why = {
  index: "01",
  eyebrow: "Why this matters",
  title: "Humanity has spent millennia learning about medicine. Much of it is scattered, unrecorded, or at risk.",
  intro:
    "Medicinal knowledge was never held in one place. It lives in practice, in language, in family lines and in archives, and it is rarely connected to the research that could test it.",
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
  quote:
    "ETERNA exists to make sure the next generations don’t have to rediscover everything humanity has already learned.",
} as const;

/* ------------------------------------------------------------------ */
/* Living Knowledge Atlas                                              */
/* ------------------------------------------------------------------ */

export const atlas = {
  index: "02",
  eyebrow: "The Living Knowledge Atlas",
  title: "One long-term infrastructure for connecting what humanity has learned about healing.",
  intro:
    "The Atlas is ETERNA’s central ambition: a living, attributed and evidence-aware map of medicinal knowledge. It would connect traditions, substances, practices and research, without collapsing one system into another.",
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
      "Early documentation is under way through the initiatives below.",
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
  index: "03",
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
  index: "04",
  eyebrow: "Current initiatives",
  title: "Three starting points for the Atlas.",
  intro:
    "Each initiative tests part of the architecture on a real body of knowledge. All three are early and labelled by stage.",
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
      id: "kazakh",
      code: "INI-02",
      stage: "research",
      glyph: "botanical",
      title: "Kazakh medicinal-plant knowledge.",
      summary:
        "Documenting and structuring traditional medicinal-plant knowledge from Kazakh communities and sources, with plant names across languages, reported uses and clear attribution to those who hold it.",
      points: [
        "Names recorded in Kazakh, Russian and Latin.",
        "Traditional use is kept separate from research findings.",
        "Attribution to sources and communities comes first.",
      ],
      caption: "48.0°N 68.0°E · Central Asia",
    },
    {
      id: "index",
      code: "INI-03",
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
 * next.config.ts). Dala Dari only links once DALA_DARI_ORIGIN is set; see
 * `getBuildLinks` in lib/site.ts.
 *
 * TODO(natalia): confirm the privacy wording below, and the Dala Dari
 * description, before launch.
 */
export const builds = {
  index: "05",
  eyebrow: "Flagship builds",
  title: "Early working builds, shown at the stage they have actually reached.",
  intro:
    "Alongside the initiatives, ETERNA is building small, real tools to learn from. Each lives at its own address under eternalabs.tech and is labelled by stage.",
  items: [
    {
      id: "lingua-map",
      code: "BLD-01",
      stage: "prototype",
      href: "/lingua-map",
      title: "Lingua Map",
      summary:
        "A guided reading of the tongue in the tradition of Chinese medicine, where the tongue is viewed as a map of the body. A photo, a short intake and a few tailored follow-up questions lead to an educational report.",
      points: [
        "Uses traditional Chinese medicine’s own terms, with a glossary.",
        "Output is educational and tradition-based. It is not a diagnosis.",
        "Does not claim clinical validation.",
      ],
      privacy:
        "Privacy: your photo and answers are sent to an AI analysis service for that one request. Lingua Map has no accounts and does not store them. This website itself collects nothing.",
      cta: "Open Lingua Map",
    },
    {
      id: "dala-dari",
      code: "BLD-02",
      stage: "research",
      href: "/dala-dari",
      title: "Dala Dari",
      summary:
        "A database of Kazakh ethnobotanical knowledge, built to hold medicinal-plant records with their names, reported uses and sources kept distinct from one another.",
      points: [
        "Traditional use is kept separate from research findings.",
        "Records are attributed to their sources and communities.",
        "Early and in development. Contents are not yet complete.",
      ],
      privacy: "Educational reference only. Nothing in it is medical advice, and no traditional use is presented as clinically proven.",
      cta: "Open Dala Dari",
      pending: "Not yet public. This build will appear here when it is deployed.",
    },
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Methodology                                                         */
/* ------------------------------------------------------------------ */

export const methodology = {
  index: "06",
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
    "We do not store health information. Lingua Map handles a photo and answers for a single request, and says so plainly.",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Long-term vision                                                    */
/* ------------------------------------------------------------------ */

export type HorizonIcon = "research" | "health" | "longitudinal" | "wearables";

export const vision = {
  index: "07",
  eyebrow: "Long-term vision",
  title: "A decades-long horizon, built from the foundation up.",
  intro:
    "Each horizon depends on the one before it. Later horizons are directions of travel, not commitments or timelines.",
  horizons: [
    {
      id: "research",
      numeral: "I",
      icon: "research",
      title: "Research infrastructure",
      status: "Current focus",
      body: "Open schemas, source libraries and review processes that let medicinal knowledge be structured, cited and corrected.",
    },
    {
      id: "health",
      numeral: "II",
      icon: "health",
      title: "Health applications",
      status: "Future direction",
      body: "Educational and decision-support tools that draw on the Atlas, with transparent evidence labelling. They would be built only once the foundations and safeguards are proven.",
    },
    {
      id: "longitudinal",
      numeral: "III",
      icon: "longitudinal",
      title: "Longitudinal pattern tracking",
      status: "Future direction",
      body: "With explicit consent and privacy by design, studying how personal health context changes over time. These are research questions, not promised outcomes.",
    },
    {
      id: "wearables",
      numeral: "IV",
      icon: "wearables",
      title: "Wearable integrations",
      status: "Exploratory",
      body: "Relating physiological signals from consumer wearables to the knowledge base, to ask better questions about patterns over time.",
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
 * TODO(founder): replace with the founder’s own name, portrait and personal
 * story. The text below is written only from ETERNA’s stated mission and
 * makes no biographical claims.
 */
export const founder = {
  index: "08",
  eyebrow: "Founder story",
  title: "Why this is being built.",
  role: "Founder, Eterna Tech",
  paragraphs: [
    "Most of what medicine knows today began as observation. Someone noticed something, wrote it down or taught it to another person, and it endured. Much of that effort still sits beyond the reach of modern research: in languages few people read, in archives few people visit, and in the memories of people we may not get to ask twice.",
    "I am building ETERNA because this seems worth working on for decades, not months. AI makes it newly possible to read, structure and connect what has been gathered. But the work that matters most is slow, human and careful: finding the sources, naming the people, keeping the context, and being honest about what is actually known.",
    "I do not yet know how far this will go. I do know it should be built with humility toward every tradition it touches, and with a refusal to claim more than the evidence allows.",
  ],
} as const;

/* ------------------------------------------------------------------ */
/* Newsletter                                                          */
/* ------------------------------------------------------------------ */

export const newsletter = {
  index: "09",
  eyebrow: "Follow the mission",
  title: "Follow the work as it unfolds.",
  body: "Occasional, considered updates on research, initiatives and milestones. No noise, and no health information requested, ever.",
  cta: "Request updates by email",
  note: "The mailing list is still being set up. Until then, a short email is the way to be included.",
  subject: "Follow ETERNA",
  message: "Please add me to updates about ETERNA.",
} as const;

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footer = {
  disclaimer:
    "ETERNA is an educational and research project. Nothing on this site is medical advice, diagnosis or treatment, and no traditional use described here should be taken as clinically proven unless explicitly stated. Consult a qualified health professional about any health concern.",
} as const;
