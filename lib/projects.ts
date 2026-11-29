/** The applications and research projects, as the landing page names and describes them. */
export type Project = {
  name: string;
  role: string;
  /** The mark's file in public/assets/, with the query that refreshes caches when the drawing changes. */
  mark: string;
  description: string;
  /** The project's own site, for the applications that have one. */
  href?: string;
};

const all = {
  atlas: {
    name: "Atlas",
    role: "Central knowledge base",
    mark: "atlas-icon-minerals.svg?v=20261116",
    description: "The central knowledge base for the organization, exhaustively exploring a broad range of curated subjects and resources.",
    href: "https://atlasknowledge.io/",
  },
  alidade: {
    name: "Alidade",
    role: "AI augmented learning harness",
    mark: "alidade-icon-minerals.svg?v=20261116",
    description: "Learn any subject, at any depth. Lessons adapt to your understanding in real time.",
    href: "https://alidadelearning.io/",
  },
  astrolabe: {
    name: "Astrolabe",
    role: "AI augmented productivity framework",
    mark: "astrolabe-icon-minerals.svg?v=20261117",
    description: "One app for specialized work. Move between your tools, with agents where you choose.",
    href: "https://astrolabeapp.ai/",
  },
  compass: {
    name: "Compass",
    role: "Technical skill practice platform",
    mark: "compass-icon-minerals.svg?v=20261116",
    description: "Practice technical skills from the absolute basics. Understand first, then accelerate.",
    href: "https://compasspractice.io/",
  },
  caliper: {
    name: "Caliper",
    role: "Machine learning visualization framework",
    mark: "caliper-icon-minerals.svg?v=20261116",
    description: "A native app for interpretability. Observe models directly from the GPU in real time.",
    href: "https://caliperapp.ai/",
  },
  alioth: {
    name: "Alioth",
    role: "Artificial intelligence research",
    mark: "alioth-icon.svg?v=20261107",
    description: "Foundational work on how models learn, what they represent inside, how to align them, and how to run them efficiently.",
  },
  polaris: {
    name: "Polaris",
    role: "Applied ML in Business Systems",
    mark: "polaris-icon.svg?v=20261114",
    description: "Ontology-driven business systems, and the security to protect their data at scale.",
  },
  nebula: {
    name: "Nebula",
    role: "Applied ML in Semiconductor Design",
    mark: "nebula-icon.svg?v=20261114",
    description: "From first hardware programs to a full GPU for graphics and machine learning.",
  },
  orion: {
    name: "Orion",
    role: "Applied ML in Physical Sciences",
    mark: "orion-icon.svg?v=20261107",
    description: "Machine learning applied to robotics and biotechnology.",
  },
  quasar: {
    name: "Quasar",
    role: "Applied ML in Quantitative Finance",
    mark: "quasar-icon.svg?v=20261107t",
    description: "The mathematics of physics applied to trading, from random walks to how orders move prices.",
  },
} satisfies Record<string, Project>;

export type ProjectKey = keyof typeof all;
export const projects: Record<ProjectKey, Project> = all;

/** The applications, in the order the site lists them. */
export const applications: ProjectKey[] = ["alidade", "astrolabe", "compass", "caliper"];
