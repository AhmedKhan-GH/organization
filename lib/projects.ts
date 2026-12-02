/** Application wordmark display faces, keyed by project key. */
export const productFonts = {
  atlas: { family: "Atlas Display", file: "AtlasDisplay-Regular.woff2" },
  alidade: { family: "Alidade Display", file: "AlidadeDisplay-Regular.woff2" },
  astrolabe: { family: "Astrolabe Display", file: "AstrolabeDisplay-Regular.woff2" },
  compass: { family: "Compass Display", file: "CompassDisplay-Regular.woff2" },
  caliper: { family: "Caliper Display", file: "CaliperDisplay-Regular.woff2" },
} as const;

export type ProductFont = keyof typeof productFonts;

/** The applications and research projects, as the landing page names and describes them. */
export type Project = {
  name: string;
  role: string;
  /** The mark's file in public/assets/, with the query that refreshes caches when the drawing changes. */
  mark: string;
  description: string;
  /** The project's own site: the applications' product sites and the research projects' blogs. */
  href?: string;
  /** Where the project's links go for now: its GitHub Pages site, until its own domain points there. */
  link?: string;
  /** The project's own display face for its name, for a project that has one. Other names use Sternbild Display. */
  font?: ProductFont;
};

const all = {
  atlas: {
    name: "Atlas",
    role: "Open Knowledge Ecosystem",
    mark: "atlas-icon-minerals.svg?v=20261129",
    description: "The central knowledge base for the organization, exhaustively exploring a broad range of curated subjects and resources.",
    href: "https://atlasknowledge.io/",
    link: "https://ahmedkhan-gh.github.io/atlas/",
    font: "atlas",
  },
  alidade: {
    name: "Alidade",
    role: "Intensive Learning Platform",
    mark: "alidade-icon-minerals.svg?v=20261129",
    description: "Learn any subject, at any depth. Lessons adapt to your understanding in real time.",
    href: "https://alidadelearning.io/",
    link: "https://ahmedkhan-gh.github.io/alidade/",
    font: "alidade",
  },
  astrolabe: {
    name: "Astrolabe",
    role: "AI Productivity Framework",
    mark: "astrolabe-icon-minerals.svg?v=20261129",
    description: "One app for specialized work. Move between your tools, with agents where you choose.",
    href: "https://astrolabeapp.ai/",
    link: "https://ahmedkhan-gh.github.io/astrolabe/",
    font: "astrolabe",
  },
  compass: {
    name: "Compass",
    role: "Iterative Practice Platform",
    mark: "compass-icon-minerals.svg?v=20261129",
    description: "Practice technical skills from the absolute basics. Understand first, then accelerate.",
    href: "https://compasspractice.io/",
    link: "https://ahmedkhan-gh.github.io/compass/",
    font: "compass",
  },
  caliper: {
    name: "Caliper",
    role: "ML Visualization Framework",
    mark: "caliper-icon-minerals.svg?v=20261129",
    description: "A native app for interpretability. Observe models directly from the GPU in real time.",
    href: "https://caliperapp.ai/",
    link: "https://ahmedkhan-gh.github.io/caliper/",
    font: "caliper",
  },
  alioth: {
    name: "Alioth",
    href: "https://projectalioth.blog/",
    role: "Artificial Intelligence Research",
    mark: "alioth-icon.svg?v=20261201",
    description: "Foundational work on how models learn, what they represent inside, how to align them, and how to run them efficiently.",
  },
  polaris: {
    name: "Polaris",
    href: "https://projectpolaris.blog/",
    role: "Logistics Research",
    mark: "polaris-icon.svg?v=20261114",
    description: "Ontology-driven logistics systems, and the security to protect their data at scale.",
  },
  nebula: {
    name: "Nebula",
    href: "https://projectnebula.blog/",
    role: "Semiconductor Research",
    mark: "nebula-icon.svg?v=20261114",
    description: "From first hardware programs to a full GPU for graphics and machine learning.",
  },
  orion: {
    name: "Orion",
    href: "https://projectorion.blog/",
    role: "Robotics Research",
    mark: "orion-icon.svg?v=20261107",
    description: "Machine learning applied to robotics.",
  },
  betelgeuse: {
    name: "Betelgeuse",
    href: "https://projectbetelgeuse.blog/",
    role: "Biotech Research",
    mark: "betelgeuse-icon.svg?v=20261129",
    description: "Machine learning applied to biotechnology.",
  },
  eclipse: {
    name: "Eclipse",
    href: "https://projecteclipse.blog/",
    role: "Cybersecurity Research",
    mark: "eclipse-icon.svg?v=20261202",
    description: "Machine learning applied to cybersecurity.",
  },
  quasar: {
    name: "Quasar",
    href: "https://projectquasar.blog/",
    role: "Quantitative Research",
    mark: "quasar-icon.svg?v=20261107t",
    description: "The mathematics of physics applied to trading, from random walks to how orders move prices.",
  },
} satisfies Record<string, Project>;

export type ProjectKey = keyof typeof all;
export const projects: Record<ProjectKey, Project> = all;

/** The classes of the project's name: a project with its own display face sets its name in that face. */
export const nameClass = (project: Project) => (project.font ? `name font-${project.font}` : "name");

/** The id of the project's entry in the page's lists, which the drawing's marks link to. */
export const entryId = (project: Project) => project.name.toLowerCase();

/** The applications, in the order the site lists them. */
export const applications: ProjectKey[] = ["alidade", "astrolabe", "compass", "caliper"];

/** The research projects, in the order the site lists them. */
export const research: ProjectKey[] = ["alioth", "polaris", "nebula", "orion", "betelgeuse", "eclipse", "quasar"];
